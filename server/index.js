import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import path from 'path';
import fs from 'fs';
import crypto from 'crypto';
import { fileURLToPath } from 'url';
import { initDatabase, getPool, getDbStatus } from './db.js';
import {
  getSmtpStatus,
  verifySmtpConnection,
  sendEmailOtp,
  sendPetitionConfirmationEmail,
  sendAdminPetitionNotificationEmail,
  hashOtp,
  generateOtp,
  generateVerificationToken,
  timingSafeVerify,
  maskEmail,
  RESEND_COOLDOWN_SECONDS
} from './emailService.js';
import {
  sendOtpSms,
  getSmsProviderInfo
} from './smsService.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, '../.env') });

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json({ limit: '40mb' }));
app.use(express.urlencoded({ extended: true, limit: '40mb' }));
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ success: false, message: 'Invalid JSON request payload.' });
  }
  next(err);
});
app.use(cors({ origin: true, credentials: true }));

// Rate Limiters to protect against abuse and spam
const otpSendLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 15,
  message: { success: false, message: 'Too many OTP requests from this network. Please try again after 15 minutes.' },
  standardHeaders: true,
  legacyHeaders: false
});

const otpVerifyLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 25,
  message: { success: false, message: 'Too many verification attempts. Please try again after 15 minutes.' },
  standardHeaders: true,
  legacyHeaders: false
});

const petitionActionLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 35,
  message: { success: false, message: 'Too many requests. Please wait a moment and try again.' },
  standardHeaders: true,
  legacyHeaders: false
});

// Helper: validate email address format
function isValidEmail(email) {
  if (!email || typeof email !== 'string') return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function sanitizeEmail(email) {
  return (email || '').trim().toLowerCase();
}

// Helper: validate Indian 10-digit mobile number
function isValidIndianMobile(phone) {
  if (!phone || typeof phone !== 'string') return false;
  const digits = phone.replace(/\D/g, '');
  const tenDigits = digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits;
  return /^[6-9]\d{9}$/.test(tenDigits);
}

function sanitizePhone(phone) {
  if (!phone) return null;
  const digits = phone.replace(/\D/g, '');
  return digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits;
}

// Helper: sanitize and extract canonical CTR petition reference number
function sanitizeReferenceNo(ref) {
  if (!ref || typeof ref !== 'string') return null;
  const trimmed = ref.trim().toUpperCase();
  const match = trimmed.match(/CTR-\d{4}-\d{6}/i);
  return match ? match[0].toUpperCase() : trimmed;
}

// ---------------- API ROUTES ---------------- //

/**
 * Health check endpoint: Reports database, Gmail SMTP, and SMS provider status
 */
app.get('/api/health', (req, res) => {
  const dbStatus = getDbStatus();
  const smtpInfo = getSmtpStatus();
  const smsInfo = getSmsProviderInfo();
  res.json({
    status: dbStatus.connected ? 'healthy' : 'degraded',
    service: 'CTR Nirmal Kumar Citizen Portal Backend',
    database: {
      connected: dbStatus.connected,
      host: dbStatus.host,
      database: dbStatus.database,
      error: dbStatus.error
    },
    smtp: smtpInfo,
    sms: smsInfo
  });
});

/**
 * Diagnostic Endpoint: Re-initializes and tests Gmail SMTP connection and authentication
 * Never exposes the password.
 */
app.get('/api/smtp/verify', async (req, res) => {
  try {
    const result = await verifySmtpConnection(true);
    res.status(result.success ? 200 : 401).json(result);
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

/**
 * Send OTP: Generates secure 6-digit OTP and delivers via free Gmail SMTP
 * (or SMS fallback if mobile number requested)
 */
app.post('/api/otp/send', otpSendLimiter, async (req, res) => {
  try {
    const { email, phone, purpose, referenceNo } = req.body;

    const cleanEmail = sanitizeEmail(email);
    const cleanPhone = sanitizePhone(phone);

    // Purpose validation: 'login', 'submit_petition', 'track_petition'
    if (!['login', 'submit_petition', 'track_petition'].includes(purpose)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid verification purpose.'
      });
    }

    // Require either email or phone
    if (!cleanEmail && !cleanPhone) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address.'
      });
    }

    if (cleanEmail && !isValidEmail(cleanEmail)) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a valid email address (e.g., yourname@gmail.com).'
      });
    }

    if (cleanPhone && !isValidIndianMobile(phone)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid 10-digit Indian mobile number.'
      });
    }

    const pool = await getPool();

    // If purpose is tracking, verify that a petition matching referenceNo and identity exists first
    const cleanRef = sanitizeReferenceNo(referenceNo);
    if (purpose === 'track_petition') {
      if (!cleanRef || cleanRef.length < 3) {
        return res.status(400).json({
          success: false,
          message: 'Petition reference number is required for tracking.'
        });
      }

      let trackQuery = `
        SELECT p.id, p.reference_no, p.email, p.phone, c.email AS petitioner_email, c.phone AS petitioner_phone
        FROM petitions p
        LEFT JOIN petitioners c ON p.petitioner_id = c.id
        WHERE LOWER(p.reference_no) = LOWER(?)
      `;
      const trackParams = [cleanRef];

      if (cleanEmail) {
        trackQuery += ` AND (LOWER(COALESCE(p.email, '')) = LOWER(?) OR LOWER(COALESCE(c.email, '')) = LOWER(?))`;
        trackParams.push(cleanEmail, cleanEmail);
      } else if (cleanPhone) {
        trackQuery += ` AND (p.phone = ? OR c.phone = ?)`;
        trackParams.push(cleanPhone, cleanPhone);
      }

      const [matchingPetitions] = await pool.query(trackQuery + ' LIMIT 1', trackParams);

      if (matchingPetitions.length === 0) {
        return res.status(404).json({
          success: false,
          message: cleanEmail
            ? `No petition found for reference number "${cleanRef}" registered to email "${cleanEmail}".`
            : `No petition found for reference number "${cleanRef}".`
        });
      }
    }

    // Check for resend cooldown (60 seconds)
    const [recentOtps] = await pool.query(
      `SELECT id, TIMESTAMPDIFF(SECOND, created_at, NOW()) AS elapsed_seconds
       FROM otp_verifications
       WHERE (
         (? IS NOT NULL AND email = ?)
         OR (? IS NOT NULL AND phone = ?)
       ) AND purpose = ? AND is_verified = FALSE AND expires_at > NOW()
       ORDER BY id DESC LIMIT 1`,
      [cleanEmail || null, cleanEmail || null, cleanPhone || null, cleanPhone || null, purpose]
    );

    if (recentOtps.length > 0 && recentOtps[0].elapsed_seconds !== null && recentOtps[0].elapsed_seconds < RESEND_COOLDOWN_SECONDS) {
      const waitTime = RESEND_COOLDOWN_SECONDS - recentOtps[0].elapsed_seconds;
      return res.status(429).json({
        success: false,
        message: `Please wait ${waitTime} seconds before requesting a new OTP.`,
        remainingSeconds: waitTime
      });
    }

    // Generate cryptographically secure 6-digit OTP
    const otp = generateOtp();
    const identifier = cleanEmail || cleanPhone;
    const otpHash = hashOtp(identifier, otp);

    // Dispatch delivery FIRST: strictly do not mark or store OTP as sent if delivery fails!
    let deliveryMessage = '';
    let deliveryChannel = 'email';

    if (cleanEmail) {
      // Send real email via Gmail SMTP (or Resend API if configured)
      await sendEmailOtp({
        email: cleanEmail,
        otp,
        purpose,
        referenceNo: cleanRef
      });
      deliveryMessage = `A 6-digit verification code has been sent to ${maskEmail(cleanEmail)}.`;
      deliveryChannel = 'email';
    } else {
      // SMS delivery fallback
      await sendOtpSms(cleanPhone, otp, purpose);
      deliveryMessage = `Verification code sent to +91 ******${cleanPhone.slice(-4)}.`;
      deliveryChannel = 'sms';
    }

    // Save to database only after the message is accepted by the SMTP server
    await pool.query(
      `INSERT INTO otp_verifications (email, phone, otp_hash, purpose, reference_no, expires_at)
       VALUES (?, ?, ?, ?, ?, NOW() + INTERVAL 5 MINUTE)`,
      [
        cleanEmail || null,
        cleanPhone || null,
        otpHash,
        purpose,
        cleanRef
      ]
    );

    return res.json({
      success: true,
      message: deliveryMessage,
      cooldownSeconds: RESEND_COOLDOWN_SECONDS,
      channel: deliveryChannel,
      destination: cleanEmail ? maskEmail(cleanEmail) : `+91 ******${cleanPhone.slice(-4)}`
    });
  } catch (error) {
    console.error('[Send OTP Error]:', error.message);
    return res.status(500).json({
      success: false,
      message: error.message || 'Failed to send verification code. Please check configuration.'
    });
  }
});

/**
 * Verify OTP: Validates OTP against stored HMAC-SHA256 hash using timing-safe comparison
 */
app.post('/api/otp/verify', otpVerifyLimiter, async (req, res) => {
  try {
    const { email, phone, otp, purpose } = req.body;

    const cleanEmail = sanitizeEmail(email);
    const cleanPhone = sanitizePhone(phone);

    if (!cleanEmail && !cleanPhone) {
      return res.status(400).json({ success: false, message: 'Email address or mobile number is required.' });
    }

    if (!otp || typeof otp !== 'string' || !/^\d{6}$/.test(otp.trim())) {
      return res.status(400).json({ success: false, message: 'Please enter a valid 6-digit verification code.' });
    }

    const cleanOtp = otp.trim();
    const pool = await getPool();
    const identifier = cleanEmail || cleanPhone;

    // Query latest active unverified OTP for this identifier and purpose
    const [rows] = await pool.query(
      `SELECT id, otp_hash, attempts, max_attempts, reference_no, email, phone,
              TIMESTAMPDIFF(SECOND, NOW(), expires_at) AS seconds_left
       FROM otp_verifications
       WHERE (
         (? IS NOT NULL AND email = ?)
         OR (? IS NOT NULL AND phone = ?)
       ) AND purpose = ? AND is_verified = FALSE AND expires_at > NOW()
       ORDER BY id DESC LIMIT 1`,
      [cleanEmail || null, cleanEmail || null, cleanPhone || null, cleanPhone || null, purpose]
    );

    if (rows.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No active verification code found or code has expired (valid for 5 minutes). Please request a new OTP.'
      });
    }

    const record = rows[0];

    // Check if maximum verification attempts reached
    if (record.attempts >= record.max_attempts) {
      return res.status(429).json({
        success: false,
        message: 'Maximum verification attempts exceeded. Please request a new OTP.'
      });
    }

    // Verify hash with timing-safe comparison
    const submittedHash = hashOtp(identifier, cleanOtp);
    const isMatch = timingSafeVerify(submittedHash, record.otp_hash);

    if (!isMatch) {
      const remainingAttempts = record.max_attempts - (record.attempts + 1);
      await pool.query('UPDATE otp_verifications SET attempts = attempts + 1 WHERE id = ?', [record.id]);

      return res.status(400).json({
        success: false,
        message: remainingAttempts > 0
          ? `Incorrect verification code. ${remainingAttempts} attempt(s) remaining.`
          : 'Incorrect code. Maximum verification attempts exceeded. Please request a new OTP.'
      });
    }

    // Success: Generate cryptographically secure single-use verification token
    const verificationToken = generateVerificationToken();
    await pool.query(
      'UPDATE otp_verifications SET is_verified = TRUE, verification_token = ?, attempts = attempts + 1 WHERE id = ?',
      [verificationToken, record.id]
    );

    return res.json({
      success: true,
      message: cleanEmail ? 'Email verified successfully.' : 'Mobile number verified successfully.',
      verificationToken,
      email: record.email || cleanEmail,
      phone: record.phone || cleanPhone
    });
  } catch (error) {
    console.error('[Verify OTP Error]:', error.message);
    return res.status(500).json({
      success: false,
      message: error.message || 'Verification failed. Please try again.'
    });
  }
});

/**
 * Submit Petition: Saves petition details to MySQL only after successful OTP verification
 */
app.post('/api/petitions/submit', petitionActionLimiter, async (req, res) => {
  try {
    const { verificationToken, email, phone, name, constituency, subject, details, category, department, attachment, voiceAttachment } = req.body;

    if (!verificationToken || typeof verificationToken !== 'string') {
      return res.status(401).json({
        success: false,
        message: 'Verification required. Please complete OTP verification before submitting a petition.'
      });
    }

    const cleanEmail = sanitizeEmail(email);
    const cleanPhone = sanitizePhone(phone);

    if (!cleanEmail && !cleanPhone) {
      return res.status(400).json({ success: false, message: 'Valid email address is required.' });
    }

    if (cleanEmail && !isValidEmail(cleanEmail)) {
      return res.status(400).json({ success: false, message: 'Please provide a valid email address.' });
    }

    if (!name || name.trim().length < 2) {
      return res.status(400).json({ success: false, message: 'Please provide the petitioner name.' });
    }

    if (!subject || subject.trim().length < 3 || subject.trim().length > 150) {
      return res.status(400).json({ success: false, message: 'Petition subject must be between 3 and 150 characters.' });
    }

    if (!details || details.trim().length < 10 || details.trim().length > 2000) {
      return res.status(400).json({ success: false, message: 'Petition details must be between 10 and 2000 characters.' });
    }

    const pool = await getPool();

    // Verify token validity (must be for submit_petition or login, verified, and under 15 minutes old)
    const [tokenRecords] = await pool.query(
      `SELECT id, email, phone FROM otp_verifications
       WHERE verification_token = ?
         AND (
           (? IS NOT NULL AND email = ?)
           OR (? IS NOT NULL AND phone = ?)
         )
         AND purpose IN ('submit_petition', 'login')
         AND is_verified = TRUE
         AND TIMESTAMPDIFF(MINUTE, created_at, NOW()) <= 15
       LIMIT 1`,
      [verificationToken, cleanEmail || null, cleanEmail || null, cleanPhone || null, cleanPhone || null]
    );

    if (tokenRecords.length === 0) {
      return res.status(403).json({
        success: false,
        message: 'Verification session expired or invalid. Please verify your email again.'
      });
    }

    // Invalidate the token immediately to prevent replay submissions
    await pool.query('UPDATE otp_verifications SET verification_token = NULL WHERE id = ?', [tokenRecords[0].id]);

    // Upsert petitioner
    const cleanName = name.trim();
    const cleanConstituency = constituency ? constituency.trim() : 'Thiruparankundram';

    // Find existing petitioner by email or phone
    const [existingPetitioner] = await pool.query(
      `SELECT id FROM petitioners
       WHERE (? IS NOT NULL AND LOWER(email) = LOWER(?))
          OR (? IS NOT NULL AND phone = ?)
       LIMIT 1`,
      [cleanEmail || null, cleanEmail || null, cleanPhone || null, cleanPhone || null]
    );

    let petitionerId;
    if (existingPetitioner.length > 0) {
      petitionerId = existingPetitioner[0].id;
      await pool.query(
        `UPDATE petitioners
         SET name = ?,
             email = COALESCE(?, email),
             phone = COALESCE(?, phone),
             constituency = ?
         WHERE id = ?`,
        [cleanName, cleanEmail || null, cleanPhone || null, cleanConstituency, petitionerId]
      );
    } else {
      const [insertResult] = await pool.query(
        'INSERT INTO petitioners (email, phone, name, constituency) VALUES (?, ?, ?, ?)',
        [cleanEmail || null, cleanPhone || null, cleanName, cleanConstituency]
      );
      petitionerId = insertResult.insertId;
    }

    // Generate unique petition reference number: CTR-YYYYMM-XXXXXX
    const dateObj = new Date();
    const yearMonth = `${dateObj.getFullYear().toString().slice(-2)}${String(dateObj.getMonth() + 1).padStart(2, '0')}`;
    const randomSuffix = Math.floor(100000 + Math.random() * 900000);
    const referenceNo = `CTR-${yearMonth}-${randomSuffix}`;

    const cleanSubject = subject.trim();
    const cleanDetails = details.trim();
    const cleanCategory = category ? category.trim() : 'Public Welfare';
    const cleanDepartment = department && department.trim() ? department.trim() : 'General Administration';

    // Parse optional uploaded document/attachment (PDF, Image, Video, Doc)
    let cleanAttachmentName = null;
    let cleanAttachmentType = null;
    let cleanAttachmentData = null;

    if (attachment && typeof attachment === 'object') {
      if (attachment.name && typeof attachment.name === 'string') {
        cleanAttachmentName = attachment.name.trim().slice(0, 255);
      }
      if (attachment.type && typeof attachment.type === 'string') {
        cleanAttachmentType = attachment.type.trim().slice(0, 100);
      }
      if (attachment.data && typeof attachment.data === 'string') {
        // Support base64 data URLs up to 40MB (supports videos, photos, docs)
        if (attachment.data.startsWith('data:') && attachment.data.length <= 40 * 1024 * 1024) {
          cleanAttachmentData = attachment.data;
        }
      }
    }

    // Parse optional WhatsApp Voice Note attachment
    let cleanVoiceAttachmentName = null;
    let cleanVoiceAttachmentType = null;
    let cleanVoiceAttachmentData = null;

    if (voiceAttachment && typeof voiceAttachment === 'object') {
      if (voiceAttachment.name && typeof voiceAttachment.name === 'string') {
        cleanVoiceAttachmentName = voiceAttachment.name.trim().slice(0, 255);
      }
      if (voiceAttachment.type && typeof voiceAttachment.type === 'string') {
        cleanVoiceAttachmentType = voiceAttachment.type.trim().slice(0, 100);
      }
      if (voiceAttachment.data && typeof voiceAttachment.data === 'string') {
        if (voiceAttachment.data.startsWith('data:') && voiceAttachment.data.length <= 40 * 1024 * 1024) {
          cleanVoiceAttachmentData = voiceAttachment.data;
        }
      }
    }

    // Insert petition
    const [petitionResult] = await pool.query(
      `INSERT INTO petitions (
        reference_no, petitioner_id, email, phone, subject, description,
        category, department, status,
        attachment_name, attachment_type, attachment_data,
        voice_attachment_name, voice_attachment_type, voice_attachment_data
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'Received', ?, ?, ?, ?, ?, ?)`,
      [
        referenceNo, petitionerId, cleanEmail || null, cleanPhone || null, cleanSubject, cleanDetails, cleanCategory, cleanDepartment,
        cleanAttachmentName, cleanAttachmentType, cleanAttachmentData,
        cleanVoiceAttachmentName, cleanVoiceAttachmentType, cleanVoiceAttachmentData
      ]
    );

    const petitionId = petitionResult.insertId;

    // Record initial status in status history
    await pool.query(
      `INSERT INTO petition_status_history (petition_id, status, comments, updated_by)
       VALUES (?, 'Received', 'Petition registered successfully via Citizen Portal.', 'Constituency Office')`,
      [petitionId]
    );

    // Automatically send full petition notification ONLY to ironkyle007@gmail.com immediately after database storage
    // Does NOT send notification to petition submitter, per requirement
    sendAdminPetitionNotificationEmail({
      referenceNo,
      name: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      constituency: cleanConstituency,
      subject: cleanSubject,
      category: cleanCategory,
      department: cleanDepartment,
      details: cleanDetails,
      attachmentName: cleanAttachmentName,
      attachmentType: cleanAttachmentType,
      attachmentData: cleanAttachmentData,
      voiceAttachmentName: cleanVoiceAttachmentName,
      voiceAttachmentType: cleanVoiceAttachmentType,
      voiceAttachmentData: cleanVoiceAttachmentData,
      createdAt: new Date()
    }).catch((emailErr) => {
      // If email delivery fails, keep the petition safely stored in database and log the error
      console.error(`[Admin Notification Delivery Error for ${referenceNo}]:`, emailErr.message);
    });

    return res.status(201).json({
      success: true,
      message: 'Petition submitted successfully and recorded in the database.',
      referenceNo,
      petition: {
        referenceNo,
        petitionerName: cleanName,
        email: cleanEmail ? maskEmail(cleanEmail) : null,
        phone: cleanPhone ? `+91 ******${cleanPhone.slice(-4)}` : null,
        subject: cleanSubject,
        status: 'Received',
        hasAttachment: !!(cleanAttachmentName || cleanVoiceAttachmentName),
        hasDocAttachment: !!cleanAttachmentName,
        hasVoiceAttachment: !!cleanVoiceAttachmentName,
        attachmentName: cleanAttachmentName,
        voiceAttachmentName: cleanVoiceAttachmentName,
        createdAt: new Date().toISOString()
      }
    });
  } catch (error) {
    console.error('[Submit Petition Error]:', error.message);
    return res.status(500).json({
      success: false,
      message: error.message || 'Failed to submit petition. Please try again.'
    });
  }
});

/**
 * Track Petition: Displays verified tracking info only after OTP verification
 */
app.post('/api/petitions/track', petitionActionLimiter, async (req, res) => {
  try {
    const { verificationToken, referenceNo, email, phone } = req.body;

    if (!verificationToken || typeof verificationToken !== 'string') {
      return res.status(401).json({
        success: false,
        message: 'Security verification required. Please verify via OTP to view petition status.'
      });
    }

    const cleanEmail = sanitizeEmail(email);
    const cleanPhone = sanitizePhone(phone);

    if (!cleanEmail && !cleanPhone) {
      return res.status(400).json({ success: false, message: 'Registered email address or mobile number is required.' });
    }

    if (!referenceNo || typeof referenceNo !== 'string') {
      return res.status(400).json({ success: false, message: 'Petition reference number is required.' });
    }

    const cleanRef = sanitizeReferenceNo(referenceNo);
    if (!cleanRef) {
      return res.status(400).json({ success: false, message: 'Valid petition reference number is required.' });
    }
    const pool = await getPool();

    // Verify token validity for tracking
    const [tokenRecords] = await pool.query(
      `SELECT id FROM otp_verifications
       WHERE verification_token = ?
         AND (
           (? IS NOT NULL AND email = ?)
           OR (? IS NOT NULL AND phone = ?)
         )
         AND purpose IN ('track_petition', 'login')
         AND is_verified = TRUE
         AND TIMESTAMPDIFF(MINUTE, created_at, NOW()) <= 30
       LIMIT 1`,
      [verificationToken, cleanEmail || null, cleanEmail || null, cleanPhone || null, cleanPhone || null]
    );

    if (tokenRecords.length === 0) {
      return res.status(403).json({
        success: false,
        message: 'Tracking session expired or unauthorized. Please verify your email again.'
      });
    }

    // Query petition and petitioner details
    let matchQuery = `
      SELECT p.id, p.reference_no, p.subject, p.description, p.category, COALESCE(p.department, 'General Administration') AS department, p.status,
             p.admin_notes, p.created_at, p.updated_at, p.email, p.phone,
             p.attachment_name, p.attachment_type, p.attachment_data,
             p.voice_attachment_name, p.voice_attachment_type, p.voice_attachment_data,
             c.name AS petitioner_name, c.constituency
      FROM petitions p
      JOIN petitioners c ON p.petitioner_id = c.id
      WHERE LOWER(p.reference_no) = LOWER(?)
    `;
    const matchParams = [cleanRef];

    if (cleanEmail) {
      matchQuery += ` AND (LOWER(COALESCE(p.email, '')) = LOWER(?) OR LOWER(COALESCE(c.email, '')) = LOWER(?))`;
      matchParams.push(cleanEmail, cleanEmail);
    } else if (cleanPhone) {
      matchQuery += ` AND (p.phone = ? OR c.phone = ?)`;
      matchParams.push(cleanPhone, cleanPhone);
    }

    const [petitions] = await pool.query(matchQuery + ' LIMIT 1', matchParams);

    if (petitions.length === 0) {
      return res.status(404).json({
        success: false,
        message: `No record found for reference number "${cleanRef}" registered to this account.`
      });
    }

    const petition = petitions[0];

    // Query status history timeline
    const [history] = await pool.query(
      `SELECT id, status, comments, updated_by, created_at
       FROM petition_status_history
       WHERE petition_id = ?
       ORDER BY created_at ASC`,
      [petition.id]
    );

    return res.json({
      success: true,
      petition: {
        referenceNo: petition.reference_no,
        subject: petition.subject,
        description: petition.description,
        category: petition.category,
        department: petition.department || 'General Administration',
        status: petition.status,
        adminNotes: petition.admin_notes,
        createdAt: petition.created_at,
        updatedAt: petition.updated_at,
        petitionerName: petition.petitioner_name,
        constituency: petition.constituency,
        maskedEmail: petition.email ? maskEmail(petition.email) : null,
        maskedPhone: petition.phone ? `+91 ******${petition.phone.slice(-4)}` : null,
        attachmentName: petition.attachment_name || null,
        attachmentType: petition.attachment_type || null,
        attachmentData: petition.attachment_data || null,
        voiceAttachmentName: petition.voice_attachment_name || null,
        voiceAttachmentType: petition.voice_attachment_type || null,
        voiceAttachmentData: petition.voice_attachment_data || null,
        history: history.map((item) => ({
          status: item.status,
          comments: item.comments,
          updatedBy: item.updated_by,
          date: item.created_at
        }))
      }
    });
  } catch (error) {
    console.error('[Track Petition Error]:', error.message);
    return res.status(500).json({
      success: false,
      message: error.message || 'Failed to track petition. Please try again.'
    });
  }
});

/**
 * Citizen Login Petitions: Retrieves all petitions submitted by a verified email
 */
app.post('/api/citizen/my-petitions', petitionActionLimiter, async (req, res) => {
  try {
    const { verificationToken, email } = req.body;
    const cleanEmail = sanitizeEmail(email);

    if (!verificationToken || !cleanEmail) {
      return res.status(401).json({ success: false, message: 'Authentication required.' });
    }

    const pool = await getPool();
    const [tokenRecords] = await pool.query(
      `SELECT id FROM otp_verifications
       WHERE verification_token = ? AND email = ?
         AND is_verified = TRUE
         AND TIMESTAMPDIFF(MINUTE, created_at, NOW()) <= 60
       LIMIT 1`,
      [verificationToken, cleanEmail]
    );

    if (tokenRecords.length === 0) {
      return res.status(403).json({ success: false, message: 'Session expired. Please log in again.' });
    }

    const [petitions] = await pool.query(
      `SELECT p.reference_no, p.subject, p.category, COALESCE(p.department, 'General Administration') AS department, p.status, p.created_at, p.attachment_name
       FROM petitions p
       LEFT JOIN petitioners c ON p.petitioner_id = c.id
       WHERE LOWER(COALESCE(p.email, '')) = LOWER(?)
          OR LOWER(COALESCE(c.email, '')) = LOWER(?)
       ORDER BY p.id DESC`,
      [cleanEmail, cleanEmail]
    );

    return res.json({
      success: true,
      email: cleanEmail,
      petitions: petitions.map((p) => ({
        referenceNo: p.reference_no,
        subject: p.subject,
        category: p.category,
        department: p.department || 'General Administration',
        status: p.status,
        hasAttachment: !!p.attachment_name,
        attachmentName: p.attachment_name || null,
        createdAt: p.created_at
      }))
    });
  } catch (error) {
    console.error('[My Petitions Error]:', error.message);
    return res.status(500).json({ success: false, message: error.message });
  }
});

// ==========================================
// MLA CONSTITUENCY OFFICE ADMIN PORTAL APIS
// ==========================================

// In-memory admin session storage: sessionToken -> { username, role, loginAt }
const adminSessions = new Map();

function verifyAdminSession(req) {
  const authHeader = req.headers.authorization || '';
  let token = '';
  if (authHeader.startsWith('Bearer ')) {
    token = authHeader.slice(7).trim();
  } else if (req.headers['x-admin-token']) {
    token = String(req.headers['x-admin-token']).trim();
  }
  if (!token) return null;
  const session = adminSessions.get(token);
  if (!session) return null;

  // Session expiry: 7 days
  if (Date.now() - session.loginAt > 7 * 24 * 60 * 60 * 1000) {
    adminSessions.delete(token);
    return null;
  }
  return session;
}

function requireAdminAuth(req, res, next) {
  const session = verifyAdminSession(req);
  if (!session) {
    return res.status(401).json({
      success: false,
      message: 'அங்கீகரிக்கப்படாத அணுகல். நிர்வாக அமர்வு காலாவதியானது (Unauthorized admin session. Please log in again).'
    });
  }
  req.adminSession = session;
  next();
}

/**
 * Admin Login Endpoint
 * Default credentials: username 'admin', password '1234'
 */
app.post('/api/admin/login', (req, res) => {
  try {
    const { username, password } = req.body || {};
    const configuredUser = (process.env.ADMIN_USERNAME || 'admin').trim();
    const configuredPass = (process.env.ADMIN_PASSWORD || '1234').trim();

    if (!username || !password) {
      return res.status(400).json({
        success: false,
        message: 'பயனர்பெயர் மற்றும் கடவுச்சொல்லை உள்ளிடவும் (Username and password are required).'
      });
    }

    if (username.trim() !== configuredUser || String(password).trim() !== configuredPass) {
      return res.status(401).json({
        success: false,
        message: 'தவறான பயனர்பெயர் அல்லது கடவுச்சொல் (Invalid admin username or password).'
      });
    }

    // Generate secure crypto session token
    const token = 'adm_' + crypto.randomBytes(32).toString('hex');
    adminSessions.set(token, {
      username: configuredUser,
      role: 'Constituency Administrator',
      loginAt: Date.now()
    });

    console.log(`[Admin Portal] Administrator "${configuredUser}" logged in successfully at ${new Date().toISOString()}`);

    return res.json({
      success: true,
      message: 'நிர்வாக உள்நுழைவு வெற்றிகரமானது (Admin login successful).',
      token,
      user: {
        username: configuredUser,
        role: 'தொகுதி அலுவலக நிர்வாகி'
      }
    });
  } catch (error) {
    console.error('[Admin Login Error]:', error.message);
    return res.status(500).json({ success: false, message: 'நிர்வாக உள்நுழைவு தோல்வியடைந்தது.' });
  }
});

/**
 * Admin Logout Endpoint
 */
app.post('/api/admin/logout', (req, res) => {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : String(req.headers['x-admin-token'] || '').trim();
  if (token) {
    adminSessions.delete(token);
  }
  return res.json({ success: true, message: 'வெற்றிகரமாக வெளியேற்றப்பட்டது (Logged out successfully).' });
});

/**
 * Admin Verify Session Endpoint
 */
app.get('/api/admin/verify', requireAdminAuth, (req, res) => {
  return res.json({
    success: true,
    authenticated: true,
    user: req.adminSession
  });
});

/**
 * Admin Petitions List Endpoint
 * Fetches all petitions joined with petitioner info and calculates summary statistics
 */
app.get('/api/admin/petitions', requireAdminAuth, async (req, res) => {
  try {
    const pool = await getPool();
    const [rows] = await pool.query(`
      SELECT 
        p.id,
        p.reference_no,
        p.subject,
        p.description,
        p.category,
        COALESCE(p.department, 'General Administration') AS department,
        p.status,
        p.admin_notes,
        p.attachment_name,
        p.attachment_type,
        CASE WHEN (p.attachment_data IS NOT NULL AND LENGTH(p.attachment_data) > 0) OR (p.attachment_name IS NOT NULL AND LENGTH(p.attachment_name) > 0) THEN TRUE ELSE FALSE END AS has_attachment,
        p.voice_attachment_name,
        p.voice_attachment_type,
        CASE WHEN (p.voice_attachment_data IS NOT NULL AND LENGTH(p.voice_attachment_data) > 0) OR (p.voice_attachment_name IS NOT NULL AND LENGTH(p.voice_attachment_name) > 0) THEN TRUE ELSE FALSE END AS has_voice_attachment,
        p.created_at,
        p.updated_at,
        COALESCE(c.name, 'பொதுமக்கள்') AS petitioner_name,
        COALESCE(p.phone, c.phone, '') AS petitioner_phone,
        COALESCE(p.email, c.email, '') AS petitioner_email,
        COALESCE(c.constituency, 'திருப்பரங்குன்றம்') AS constituency
      FROM petitions p
      LEFT JOIN petitioners c ON p.petitioner_id = c.id
      ORDER BY p.id DESC
    `);

    const stats = {
      total: rows.length,
      received: 0,
      underReview: 0,
      inProgress: 0,
      resolved: 0,
      rejected: 0
    };

    rows.forEach((r) => {
      const st = (r.status || '').toLowerCase().replace(/\s+/g, '');
      if (st === 'received') stats.received++;
      else if (st === 'underreview') stats.underReview++;
      else if (st === 'inprogress') stats.inProgress++;
      else if (st === 'resolved') stats.resolved++;
      else if (st === 'rejected') stats.rejected++;
      else stats.received++;
    });

    return res.json({
      success: true,
      stats,
      petitions: rows.map((r) => ({
        id: r.id,
        referenceNo: r.reference_no,
        petitionerName: r.petitioner_name,
        phone: r.petitioner_phone,
        email: r.petitioner_email,
        constituency: r.constituency,
        subject: r.subject,
        description: r.description,
        category: r.category,
        department: r.department || 'General Administration',
        status: r.status,
        adminNotes: r.admin_notes,
        hasAttachment: !!(r.has_attachment || r.has_voice_attachment || r.attachment_name || r.voice_attachment_name),
        hasDocAttachment: !!(r.has_attachment || r.attachment_name),
        hasVoiceAttachment: !!(r.has_voice_attachment || r.voice_attachment_name),
        attachmentName: r.attachment_name,
        attachmentType: r.attachment_type,
        voiceAttachmentName: r.voice_attachment_name,
        voiceAttachmentType: r.voice_attachment_type,
        createdAt: r.created_at,
        updatedAt: r.updated_at
      }))
    });
  } catch (error) {
    console.error('[Admin Petitions Error]:', error.message);
    return res.status(500).json({ success: false, message: error.message || 'மனுக்களை ஏற்றுவதில் பிழை ஏற்பட்டது.' });
  }
});

/**
 * Admin Single Petition Detail & History
 */
app.get('/api/admin/petitions/:id', requireAdminAuth, async (req, res) => {
  try {
    const petitionId = parseInt(req.params.id, 10);
    if (!petitionId) {
      return res.status(400).json({ success: false, message: 'செல்லுபடியாகாத மனு எண்.' });
    }

    const pool = await getPool();
    const [rows] = await pool.query(
      `SELECT 
        p.id,
        p.reference_no,
        p.subject,
        p.description,
        p.category,
        COALESCE(p.department, 'General Administration') AS department,
        p.status,
        p.admin_notes,
        p.attachment_name,
        p.attachment_type,
        CASE WHEN (p.attachment_data IS NOT NULL AND LENGTH(p.attachment_data) > 0) OR (p.attachment_name IS NOT NULL AND LENGTH(p.attachment_name) > 0) THEN TRUE ELSE FALSE END AS has_attachment,
        p.voice_attachment_name,
        p.voice_attachment_type,
        CASE WHEN (p.voice_attachment_data IS NOT NULL AND LENGTH(p.voice_attachment_data) > 0) OR (p.voice_attachment_name IS NOT NULL AND LENGTH(p.voice_attachment_name) > 0) THEN TRUE ELSE FALSE END AS has_voice_attachment,
        p.created_at,
        p.updated_at,
        COALESCE(c.name, 'பொதுமக்கள்') AS petitioner_name,
        COALESCE(p.phone, c.phone, '') AS petitioner_phone,
        COALESCE(p.email, c.email, '') AS petitioner_email,
        COALESCE(c.address, '') AS petitioner_address,
        COALESCE(c.constituency, 'திருப்பரங்குன்றம்') AS constituency
      FROM petitions p
      LEFT JOIN petitioners c ON p.petitioner_id = c.id
      WHERE p.id = ?
      LIMIT 1`,
      [petitionId]
    );

    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: 'மனு காணப்படவில்லை.' });
    }

    const [history] = await pool.query(
      `SELECT status, comments, updated_by, created_at FROM petition_status_history WHERE petition_id = ? ORDER BY id ASC`,
      [petitionId]
    );

    return res.json({
      success: true,
      petition: rows[0],
      history: history.map((h) => ({
        status: h.status,
        comments: h.comments,
        updatedBy: h.updated_by,
        date: h.created_at
      }))
    });
  } catch (error) {
    console.error('[Admin Petition Detail Error]:', error.message);
    return res.status(500).json({ success: false, message: error.message });
  }
});

/**
 * Admin Attachment Loader: Stream / return base64 attachment data on demand
 */
app.get('/api/admin/petitions/:id/attachment', requireAdminAuth, async (req, res) => {
  try {
    const petitionId = parseInt(req.params.id, 10);
    const pool = await getPool();
    const [rows] = await pool.query(
      `SELECT reference_no, attachment_name, attachment_type, attachment_data,
              voice_attachment_name, voice_attachment_type, voice_attachment_data
       FROM petitions WHERE id = ? LIMIT 1`,
      [petitionId]
    );

    if (rows.length === 0 || (!rows[0].attachment_data && !rows[0].voice_attachment_data && !rows[0].attachment_name && !rows[0].voice_attachment_name)) {
      return res.status(404).json({ success: false, message: 'இணைப்பு ஆவணம் எதுவும் இல்லை.' });
    }

    const attRow = rows[0];
    const payload = {
      success: true,
      referenceNo: attRow.reference_no,
      name: attRow.attachment_name,
      type: attRow.attachment_type,
      data: attRow.attachment_data,
      attachmentName: attRow.attachment_name,
      attachmentType: attRow.attachment_type,
      attachmentData: attRow.attachment_data,
      voiceName: attRow.voice_attachment_name,
      voiceType: attRow.voice_attachment_type,
      voiceData: attRow.voice_attachment_data,
      voiceAttachmentName: attRow.voice_attachment_name,
      voiceAttachmentType: attRow.voice_attachment_type,
      voiceAttachmentData: attRow.voice_attachment_data,
      attachment: {
        name: attRow.attachment_name,
        type: attRow.attachment_type,
        data: attRow.attachment_data,
        attachmentName: attRow.attachment_name,
        attachmentType: attRow.attachment_type,
        attachmentData: attRow.attachment_data,
        voiceName: attRow.voice_attachment_name,
        voiceType: attRow.voice_attachment_type,
        voiceData: attRow.voice_attachment_data,
        voiceAttachmentName: attRow.voice_attachment_name,
        voiceAttachmentType: attRow.voice_attachment_type,
        voiceAttachmentData: attRow.voice_attachment_data
      }
    };

    return res.json(payload);
  } catch (error) {
    console.error('[Admin Attachment Error]:', error.message);
    return res.status(500).json({ success: false, message: error.message });
  }
});

/**
 * Admin Update Petition Status: Updates status, saves admin remarks, and appends to history log
 */
app.post('/api/admin/petitions/:id/update-status', requireAdminAuth, async (req, res) => {
  try {
    const petitionId = parseInt(req.params.id, 10);
    const { status, adminNotes, department } = req.body || {};

    const validStatuses = ['Received', 'Under Review', 'In Progress', 'Resolved', 'Rejected'];
    if (!status || !validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `செல்லுபடியாகாத நிலை. அனுமதிக்கப்பட்டவை: ${validStatuses.join(', ')}`
      });
    }

    const cleanNotes = (adminNotes || '').trim();
    const cleanDept = (department || '').trim();
    const pool = await getPool();

    const [petCheck] = await pool.query('SELECT id, reference_no, email, subject, department FROM petitions WHERE id = ? LIMIT 1', [petitionId]);
    if (petCheck.length === 0) {
      return res.status(404).json({ success: false, message: 'மனு காணப்படவில்லை.' });
    }

    const petition = petCheck[0];

    // Update main petition status, admin notes and department
    await pool.query(
      `UPDATE petitions SET status = ?, admin_notes = ?, department = COALESCE(?, department), updated_at = NOW() WHERE id = ?`,
      [status, cleanNotes || null, cleanDept || null, petitionId]
    );

    // Record into status timeline
    const historyRemark = cleanNotes 
      ? (cleanDept ? `[துறை: ${cleanDept}] ${cleanNotes}` : cleanNotes)
      : (cleanDept ? `மனு "${cleanDept}" துறைக்கு ஒதுக்கப்பட்டது. நிலை: "${status}".` : `மனுவின் நிலை "${status}" என மாற்றப்பட்டது.`);
    
    await pool.query(
      `INSERT INTO petition_status_history (petition_id, status, comments, updated_by)
       VALUES (?, ?, ?, 'சி.டி.ஆர். நிர்மல் குமார் அலுவலகம்')`,
      [petitionId, status, historyRemark]
    );

    return res.json({
      success: true,
      message: `மனு ${petition.reference_no} நிலை "${status}" என வெற்றிகரமாக மாற்றப்பட்டது.`,
      status,
      adminNotes: cleanNotes,
      department: cleanDept || petition.department,
      historyItem: {
        status,
        comments: historyRemark,
        updatedBy: 'சி.டி.ஆர். நிர்மல் குமார் அலுவலகம்',
        date: new Date().toISOString()
      }
    });
  } catch (error) {
    console.error('[Admin Update Status Error]:', error.message);
    return res.status(500).json({ success: false, message: error.message || 'நிலை மாற்றுவதில் பிழை ஏற்பட்டது.' });
  }
});

/**
 * Admin Reports Summary: Breakdown by Department & Status
 */
app.get('/api/admin/reports/summary', requireAdminAuth, async (req, res) => {
  try {
    const pool = await getPool();
    const [deptCounts] = await pool.query(`
      SELECT 
        COALESCE(department, 'General Administration') AS department,
        COUNT(*) AS total,
        SUM(CASE WHEN status = 'Received' THEN 1 ELSE 0 END) AS received,
        SUM(CASE WHEN status = 'Under Review' THEN 1 ELSE 0 END) AS underReview,
        SUM(CASE WHEN status = 'In Progress' THEN 1 ELSE 0 END) AS inProgress,
        SUM(CASE WHEN status = 'Resolved' THEN 1 ELSE 0 END) AS resolved,
        SUM(CASE WHEN status = 'Rejected' THEN 1 ELSE 0 END) AS rejected
      FROM petitions
      GROUP BY COALESCE(department, 'General Administration')
      ORDER BY total DESC
    `);

    const [totalRows] = await pool.query(`
      SELECT 
        COUNT(*) AS total,
        SUM(CASE WHEN status = 'Resolved' THEN 1 ELSE 0 END) AS totalResolved
      FROM petitions
    `);

    return res.json({
      success: true,
      departmentStats: deptCounts,
      overall: totalRows[0] || { total: 0, totalResolved: 0 }
    });
  } catch (error) {
    console.error('[Admin Reports Summary Error]:', error.message);
    return res.status(500).json({ success: false, message: error.message });
  }
});

/**
 * Admin Reports CSV Export
 */
app.get('/api/admin/reports/csv', requireAdminAuth, async (req, res) => {
  try {
    const pool = await getPool();
    const [rows] = await pool.query(`
      SELECT 
        p.reference_no,
        p.created_at,
        COALESCE(c.name, 'பொதுமக்கள்') AS petitioner_name,
        COALESCE(p.phone, c.phone, '') AS phone,
        COALESCE(p.email, c.email, '') AS email,
        COALESCE(c.constituency, 'திருப்பரங்குன்றம்') AS constituency,
        p.subject,
        p.category,
        COALESCE(p.department, 'General Administration') AS department,
        p.status,
        COALESCE(p.admin_notes, '') AS admin_notes
      FROM petitions p
      LEFT JOIN petitioners c ON p.petitioner_id = c.id
      ORDER BY p.id DESC
    `);

    const headers = ['Reference No', 'Date', 'Petitioner Name', 'Phone', 'Email', 'Constituency', 'Subject', 'Category', 'Department', 'Status', 'Admin Remarks'];
    const csvRows = [headers.join(',')];

    for (const r of rows) {
      const escape = (val) => `"${String(val || '').replace(/"/g, '""')}"`;
      csvRows.push([
        escape(r.reference_no),
        escape(new Date(r.created_at).toISOString().slice(0, 10)),
        escape(r.petitioner_name),
        escape(r.phone),
        escape(r.email),
        escape(r.constituency),
        escape(r.subject),
        escape(r.category),
        escape(r.department),
        escape(r.status),
        escape(r.admin_notes)
      ].join(','));
    }

    const csvContent = '\uFEFF' + csvRows.join('\r\n');
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="Petitions_Report_${new Date().toISOString().slice(0, 10)}.csv"`);
    return res.send(csvContent);
  } catch (error) {
    console.error('[Admin Reports CSV Error]:', error.message);
    return res.status(500).json({ success: false, message: error.message });
  }
});

// Global API error handler ensuring JSON responses
app.use('/api', (err, req, res, next) => {
  console.error('[API Error]:', err);
  return res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal server error occurred.'
  });
});

// ---------------- STATIC FRONTEND SERVING ---------------- //
const distPath = path.resolve(__dirname, '../dist');
const publicPath = path.resolve(__dirname, '../public');

// Serve compiled static assets from dist/ and public/
app.use(express.static(distPath));
app.use(express.static(publicPath));

// Fallback: for any non-API GET request, serve dist/index.html (Single Page Application)
app.use((req, res, next) => {
  if (req.method !== 'GET') return next();
  if (req.path.startsWith('/api')) {
    return res.status(404).json({ success: false, message: `API route "${req.path}" not found.` });
  }

  const indexPath = path.resolve(distPath, 'index.html');
  if (fs.existsSync(indexPath)) {
    return res.sendFile(indexPath);
  }

  return res.status(404).send(`
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8">
        <title>Frontend Build Required</title>
      </head>
      <body style="font-family:sans-serif;padding:40px;text-align:center;background:#f7f4ed;color:#251914;">
        <h2 style="color:#78221e;">Frontend build not found</h2>
        <p>Please run <code>npm run build</code> in the project directory, or view the live development server on <a href="https://localhost:5173" style="color:#78221e;">https://localhost:5173</a>.</p>
      </body>
    </html>
  `);
});

// Start server immediately on 0.0.0.0 and PORT to guarantee instant port binding on Render
function startServer() {
  const server = app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Server] CTR Nirmal Kumar Backend API running on port ${PORT}`);
    const smtpStatus = getSmtpStatus();
    console.log(`[SMTP] Status: ${smtpStatus.status} (Host: ${smtpStatus.host}:${smtpStatus.port}, User: ${smtpStatus.senderEmail})`);
  });

  // Render Load Balancer compatibility: keep-alive > 90s prevents 502 Bad Gateway errors
  server.keepAliveTimeout = 120 * 1000;
  server.headersTimeout = 125 * 1000;

  // Initialize database concurrently
  initDatabase().catch((dbErr) => {
    console.error('[Database Error during startup]:', dbErr.message);
  });

  // Graceful shutdown handling for Render zero-downtime deploys
  const gracefulShutdown = (signal) => {
    console.log(`[Server] Received ${signal}, closing server gracefully...`);
    server.close(() => {
      console.log('[Server] HTTP connections closed.');
      process.exit(0);
    });
  };

  process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
  process.on('SIGINT', () => gracefulShutdown('SIGINT'));
}

startServer();
