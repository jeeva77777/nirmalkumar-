import React, { useEffect, useState, useRef } from "react";
import ConstituencyMap from "./ConstituencyMap.jsx";
import MlaOfficeSection from "./MlaOfficeSection.jsx";
import {
  AlertCircle,
  AlertTriangle,
  ArrowDown,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  BriefcaseBusiness,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Copy,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  Filter,
  GraduationCap,
  Inbox,
  Instagram,
  KeyRound,
  Landmark,
  Lock,
  LogOut,
  Mail,
  Menu,
  MessageSquare,
  Mic,
  MicOff,
  Paperclip,
  Pause,
  Phone,
  Play,
  RefreshCw,
  RotateCcw,
  Scale,
  Search,
  ShieldCheck,
  Square,
  Sun,
  Trash2,
  UploadCloud,
  User,
  Video,
  Volume2,
  X,
  Youtube
} from "lucide-react";
import "./political.css";

const PETITION_DEPARTMENTS = [
  { key: "General Administration", ta: "பொது நிர்வாகம் (General Administration)", en: "General Administration" },
  { key: "Revenue & Land Administration", ta: "வருவாய் & நில நிர்வாகம் (Revenue & Land)", en: "Revenue & Land Administration" },
  { key: "Highways & Public Works (PWD)", ta: "நெடுஞ்சாலை & பொதுப்பணி (Highways & PWD)", en: "Highways & Public Works (PWD)" },
  { key: "TANGEDCO / Electricity Board", ta: "மின்வாரியம் (TANGEDCO / Electricity Board)", en: "TANGEDCO / Electricity Board" },
  { key: "Municipal & Rural Sanitation", ta: "நகராட்சி & ஊரக சுகாதாரம் (Sanitation & Water)", en: "Municipal & Rural Sanitation" },
  { key: "Police & Law Enforcement", ta: "காவல்துறை & சட்டம் ஒழுங்கு (Police & Law)", en: "Police & Law Enforcement" },
  { key: "Social Welfare & Women Rights", ta: "சமூக நலம் & மகளிர் உரிமை (Social Welfare)", en: "Social Welfare & Women Rights" },
  { key: "Education & Youth Welfare", ta: "கல்வி & இளைஞர் நலம் (Education & Youth)", en: "Education & Youth Welfare" },
  { key: "Others", ta: "மற்றவை (Others)", en: "Others" }
];

const WAVE_BARS = [12, 18, 28, 14, 22, 32, 18, 24, 38, 20, 26, 16, 30, 22, 14, 28, 36, 18, 24, 30, 16, 22, 28, 14];

const MONTH_INDEX = {
  JAN: 1, FEB: 2, MAR: 3, APR: 4, MAY: 5, JUN: 6,
  JUL: 7, AUG: 8, SEP: 9, OCT: 10, NOV: 11, DEC: 12
};

const parseEventDateValue = (dateStr = "") => {
  const parts = String(dateStr).trim().toUpperCase().split(/\s+/);
  if (parts.length === 3) {
    const day = parseInt(parts[0], 10) || 0;
    const month = MONTH_INDEX[parts[1]] || 0;
    const year = parseInt(parts[2], 10) || 0;
    return year * 10000 + month * 100 + day;
  }
  if (parts.length === 2) {
    const month = MONTH_INDEX[parts[0]] || 0;
    const year = parseInt(parts[1], 10) || 0;
    return year * 10000 + month * 100;
  }
  return 0;
};

const sortByNewestDate = (items) =>
  [...items].sort((a, b) => parseEventDateValue(b.date) - parseEventDateValue(a.date));

const media = "https://ctrnirmalkumar.com/wp-content/uploads/2026/";
const rawStories = [
  {
    id: "madurai-bni-mmd-2026",
    date: "05 DEC 2026",
    dateTamil: "05 டிசம்பர் 2026",
    category: "BUSINESS & ENTERPRISE · MADURAI",
    categoryTamil: "தொழில் & வணிகம் · மதுரை",
    title: "Madurai: Minister CTR Nirmal Kumar Interacts with Entrepreneurs at MMD 2026 – BNI Business Conclave",
    tamil: "மதுரை: MMD 2026 – BNI வணிகக் கூட்டத்தில் தொழில்முனைவோர்களுடன் அமைச்சர் CTR. நிர்மல் குமார் கலந்துரையாடல்",
    summary: "On 05.12.2026, Hon’ble Minister for Energy & Law Thiru. CTR Nirmal Kumar attended the MMD 2026 – BNI Business Meet held at The Residency Signature Hotel (5 L), Madurai, and interacted with entrepreneurs and business leaders. Madurai West MLA Thiru. S.R. Thangapandi and Madurai South MLA Thiru. M.M. Gobisan were present.",
    summaryTamil: "05.12.2026 அன்று மதுரை மாவட்டம் 5 L, The Residency Signature ஹோட்டலில் நடைபெற்ற MMD 2026 – BNI வணிகக் கூட்டத்தில் கலந்துகொண்டு, தொழில்முனைவோர்கள் மற்றும் வணிகத் துறையினருடன் மாண்புமிகு எரிசக்தி மற்றும் சட்டத்துறை அமைச்சர் திரு. CTR நிர்மல் குமார் அவர்கள் கலந்துரையாடினார். இந்நிகழ்வில் மதுரை மேற்கு சட்டமன்ற உறுப்பினர் திரு. எஸ்.ஆர். தங்கப்பாண்டி மற்றும் மதுரை தெற்கு சட்டமன்ற உறுப்பினர் திரு. எம்.எம். கோபிசன் ஆகியோர் உடனிருந்தனர்.",
    image: "/madurai-bni-mmd-2.jpg",
    photos: [
      "/madurai-bni-mmd-2.jpg",
      "/madurai-bni-mmd-1.jpg",
      "/madurai-bni-mmd-3.jpg"
    ],
    videoUrl: "/madurai-bni-mmd-2026.mp4",
    alt: "Minister CTR Nirmal Kumar addressing entrepreneurs at MMD 2026 BNI Business Meet in Madurai",
    altTamil: "மதுரை MMD 2026 – BNI வணிகக் கூட்டத்தில் உரையாற்றும் அமைச்சர் CTR நிர்மல் குமார்",
    caption: "MMD 2026 · BNI MADURAI",
    captionTamil: "MMD 2026 · BNI மதுரை"
  },
  {
    id: "tcoa-silver-jubilee-chennai",
    date: "02 DEC 2026",
    dateTamil: "02 டிசம்பர் 2026",
    category: "SILVER JUBILEE CONFERENCE · CHENNAI",
    categoryTamil: "வெள்ளி விழா மாநாடு · சென்னை",
    title: "Chennai: Minister CTR Nirmal Kumar Addresses & Greets Tamil Nadu Cable TV Operators Association (TCOA) 25th Silver Jubilee Conference",
    tamil: "சென்னை: தமிழக கேபிள் டிவி ஆபரேட்டர்கள் பொதுநலச் சங்கத்தின் (TCOA) 25-ஆம் ஆண்டு வெள்ளி விழா மாநாட்டில் பங்கேற்பு — CTR. நிர்மல் குமார்",
    summary: "Attended the 25th Silver Jubilee Conference of the Tamil Nadu Cable TV Operators Welfare Association (TCOA) held at Nehru Indoor Stadium, Chennai (02.12.2026). Met and extended warm congratulations and best wishes to TCOA Founder Thiru. Sakilan, State President Thiru. Suba Vellaichamy, State General Secretary Thiru. Radhakrishnan, State Treasurer Thiru. Vishnuvardhan, and cable TV operators gathered from across Tamil Nadu.",
    summaryTamil: "02.12.2026 அன்று சென்னை நேரு உள்விளையாட்டு அரங்கில் நடைபெற்ற தமிழக கேபிள் டிவி ஆபரேட்டர்கள் பொதுநலச் சங்கத்தின் (TCOA) 25-ஆம் ஆண்டு வெள்ளி விழா மாநாட்டில் கலந்துகொண்டு, சங்கத்தின் நிறுவனர் திரு. சகிலன் அவர்கள், மாநிலத் தலைவர் திரு. சுபா வெள்ளைச்சாமி அவர்கள், மாநிலப் பொதுச்செயலாளர் திரு. ராதாகிருஷ்ணன் அவர்கள், மாநிலப் பொருளாளர் திரு. விஷ்ணுவர்தன் அவர்கள் மற்றும் தமிழ்நாடு முழுவதிலுமிருந்து வருகை தந்த கேபிள் டிவி ஆபரேட்டர்களைச் சந்தித்து பாராட்டுகளையும் வாழ்த்துகளையும் தெரிவித்தார்.",
    image: "/tcoa-silver-jubilee-2.jpg",
    photos: [
      "/tcoa-silver-jubilee-2.jpg",
      "/tcoa-silver-jubilee-1.jpg",
      "/tcoa-silver-jubilee-3.jpg"
    ],
    videoUrl: "/tcoa-silver-jubilee.mp4",
    alt: "CTR Nirmal Kumar addressing the TCOA 25th Silver Jubilee Conference at Nehru Indoor Stadium, Chennai",
    altTamil: "சென்னை நேரு உள்விளையாட்டு அரங்கில் நடைபெற்ற TCOA 25-ஆம் ஆண்டு வெள்ளி விழா மாநாட்டில் உரையாற்றும் CTR. நிர்மல் குமார்",
    caption: "TCOA SILVER JUBILEE · CHENNAI",
    captionTamil: "TCOA வெள்ளி விழா மாநாடு · சென்னை"
  },
  {
    id: "law-interns-appointment-2026-2027",
    date: "01 DEC 2026",
    dateTamil: "01 டிசம்பர் 2026",
    category: "LAW & YOUTH · CHENNAI SECRETARIAT",
    categoryTamil: "சட்டத் துறை & இளைஞர் நலன் · தலைமைச் செயலகம்",
    title: "Secretariat, Chennai: Appointment Orders Issued to 28 Newly Selected Law Interns for 2026–2027 on Merit",
    tamil: "தலைமைச் செயலகம்: 2026–2027 ஆண்டிற்காக தகுதியின் அடிப்படையில் தேர்ந்தெடுக்கப்பட்ட 28 சட்டத் துறைத் தன்னார்வப் பயிற்சியாளர்களுக்கு (Law Interns) நியமன ஆணைகள் வழங்கல் — CTR. நிர்மல் குமார்",
    summary: "On 01.12.2026 at the Secretariat, Chennai, Minister for Energy Resources & Law Thiru. CTR Nirmal Kumar handed over training appointment orders to 28 newly selected Law Interns chosen purely on merit for the 2026–2027 term in the Law Department, encouraging them to build hands-on legal and legislative experience.",
    summaryTamil: "01.12.2026 அன்று சென்னை தலைமைச் செயலகத்தில், சட்டத் துறையில் 2026–2027 ஆம் ஆண்டிற்கான தகுதியின் அடிப்படையில் புதிதாகத் தேர்ந்தெடுக்கப்பட்ட 28 சட்டத் துறைத் தன்னார்வப் பயிற்சியாளர்களுக்கு (Law Interns) பயிற்சிக்கான நியமன ஆணைகளை மாண்புமிகு எரிசக்தி மற்றும் சட்டத்துறை அமைச்சர் திரு. CTR நிர்மல் குமார் அவர்கள் வழங்கி வாழ்த்தினார்.",
    image: "/law-interns-appointment-1.jpg",
    photos: [
      "/law-interns-appointment-1.jpg",
      "/law-interns-appointment-2.jpg",
      "/law-interns-appointment-3.jpg"
    ],
    alt: "Minister CTR Nirmal Kumar with the 28 newly appointed Law Interns for 2026–2027 at Chennai Secretariat",
    altTamil: "சென்னை தலைமைச் செயலகத்தில் 2026–2027 ஆண்டிற்கான 28 சட்டத் துறைத் தன்னார்வப் பயிற்சியாளர்களுடன் அமைச்சர் CTR நிர்மல் குமார்",
    caption: "LAW INTERNS APPOINTMENT · CHENNAI",
    captionTamil: "சட்டத் துறைப் பயிற்சியாளர்கள் · சென்னை"
  },
  {
    id: "megamalai-field-inspection",
    date: "20 NOV 2026",
    dateTamil: "20 நவம்பர் 2026",
    category: "FIELD INSPECTION · THENI",
    categoryTamil: "நேரடி கள ஆய்வு · தேனி",
    title: "Theni: Field Inspection & Redressal of Long-Pending Grievances in Varusanadu & Megamalai Hill Villages by Minister CTR Nirmal Kumar",
    tamil: "தேனி: வருசநாடு & மேகமலை மலைக்கிராமங்களில் நேரில் கள ஆய்வு — அமைச்சர் CTR. நிர்மல் குமார்",
    summary: "In accordance with the directives of the Hon’ble Chief Minister, Minister CTR Nirmal Kumar conducted an intensive on-ground field inspection in the remote hill villages surrounding Varusanadu and Megamalai in Theni district. The Minister directly listened to the long-pending public grievances regarding road connectivity, drinking water, healthcare, and livelihood facilities, and instructed officials to take immediate time-bound action.",
    summaryTamil: "தேனி மாவட்டம், வருசநாடு மற்றும் மேகமலை சுற்றுவட்டார மலைக்கிராமங்களில் நீண்டகாலமாக நிலவி வரும் பிரச்சினைகளுக்குத் தீர்வு காணும் வகையில், மாண்புமிகு முதலமைச்சர் அவர்களின் அறிவுறுத்தலின்படி, மாண்புமிகு அமைச்சர் திரு. சி.டி.ஆர். நிர்மல்குமார் அவர்கள் நேரில் கள ஆய்வு மேற்கொண்டு பொதுமக்களின் கோரிக்கைகளைக் கேட்டறிந்தார்.",
    image: "/varusanadu-megamalai-1.jpg",
    photos: [
      "/varusanadu-megamalai-1.jpg",
      "/varusanadu-megamalai-2.jpg",
      "/varusanadu-megamalai-3.jpg",
      "/varusanadu-megamalai-4.jpg",
      "/varusanadu-megamalai-5.jpg",
      "/varusanadu-megamalai-6.jpg"
    ],
    videoUrl: "/varusanadu-megamalai-inspection.mp4",
    instagramUrl: "https://www.instagram.com/reel/Dfzdz83zdcN/?lqvp=Mml5cG0wNWg2dXJ6",
    alt: "CTR Nirmal Kumar conducting field inspection in Varusanadu and Megamalai hill villages",
    altTamil: "தேனி வருசநாடு மற்றும் மேகமலை மலைக்கிராமங்களில் கள ஆய்வு மேற்கொள்ளும் அமைச்சர் CTR. நிர்மல் குமார்",
    caption: "VARUSANADU & MEGAMALAI · THENI",
    captionTamil: "வருசநாடு & மேகமலை கள ஆய்வு · தேனி"
  },
  {
    id: "thoothukudi-thermal-power-station",
    date: "17 NOV 2026",
    dateTamil: "17 நவம்பர் 2026",
    category: "ENERGY & POWER · THOOTHUKUDI",
    categoryTamil: "எரிசக்தி & மின்வாரியம் · தூத்துக்குடி",
    title: "Thoothukudi Thermal Power Station: Minister CTR Nirmal Kumar Inspects Unit 1 & 2 Restoration (210 MW Each), Launches Unit 1 Trial Run & Plants Sapling",
    tamil: "தூத்துக்குடி அனல் மின் நிலையம்: அலகு-1 & 2 மறுசீரமைப்புப் பணிகள் ஆய்வு, அலகு-1 சோதனை ஓட்டம் தொடக்கம் & மரக்கன்று நடும் விழா — CTR. நிர்மல் குமார்",
    summary: "On 17.11.2026, Hon’ble Minister for Energy & Law Thiru. CTR Nirmal Kumar inspected the ongoing restoration works at Units 1 and 2 (210 MW capacity each) damaged in an unexpected fire accident at the Thoothukudi Thermal Power Station, inaugurated the Unit 1 trial run, and planted a sapling in the plant premises. Additional Chief Secretary / TANGEDCO Chairman Thiru. Rajesh Lakhoni, IAS, TNPGCL Managing Director (FAC) Thiru. P. N. Sridhar, IAS, Srivaikuntam MLA Thiru. K. Saravanan, TNPGCL Director (Technical) Thiru. John Dalton, and Chief Engineer Thiru. Prabhakar were present.",
    summaryTamil: "17.11.2026 அன்று தூத்துக்குடி அனல் மின் நிலையத்தில் எதிர்பாராத விதமாக ஏற்பட்ட தீ விபத்தினால் கடுமையாகப் பாதிக்கப்பட்ட தலா 210 மெகாவாட் மின் உற்பத்தித் திறன் கொண்ட அலகு - 1 மற்றும் அலகு - 2 ஆகியவற்றில் மேற்கொள்ளப்பட்டு வரும் மறுசீரமைப்புப் பணிகளை மாண்புமிகு எரிசக்தி மற்றும் சட்டத்துறை அமைச்சர் திரு. CTR நிர்மல் குமார் அவர்கள் நேரில் பார்வையிட்டு, அலகு - 1-ன் சோதனை ஓட்டத்தைத் தொடங்கி வைத்து, அனல் மின் நிலைய வளாகத்தில் மரக்கன்றையும் நட்டார். இந்நிகழ்வில் கூடுதல் தலைமைச் செயலாளர் / மின்வாரியத் தலைவர் திரு. ராஜேஷ் லக்கானி, இ.ஆ.ப., மின் உற்பத்திக் கழக மேலாண்மை இயக்குநர் (முழுக் கூடுதல் பொறுப்பு) திரு. பி. என். ஸ்ரீதர், இ.ஆ.ப., ஸ்ரீவைகுண்டம் சட்டமன்ற உறுப்பினர் திரு. கு. சரவணன், தமிழ்நாடு மின் உற்பத்திக் கழக இயக்குநர் (தொழில்நுட்பம்) திரு. ஜான் டால்டன் மற்றும் அனல் மின் நிலையத் தலைமைப் பொறியாளர் திரு. பிரபாகர் ஆகியோர் உடனிருந்தனர்.",
    image: "/thoothukudi-thermal-1.jpg",
    photos: [
      "/thoothukudi-thermal-1.jpg",
      "/thoothukudi-thermal-2.jpg",
      "/thoothukudi-thermal-3.jpg",
      "/thoothukudi-thermal-4.jpg"
    ],
    videoUrl: "/thoothukudi-thermal-plant.mp4",
    alt: "Minister CTR Nirmal Kumar inspecting Units 1 and 2 restoration at Thoothukudi Thermal Power Station with senior officials",
    altTamil: "தூத்துக்குடி அனல் மின் நிலையத்தில் அலகு-1 & 2 மறுசீரமைப்புப் பணிகளை ஆய்வு செய்யும் அமைச்சர் CTR நிர்மல் குமார்",
    caption: "THERMAL POWER STATION · THOOTHUKUDI",
    captionTamil: "அனல் மின் நிலையம் · தூத்துக்குடி"
  },
  {
    date: "31 OCT 2026",
    dateTamil: "31 அக்டோபர் 2026",
    category: "INFRASTRUCTURE & TRAINING · MADURAI",
    categoryTamil: "உள்கட்டமைப்பு & பயிற்சி நிறுவனம் · மதுரை",
    title: "Inauguration of Renovated Commercial Taxes Staff Training Institute at ₹3.10 Crore in Madurai",
    tamil: "மதுரை வடக்கு: ரூ.3.10 கோடி மதிப்பீட்டில் புதுப்பிக்கப்பட்ட வணிகவரித் துறை பணியாளர் பயிற்சி நிறுவனக் கட்டடத்தைத் திறந்து வைத்தார் CTR. நிர்மல் குமார்",
    summary: "Inaugurated the newly renovated and expanded Commercial Taxes Staff Training Institute building (built at ₹3.10 crore with an additional first floor) at the Commercial Taxes Joint Commissioner Office campus in Madurai North Taluk, joined by MLAs S.R. Thangapandian and A. Kallanai, District Collector Nishanth Krishna IAS, Corporation Commissioner Gaurav Kumar IAS, and key officials.",
    summaryTamil: "மதுரை மாவட்டம், மதுரை வடக்கு வட்டம், வணிகவரித் துறை இணை ஆணையர் அலுவலக வளாகத்தில் ரூ.3.10 கோடி மதிப்பீட்டில் புதுப்பிக்கப்பட்டு, கூடுதலாக முதல் தளம் கட்டப்பட்டுள்ள வணிகவரித் துறை பணியாளர் பயிற்சி நிறுவனக் கட்டடத்தைக் குத்துவிளக்கு ஏற்றித் திறந்து வைத்துப் பார்வையிட்டார். இந்நிகழ்வில் மதுரை மேற்கு சட்டமன்ற உறுப்பினர் திரு. எஸ்.ஆர். தங்கபாண்டியன், மதுரை வடக்கு சட்டமன்ற உறுப்பினர் திரு. அ. கல்லாணை, மாநகராட்சி துணை மேயர் திரு. தி. நாகராஜன், மதுரை மாவட்ட ஆட்சித் தலைவர் திரு. நிஷாந்த் கிருஷ்ணா, இ.ஆ.ப., மாநகராட்சி ஆணையாளர் திரு. கௌரவ் குமார், இ.ஆ.ப., மாவட்ட வருவாய் அலுவலர் திரு. க. அன்பழகன் உள்ளிட்டோர் உடனிருந்தனர்.",
    image: "/commercial-taxes-training-institute.png",
    alt: "CTR Nirmal Kumar inaugurating Commercial Taxes Staff Training Institute in Madurai with MLAs and District Collector",
    altTamil: "மதுரையில் வணிகவரித் துறை பணியாளர் பயிற்சி நிறுவனக் கட்டடத்தை நாடா வெட்டித் திறந்து வைக்கும் CTR. நிர்மல் குமார்",
    caption: "COMMERCIAL TAXES INSTITUTE · MADURAI",
    captionTamil: "வணிகவரித் துறை பயிற்சி நிறுவனம் · மதுரை"
  },
  {
    date: "24 OCT 2026",
    dateTamil: "24 அக்டோபர் 2026",
    category: "INFRASTRUCTURE & TRANSIT · MADURAI",
    categoryTamil: "உள்கட்டமைப்பு & போக்குவரத்து · மதுரை",
    title: "Inauguration of New Bus Terminus Built at ₹8.50 Crore in Chekkanurani, Madurai",
    tamil: "மதுரை செக்கானூரணியில் ₹8.50 கோடி மதிப்பீட்டில் கட்டப்பட்ட புதிய பேருந்து நிலையத்தைத் திறந்து வைத்தார் CTR. நிர்மல் குமார்",
    summary: "Minister CTR Nirmal Kumar inaugurated the newly constructed modern transit bus terminus at Chekkanurani in Madurai district, built at a cost of ₹8.50 crore under the Integrated Assigned Revenue Scheme (SCPAR).",
    summaryTamil: "மதுரை மாவட்டம் திருமங்கலம் ஊராட்சி ஒன்றியம், ஆ.கொக்குளம் ஊராட்சி செக்கானூரணியில் ஒப்படைக்கப்பட்ட வருவாய் திட்டத்தின் (SCPAR) கீழ் ₹8.50 கோடி மதிப்பீட்டில் புதிதாகக் கட்டப்பட்டுள்ள நவீன பேருந்து நிலையத்தை மாண்புமிகு அமைச்சர் CTR. நிர்மல் குமார் திறந்து வைத்தார்.",
    image: "/chekkanurani-bus-terminus.jpg",
    videoUrl: "/chekkanurani-bus-terminus.mp4",
    alt: "CTR Nirmal Kumar inaugurating Chekkanurani bus terminus dedication stone plaque in Madurai",
    altTamil: "மதுரை செக்கானூரணி புதிய பேருந்து நிலைய கல்வெட்டை திறந்து வைக்கும் CTR. நிர்மல் குமார்",
    caption: "BUS TERMINUS · CHEKKANURANI",
    captionTamil: "புதிய பேருந்து நிலையம் · செக்கானூரணி"
  },
  {
    date: "18 OCT 2026",
    dateTamil: "18 அக்டோபர் 2026",
    category: "WELFARE & INFRASTRUCTURE · THENI",
    categoryTamil: "மக்கள் நலம் & உள்கட்டமைப்பு · தேனி",
    title: "Theni: 3 School Buildings Opened, Welfare Aid to 1,960 Beneficiaries & 6 Buses Launched",
    tamil: "தேனியில் 3 பள்ளிக் கட்டடங்கள் திறப்பு, 1,960 பயனாளிகளுக்கு நலத்திட்ட உதவிகள் மற்றும் 6 புதிய பேருந்துகள் தொடக்கம்",
    summary: "Inaugurated 3 school buildings worth ₹2.82 crore, distributed ₹26.45 crore welfare assistance to 1,960 beneficiaries, and flagged off 6 new buses under the Vettri Payanam scheme at Theni Collectorate.",
    summaryTamil: "தேனி மாவட்ட ஆட்சியர் அலுவலகப் புதிய கூட்டரங்கில் பள்ளிக்கல்வித்துறையின் சார்பில் ரூ.2.82 கோடி மதிப்பீட்டில் 3 பள்ளிக் கட்டடங்களைத் திறந்து வைத்து, 1,960 பயனாளிகளுக்கு ரூ.26.45 கோடி நலத்திட்ட உதவிகள் வழங்கி, வெற்றிப் பயணம் திட்டத்தின் கீழ் 6 புதிய பேருந்துகளை CTR. நிர்மல் குமார் கொடியசைத்துத் தொடங்கி வைத்தார்.",
    image: "/theni-welfare-event.jpg",
    alt: "CTR Nirmal Kumar presenting welfare assistance to beneficiaries at Theni Collectorate",
    altTamil: "தேனியில் பயனாளிகளுக்கு நலத்திட்ட உதவிகளை வழங்கும் CTR. நிர்மல் குமார்",
    caption: "WELFARE & BUSES · THENI",
    captionTamil: "நலத்திட்டம் & பேருந்துகள் · தேனி"
  },
  {
    date: "OCT 2026",
    dateTamil: "அக்டோபர் 2026",
    category: "EMPLOYMENT & YOUTH",
    categoryTamil: "வேலைவாய்ப்பு மற்றும் இளைஞர் நலன்",
    title: "Employment opportunities for the people of Madurai",
    tamil: "மதுரையில் மாபெரும் தனியார்துறை வேலைவாய்ப்பு முகாம்: தேர்வானவர்களுக்கு பணி நியமன ஆணைகள் வழங்கல்",
    summary: "Appointment orders were issued to candidates selected at a major private-sector job fair held at a Madurai college.",
    summaryTamil: "மதுரை கல்லூரியில் நடைபெற்ற மாபெரும் தனியார்துறை வேலைவாய்ப்பு முகாமில் தேர்வு செய்யப்பட்டவர்களுக்கு பணி நியமன ஆணைகள் வழங்கப்பட்டன.",
    image: `${media}10/ctr-nirmal-kumar-madurai-job-fair-768x512.jpg`,
    alt: "CTR Nirmal Kumar presenting appointment orders at Madurai job fair",
    altTamil: "மதுரை வேலைவாய்ப்பு முகாமில் பணி நியமன ஆணைகளை வழங்கும் CTR. நிர்மல் குமார்",
    caption: "JOB FAIR · MADURAI",
    captionTamil: "வேலைவாய்ப்பு முகாம் · மதுரை"
  },
  {
    date: "OCT 2026",
    dateTamil: "அக்டோபர் 2026",
    category: "ENTERPRISE & HONOUR",
    categoryTamil: "தொழில்முனைவு மற்றும் பாராட்டு",
    title: "Celebrating the spirit of enterprise at CEDOI Awards",
    tamil: "CEDOI விருதுகள் 2026 தொழில்முனைவோர் பாராட்டு விழாவில் பங்கேற்பு",
    summary: "Participation in the CEDOI Awards 2026 entrepreneur recognition event at Velammal IDA Scudder Auditorium, Madurai.",
    summaryTamil: "மதுரை வேலம்மாள் IDA ஸ்கடர் அரங்கில் நடைபெற்ற CEDOI விருதுகள் 2026 தொழில்முனைவோர் பாராட்டு நிகழ்ச்சியில் பங்கேற்பு.",
    image: `${media}10/ctr-nirmal-kumar-cedoi-awards-2026-768x624.jpg`,
    alt: "CTR Nirmal Kumar at CEDOI Awards 2026 in Madurai",
    altTamil: "மதுரையில் நடைபெற்ற CEDOI விருதுகள் 2026 விழாவில் CTR. நிர்மல் குமார்",
    caption: "CEDOI AWARDS · MADURAI",
    captionTamil: "CEDOI விருதுகள் · மதுரை"
  },
  {
    date: "OCT 2026",
    dateTamil: "அக்டோபர் 2026",
    category: "LEADERSHIP & SERVICE",
    categoryTamil: "தலைமை மற்றும் சேவை",
    title: "A meeting of commitment, service and a shared future",
    tamil: "வெற்றி நாயகன், முதலமைச்சர் விஜய் அண்ணனை சந்தித்து வாழ்த்து தெரிவித்த போது",
    summary: "A moment of meeting and congratulating Tamil Nadu Chief Minister Vijay.",
    summaryTamil: "தமிழக முதலமைச்சர் விஜய் அண்ணனைச் சந்தித்து வாழ்த்து தெரிவித்த தருணம்.",
    image: `${media}10/ctr-nirmal-kumar-cm-vijay-meeting-768x515.jpg`,
    alt: "CTR Nirmal Kumar meeting Chief Minister Vijay",
    altTamil: "முதலமைச்சர் விஜய்யை சந்தித்த CTR. நிர்மல் குமார்",
    caption: "WITH CM VIJAY · CHENNAI",
    captionTamil: "முதலமைச்சருடன் · சென்னை"
  },
  {
    date: "OCT 2026",
    dateTamil: "அக்டோபர் 2026",
    category: "ENERGY & ENVIRONMENT",
    categoryTamil: "எரிசக்தி மற்றும் சுற்றுச்சூழல்",
    title: "Windergy India 2026: Addressing the international wind energy conference",
    tamil: "Windergy India 2026 சர்வதேச காற்றாலை மின் கண்காட்சி மற்றும் மாநாட்டில் சிறப்புரை",
    summary: "Delivered an address on behalf of Tamil Nadu’s Energy Department at the international wind energy exhibition and conference in Chennai.",
    summaryTamil: "சென்னை நந்தம்பாக்கத்தில் நடைபெற்ற Windergy India 2026 சர்வதேச காற்றாலை மின் கண்காட்சி மற்றும் மாநாட்டில் தமிழ்நாடு எரிசக்தித் துறை சார்பாகச் சிறப்புரையாற்றினார்.",
    image: `${media}10/ctr-nirmal-kumar-windergy-india-2026-1024x683.jpg`,
    alt: "CTR Nirmal Kumar addressing Windergy India 2026 conference",
    altTamil: "Windergy India 2026 மாநாட்டில் உரையாற்றும் CTR. நிர்மல் குமார்",
    caption: "WINDERGY INDIA · CHENNAI",
    captionTamil: "விண்டர்ஜி இந்தியா · சென்னை"
  },
  {
    date: "03 OCT 2026",
    dateTamil: "03 அக்டோபர் 2026",
    category: "LAWYERS CONFERENCE · ERODE",
    categoryTamil: "வழக்கறிஞர்கள் மாநாடு · ஈரோடு",
    title: "CTR Nirmal Kumar attends lawyers’ conference and general council meeting in Erode",
    tamil: "ஈரோட்டில் வழக்கறிஞர்கள் எழுச்சி மாநாடு மற்றும் பொதுக்குழுக் கூட்டத்தில் CTR. நிர்மல் குமார் பங்கேற்பு",
    summary: "On 3 October 2026, CTR Nirmal Kumar attended the Lawyers’ Uprising Conference and General Council Meeting organised by the Federation of Bar Associations of Tamil Nadu and Puducherry in Erode.",
    summaryTamil: "03.10.2026 அன்று ஈரோடு மாவட்டத்தில் தமிழ்நாடு மற்றும் புதுச்சேரி வழக்கறிஞர்கள் சங்கங்களின் கூட்டமைப்பு சார்பில் நடைபெற்ற வழக்கறிஞர்கள் எழுச்சி மாநாடு மற்றும் பொதுக்குழுக் கூட்டத்தில் CTR. நிர்மல் குமார் கலந்து கொண்டார்.",
    image: "/erode-lawyers-conference.png",
    alt: "CTR Nirmal Kumar at the lawyers’ conference in Erode",
    altTamil: "ஈரோட்டில் நடைபெற்ற வழக்கறிஞர்கள் எழுச்சி மாநாட்டில் CTR. நிர்மல் குமார்",
    caption: "LAWYERS’ CONFERENCE · ERODE",
    captionTamil: "வழக்கறிஞர்கள் மாநாடு · ஈரோடு"
  },
  {
    date: "26 SEP 2026",
    dateTamil: "26 செப்டம்பர் 2026",
    category: "LAW & EDUCATION",
    categoryTamil: "சட்டம் மற்றும் கல்வி",
    title: "CTR Nirmal Kumar awards degrees at Government Law College Madurai",
    tamil: "மதுரை அரசு சட்டக் கல்லூரி 2ஆம் ஆண்டு பட்டமளிப்பு விழாவில் மாணவர்களுக்கு பட்டம் வழங்கிய CTR. நிர்மல் குமார்",
    summary: "At the second graduation ceremony of Government Law College, Madurai, held at Tamukkam Ground Convention Hall, CTR Nirmal Kumar presented degrees to graduates. Justices A.D. Jagadish Chandra, C. Saravanan and B. Murugesan also attended.",
    summaryTamil: "26.09.2026 அன்று மதுரை தமுக்கம் மைதானம் Convention Hall-ல் நடைபெற்ற அரசு சட்டக் கல்லூரியின் 2ஆம் ஆண்டு பட்டமளிப்பு விழாவில் கலந்து கொண்டு, பட்டம் பெற்ற மாணவ, மாணவியர்களுக்கு CTR. நிர்மல் குமார் பட்டங்களை வழங்கி வாழ்த்தினார். மாண்புமிகு நீதியரசர்கள் A.D. ஜெகதீஷ் சந்திரா, C. சரவணன், B. முருகேசன் உள்ளிட்ட சட்டத்துறை விருந்தினர்களும் பங்கேற்றனர்.",
    image: "/law-college-graduation.png",
    alt: "Graduates and guests at the Government Law College Madurai graduation ceremony",
    altTamil: "மதுரை அரசு சட்டக் கல்லூரி பட்டமளிப்பு விழாவில் பங்கேற்ற மாணவர்கள் மற்றும் விருந்தினர்கள்",
    caption: "GRADUATION CEREMONY · MADURAI",
    captionTamil: "பட்டமளிப்பு விழா · மதுரை"
  },
  {
    date: "SEP 2026",
    dateTamil: "செப்டம்பர் 2026",
    category: "MADURAI · TEMPLE VISIT",
    categoryTamil: "மதுரை · திருக்கோயில் சந்திப்பு",
    title: "At Madurai Meenakshi Amman Temple with Chief Minister Vijay",
    tamil: "மதுரை மீனாட்சி அம்மன் கோயிலில் முதலமைச்சர் விஜய் அண்ணனுடன் CTR. நிர்மல் குமார்",
    summary: "CTR Nirmal Kumar visited Arulmigu Meenakshi Sundaraswarar Temple in Madurai with Chief Minister Joseph Vijay.",
    summaryTamil: "மதுரை அருள்மிகு மீனாட்சி சுந்தரேசுவரர் திருக்கோயிலில் மாண்புமிகு முதலமைச்சர் ஜோசப் விஜய் அண்ணனுடன் CTR. நிர்மல் குமார் சந்தித்த தருணம்.",
    image: "/meenakshi-temple-meeting.png",
    portrait: true,
    alt: "CTR Nirmal Kumar with Chief Minister Joseph Vijay at Meenakshi Amman Temple, Madurai",
    altTamil: "மதுரை மீனாட்சி அம்மன் கோயிலில் முதலமைச்சர் ஜோசப் விஜய்யுடன் CTR. நிர்மல் குமார்",
    caption: "WITH THE CHIEF MINISTER · MADURAI",
    captionTamil: "முதலமைச்சருடன் · மதுரை"
  },
  {
    date: "03 JUL 2026",
    dateTamil: "03 ஜூலை 2026",
    category: "COMMUNITY & JUSTICE · MADURAI",
    categoryTamil: "மக்கள் நீதி & சமூக நலம் · மதுரை",
    title: "Madurai: 21-Year Temple Pathway Encroachment Cleared — Minister CTR Nirmal Kumar Fulfills Promise",
    tamil: "மதுரை: 21 ஆண்டு கோயில் பாதை ஆக்கிரமிப்பு அகற்றம்.. அமைச்சர் நிர்மல் குமார் வாக்குறுதி நிறைவேற்றம் !",
    summary: "Minister CTR Nirmal Kumar resolved a 21-year-old dispute by recovering and opening the temple pathway after clearing long-pending encroachments. Village residents accorded an emotional reception and honored the Minister for delivering on his commitment.",
    summaryTamil: "21 வருட பிரச்னைக்கு தீர்வு கண்ட அமைச்சர் சிடிஆர் நிர்மல் குமார் — பிரச்னைக்குரிய பாதையை மீட்டு கொடுத்த மாண்புமிகு அமைச்சருக்கு கிராம மக்கள் உணர்ச்சி பொங்க உற்சாக வரவேற்பு அளித்து மரியாதை செலுத்தினர்.",
    image: "/madurai-temple-pathway-clean.jpg",
    videoUrl: "/madurai-temple-pathway.mp4",
    alt: "CTR Nirmal Kumar with villagers celebrating the 21-year temple pathway resolution in Madurai",
    altTamil: "மதுரையில் 21 ஆண்டு கோயில் பாதை பிரச்னைக்கு தீர்வு கண்டு மக்களுடன் இருக்கும் அமைச்சர் CTR. நிர்மல் குமார்",
    caption: "TEMPLE PATHWAY RESTORATION · MADURAI",
    captionTamil: "கோயில் பாதை மீட்பு · மதுரை"
  }
];

const stories = sortByNewestDate(rawStories);

const rawOfficialVideos = [
  {
    id: "vid-madurai-bni-mmd-2026",
    title: "Madurai: Minister CTR Nirmal Kumar Interacts with Entrepreneurs at MMD 2026 – BNI Business Conclave",
    tamil: "மதுரை: MMD 2026 – BNI வணிகக் கூட்டத்தில் தொழில்முனைவோர்களுடன் அமைச்சர் CTR. நிர்மல் குமார் கலந்துரையாடல்",
    category: "BUSINESS & ENTERPRISE · MADURAI",
    categoryTamil: "தொழில் & வணிகம் · மதுரை",
    date: "05 DEC 2026",
    dateTamil: "05 டிசம்பர் 2026",
    duration: "03:34",
    orientation: "portrait",
    thumbnail: "/madurai-bni-mmd-2.jpg",
    videoUrl: "/madurai-bni-mmd-2026.mp4",
    description: "On 05.12.2026, Hon’ble Minister for Energy & Law Thiru. CTR Nirmal Kumar attended the MMD 2026 – BNI Business Meet held at The Residency Signature Hotel (5 L), Madurai, and interacted with entrepreneurs and business leaders alongside Madurai West MLA Thiru. S.R. Thangapandi and Madurai South MLA Thiru. M.M. Gobisan.",
    descriptionTamil: "05.12.2026 அன்று மதுரை மாவட்டம் 5 L, The Residency Signature ஹோட்டலில் நடைபெற்ற MMD 2026 – BNI வணிகக் கூட்டத்தில் கலந்துகொண்டு, தொழில்முனைவோர்கள் மற்றும் வணிகத் துறையினருடன் மாண்புமிகு எரிசக்தி மற்றும் சட்டத்துறை அமைச்சர் திரு. CTR நிர்மல் குமார் அவர்கள் கலந்துரையாடிய தருணம். இந்நிகழ்வில் மதுரை மேற்கு சட்டமன்ற உறுப்பினர் திரு. எஸ்.ஆர். தங்கப்பாண்டி மற்றும் மதுரை தெற்கு சட்டமன்ற உறுப்பினர் திரு. எம்.எம். கோபிசன் ஆகியோர் உடனிருந்தனர்."
  },
  {
    id: "vid-tcoa-silver-jubilee",
    title: "Chennai: TCOA 25th Silver Jubilee Conference — Minister CTR Nirmal Kumar’s Address & Greetings",
    tamil: "சென்னை: தமிழக கேபிள் டிவி ஆபரேட்டர்கள் பொதுநலச் சங்க (TCOA) 25-ஆம் ஆண்டு வெள்ளி விழா மாநாடு",
    category: "CONFERENCE · CHENNAI",
    categoryTamil: "வெள்ளி விழா மாநாடு · சென்னை",
    date: "02 DEC 2026",
    dateTamil: "02 டிசம்பர் 2026",
    duration: "02:11",
    orientation: "portrait",
    thumbnail: "/tcoa-silver-jubilee-2.jpg",
    videoUrl: "/tcoa-silver-jubilee.mp4",
    description: "Highlights from the 25th Silver Jubilee Conference of the Tamil Nadu Cable TV Operators Welfare Association (TCOA) at Nehru Indoor Stadium, Chennai, greeting Founder Thiru. Sakilan, State President Thiru. Suba Vellaichamy, General Secretary Thiru. Radhakrishnan, Treasurer Thiru. Vishnuvardhan, and operators across Tamil Nadu.",
    descriptionTamil: "சென்னை நேரு உள்விளையாட்டு அரங்கில் நடைபெற்ற தமிழக கேபிள் டிவி ஆபரேட்டர்கள் பொதுநலச் சங்கத்தின் (TCOA) 25-ஆம் ஆண்டு வெள்ளி விழா மாநாட்டில் கலந்துகொண்டு, நிறுவனர் திரு. சகிலன், மாநிலத் தலைவர் திரு. சுபா வெள்ளைச்சாமி, பொதுச்செயலாளர் திரு. ராதாகிருஷ்ணன், பொருளாளர் திரு. விஷ்ணுவர்தன் மற்றும் தமிழகம் முழுவதும் இருந்து வந்த கேபிள் டிவி ஆபரேட்டர்களுக்குப் பாராட்டுகளையும் வாழ்த்துகளையும் தெரிவித்த நிகழ்வு."
  },
  {
    id: "vid-law-interns-valedictory",
    title: "Chennai Secretariat: Certificates Presented to 28 Law Interns (2025–2026) at Valedictory Ceremony",
    tamil: "சென்னை தலைமைச் செயலகம்: 28 சட்டத் தன்னார்வப் பயிற்சியாளர்களுக்கு (Law Interns) சான்றிதழ்கள் வழங்கும் நிறைவு விழா",
    category: "LAW & GOVERNANCE · CHENNAI",
    categoryTamil: "சட்டத் துறை & தலைமைச் செயலகம் · சென்னை",
    date: "30 NOV 2026",
    dateTamil: "30 நவம்பர் 2026",
    duration: "01:02",
    orientation: "portrait",
    thumbnail: "",
    videoUrl: "/law-interns-valedictory.mp4",
    description: "At the valedictory ceremony for the 2025–2026 Law Interns held at the Chennai Secretariat (30.11.2026), Minister CTR Nirmal Kumar presented certificates and extended warm wishes to 28 law interns in the presence of Madurai West MLA Thiru. S.R. Thangapandi, Law Secretary Tmt. P. Sumathi, and senior Law Department officials.",
    descriptionTamil: "30.11.2026 அன்று சென்னை தலைமைச் செயலகத்தில் நடைபெற்ற 2025-2026 ஆம் ஆண்டிற்கான சட்டத் தன்னார்வப் பயிற்சியாளர்களின் (Law Interns) பயிற்சி நிறைவு விழாவில் கலந்துகொண்டு, 28 தன்னார்வப் பயிற்சியாளர்களுக்குச் சான்றிதழ்களை வழங்கி வாழ்த்திய தருணம். இந்நிகழ்வில் மதுரை மேற்கு சட்டமன்ற உறுப்பினர் திரு. எஸ்.ஆர். தங்கப்பாண்டி, சட்டத் துறைச் செயலாளர் திருமதி. ப. சுமதி மற்றும் சட்டத் துறை உயர் அலுவலர்கள் உடனிருந்தனர்."
  },
  {
    id: "vid-megamalai",
    title: "Theni: Field Inspection & Resolving Long-Pending Issues in Varusanadu & Megamalai Hill Villages",
    tamil: "தேனி: வருசநாடு & மேகமலை மலைக்கிராமங்களில் நேரில் கள ஆய்வு — அமைச்சர் CTR. நிர்மல் குமார்",
    category: "FIELD INSPECTION · THENI",
    categoryTamil: "நேரடி கள ஆய்வு · தேனி",
    date: "20 NOV 2026",
    dateTamil: "20 நவம்பர் 2026",
    duration: "01:28",
    orientation: "landscape",
    thumbnail: "/varusanadu-megamalai-1.jpg",
    videoUrl: "/varusanadu-megamalai-inspection.mp4",
    youtubeUrl: "https://www.instagram.com/reel/Dfzdz83zdcN/?lqvp=Mml5cG0wNWg2dXJ6",
    instagramUrl: "https://www.instagram.com/reel/Dfzdz83zdcN/?lqvp=Mml5cG0wNWg2dXJ6",
    description: "On the instructions of the Hon’ble Chief Minister, Minister CTR Nirmal Kumar conducted an on-ground field inspection in the remote hill villages of Varusanadu and Megamalai in Theni district, directly hearing long-standing grievances of the public and initiating rapid redressal measures.",
    descriptionTamil: "தேனி மாவட்டம், வருசநாடு மற்றும் மேகமலை சுற்றுவட்டார மலைக்கிராமங்களில் நீண்டகாலமாக நிலவி வரும் பிரச்சினைகளுக்குத் தீர்வு காணும் வகையில், மாண்புமிகு முதலமைச்சர் அவர்களின் அறிவுறுத்தலின்படி, மாண்புமிகு அமைச்சர் திரு. சி.டி.ஆர். நிர்மல்குமார் அவர்கள் நேரில் கள ஆய்வு மேற்கொண்டு பொதுமக்களின் கோரிக்கைகளைக் கேட்டறிந்தார்."
  },
  {
    id: "vid-thoothukudi-thermal",
    title: "Thoothukudi Thermal Power Station: Unit 1 & 2 Restoration Inspection & Unit 1 Trial Run Launch",
    tamil: "தூத்துக்குடி அனல் மின் நிலையம்: அலகு-1 & 2 மறுசீரமைப்பு ஆய்வு & சோதனை ஓட்டம் தொடக்கம்",
    category: "ENERGY & POWER · THOOTHUKUDI",
    categoryTamil: "எரிசக்தி & மின்வாரியம் · தூத்துக்குடி",
    date: "17 NOV 2026",
    dateTamil: "17 நவம்பர் 2026",
    duration: "01:08",
    orientation: "portrait",
    thumbnail: "/thoothukudi-thermal-1.jpg",
    videoUrl: "/thoothukudi-thermal-plant.mp4",
    description: "Inspection of restoration works at fire-affected 210 MW Units 1 & 2 at Thoothukudi Thermal Power Station, launching Unit 1 trial run and planting a sapling alongside TANGEDCO Chairman Rajesh Lakhoni IAS, TNPGCL MD P.N. Sridhar IAS, MLA K. Saravanan, Director (Technical) John Dalton, and Chief Engineer Prabhakar.",
    descriptionTamil: "தூத்துக்குடி அனல் மின் நிலையத்தில் தீ விபத்தால் பாதிக்கப்பட்ட தலா 210 மெகாவாட் திறன் கொண்ட அலகு-1 மற்றும் 2 மறுசீரமைப்புப் பணிகளை ஆய்வு செய்து, அலகு-1 சோதனை ஓட்டத்தைத் தொடங்கி வைத்து, வளாகத்தில் மரக்கன்று நட்ட நிகழ்வு."
  },
  {
    id: "vid-2",
    title: "Inauguration Ceremony: Chekkanurani Modern Transit Bus Terminus (₹8.50 Crore)",
    tamil: "செக்கானூரணி ₹8.50 கோடி நவீன பேருந்து நிலைய தொடக்க விழா உரை",
    category: "INFRASTRUCTURE & TRANSIT",
    categoryTamil: "உள்கட்டமைப்பு & போக்குவரத்து",
    date: "24 OCT 2026",
    dateTamil: "24 அக்டோபர் 2026",
    duration: "00:31",
    orientation: "portrait",
    thumbnail: "/chekkanurani-bus-terminus.jpg",
    videoUrl: "/chekkanurani-bus-terminus.mp4",
    description: "Inauguration speech dedicating the ₹8.50 crore modern transit bus terminus at Chekkanurani to public service, inspecting commuter passenger facilities and safety infrastructure.",
    descriptionTamil: "செக்கானூரணியில் ₹8.50 கோடி மதிப்பீட்டில் கட்டப்பட்ட அதிநவீன புதிய பேருந்து நிலையத்தை மக்கள் பயன்பாட்டிற்கு அர்ப்பணித்து ஆற்றிய சிறப்புரை மற்றும் வசதிகள் ஆய்வு."
  },
  {
    id: "vid-1",
    title: "Press Conference: Resolving 21-Year Madurai Temple Pathway Dispute & Constituency Action Plan",
    tamil: "செய்தியாளர் சந்திப்பு: மதுரை 21 ஆண்டு கோயில் பாதை தீர்வு & வளர்ச்சித் திட்டங்கள்",
    category: "PRESS CONFERENCE · MADURAI",
    categoryTamil: "பத்திரிகையாளர் சந்திப்பு · மதுரை",
    date: "03 JUL 2026",
    dateTamil: "03 ஜூலை 2026",
    duration: "00:59",
    orientation: "portrait",
    thumbnail: "/madurai-temple-pathway-clean.jpg",
    videoUrl: "/madurai-temple-pathway.mp4",
    description: "Official press conference by CTR Nirmal Kumar explaining the resolution of the 21-year pending temple pathway encroachment in Madurai, hearing village grievances, and outlining ongoing constituency development work.",
    descriptionTamil: "மதுரையில் 21 ஆண்டு கால கோயில் பாதை ஆக்கிரமிப்பை அகற்றி பொதுமக்களுக்கு மீட்டு வழங்கிய தருணம் மற்றும் திருப்பரங்குன்றம் தொகுதி வளர்ச்சிப் பணிகள் குறித்து அமைச்சர் CTR. நிர்மல் குமார் அவர்களின் விளக்கம்."
  }
];

const officialVideos = sortByNewestDate(rawOfficialVideos);

const getPhotoUrl = (img) => (img.startsWith("/") || img.startsWith("http") ? img : `${media}07/${img}`);
const gallery = [
  "/madurai-bni-mmd-1.jpg",
  "/madurai-bni-mmd-2.jpg",
  "/madurai-bni-mmd-3.jpg",
  "/tcoa-silver-jubilee-1.jpg",
  "/tcoa-silver-jubilee-2.jpg",
  "/tcoa-silver-jubilee-3.jpg",
  "/law-interns-appointment-1.jpg",
  "/law-interns-appointment-2.jpg",
  "/law-interns-appointment-3.jpg",
  "/varusanadu-megamalai-1.jpg",
  "/varusanadu-megamalai-2.jpg",
  "/varusanadu-megamalai-3.jpg",
  "/varusanadu-megamalai-4.jpg",
  "/varusanadu-megamalai-5.jpg",
  "/varusanadu-megamalai-6.jpg",
  "/thoothukudi-thermal-1.jpg",
  "/thoothukudi-thermal-2.jpg",
  "/thoothukudi-thermal-3.jpg",
  "/thoothukudi-thermal-4.jpg",
  "/madurai-temple-pathway-clean.jpg",
  "/madurai-village-affection-baby.jpg",
  "/commercial-taxes-training-institute.png",
  "/chekkanurani-service-moment.png",
  "/theni-welfare-service-moment.jpg",
  "ctr-nirmal-kumar-tvk-1-1024x501.jpg",
  "ctr-nirmal-kumar-tvk-2-1024x683.jpg",
  "ctr-nirmal-kumar-tvk-3-1024x576.jpg",
  "ctr-nirmal-kumar-tvk-5-1024x683.jpg",
  "ctr-nirmal-kumar-tvk-6-1024x940.jpg",
  "ctr-nirmal-kumar-tvk-7-1024x682.jpg",
  "ctr-nirmal-kumar-tvk-8-scaled.jpg",
  "ctr-nirmal-kumar-tvk-9.jpg",
  "ctr-nirmal-kumar-tvk-4-1.jpg",
  "ctr-nirmal-kumar-tvk-10.jpg",
  "ctr-nirmal-kumar-tvk-11-scaled.jpg",
  "ctr-nirmal-kumar-tvk-12.jpg"
];

export default function PoliticalPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [language, setLanguage] = useState("EN");
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [portalIntent, setPortalIntent] = useState(null);
  const [portalStage, setPortalStage] = useState("petition");
  const [petitionerName, setPetitionerName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [issue, setIssue] = useState("");
  const [department, setDepartment] = useState("General Administration");
  const [otherDepartmentText, setOtherDepartmentText] = useState("");
  const [details, setDetails] = useState("");
  const [constituency, setConstituency] = useState("Thiruparankundram");
  const [petitionRef, setPetitionRef] = useState("");
  const [petitionResult, setPetitionResult] = useState(null);
  const [verificationToken, setVerificationToken] = useState(null);
  const [userPetitions, setUserPetitions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [cooldown, setCooldown] = useState(0);
  const [copied, setCopied] = useState(false);
  const [activePhoto, setActivePhoto] = useState(null);
  const [activeNews, setActiveNews] = useState(null);
  const [selectedNewsPhoto, setSelectedNewsPhoto] = useState(null);
  const [activeVideo, setActiveVideo] = useState(null);
  const [attachedFile, setAttachedFile] = useState(null);
  const [voiceNote, setVoiceNote] = useState(null);

  // WhatsApp Voice Note Recording State
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [recordingError, setRecordingError] = useState("");
  const [voiceIsPlaying, setVoiceIsPlaying] = useState(false);
  const [voiceSpeed, setVoiceSpeed] = useState(1);
  const [voiceCurrentTime, setVoiceCurrentTime] = useState(0);
  const [voiceTotalDuration, setVoiceTotalDuration] = useState(0);

  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const recordingTimerRef = useRef(null);
  const recordingSecondsRef = useRef(0);
  const mediaStreamRef = useRef(null);
  const voiceAudioRef = useRef(null);

  // MLA Constituency Office Admin State
  const [adminToken, setAdminToken] = useState(() => {
    try {
      return sessionStorage.getItem("ctr_admin_token") || "";
    } catch {
      return "";
    }
  });
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(() => {
    try {
      return !!sessionStorage.getItem("ctr_admin_token");
    } catch {
      return false;
    }
  });
  const [adminUsernameInput, setAdminUsernameInput] = useState("admin");
  const [adminPasswordInput, setAdminPasswordInput] = useState("");
  const [showAdminPassword, setShowAdminPassword] = useState(false);
  const [adminLoading, setAdminLoading] = useState(false);
  const [adminError, setAdminError] = useState("");
  const [adminSuccess, setAdminSuccess] = useState("");
  const [adminPetitions, setAdminPetitions] = useState([]);
  const [adminStats, setAdminStats] = useState({ total: 0, received: 0, underReview: 0, inProgress: 0, resolved: 0, rejected: 0 });
  const [adminSearch, setAdminSearch] = useState("");
  const [adminStatusFilter, setAdminStatusFilter] = useState("ALL");
  const [adminSelectedPetition, setAdminSelectedPetition] = useState(null);
  const [adminNewStatus, setAdminNewStatus] = useState("Received");
  const [adminNotesInput, setAdminNotesInput] = useState("");
  const [adminUpdatingStatus, setAdminUpdatingStatus] = useState(false);
  const [adminAttachmentLoading, setAdminAttachmentLoading] = useState(false);
  const [adminAttachmentData, setAdminAttachmentData] = useState(null);
  const [adminHistoryLoading, setAdminHistoryLoading] = useState(false);
  const [adminPetitionHistory, setAdminPetitionHistory] = useState([]);
  const tamil = language === "தமிழ்";
  const credentials = tamil ? "CTR. நிர்மல் குமார், B.E., LL.B., M.A." : "CTR. Nirmal Kumar, B.E., LL.B., M.A.";

  const copy = tamil ? {
    nav: ["முகப்பு", "அறிமுகம்", "ஆற்றல் மற்றும் சட்டம்", "செய்திகள்", "காணொளிகள்", "புகைப்படங்கள்", "எனது மனுக்கள்", "தொடர்பு"],
    brandSubtitle: "பொதுச் சேவை · தமிழ்நாடு", homeLabel: "CTR நிர்மல் குமார் முகப்பு", navigationLabel: "முதன்மை வழிசெலுத்தல்", languageLabel: "மொழியைத் தேர்ந்தெடுக்கவும்", login: "உள்நுழைவு", getInTouch: "தொடர்புகொள்ள",
    government: "தமிழ்நாடு அரசு", heroTop: "மக்களுக்காக.", heroBottom: "தமிழ்நாட்டிற்காக.", ministerRole: "மாண்புமிகு எரிசக்தி வளங்கள் மற்றும் சட்டத்துறை அமைச்சர்", constituencyRole: "திருப்பரங்குன்றம் சட்டமன்ற உறுப்பினர்", heroIntro: "மக்கள் நலன், பொறுப்பான நிர்வாகம் மற்றும் தமிழ்நாட்டின் முன்னேற்றத்திற்கான அர்ப்பணிப்பு.", submit: "மனு அளிக்க", track: "மனுவின் நிலை", meet: "நிர்மல் குமாரை அறிய", values: "சேவை · நேர்மை · முன்னேற்றம்", scroll: "மேலும் காண கீழே செல்லவும்", scrollAbout: "அறிமுகப் பகுதிக்குச் செல்லவும்",
    roleGovernment: "தமிழ்நாடு அரசு", minister: "எரிசக்தி வளங்கள் மற்றும் சட்டத்துறை அமைச்சர்", legislature: "சட்டமன்றம்", constituency: "திருப்பரங்குன்றம் உறுப்பினர்", party: "தமிழக வெற்றிக் கழகம்", jointSecretary: "இணைப் பொதுச் செயலாளர்",
    aboutIndex: "01 / அறிமுகம்", imageAlt: "சமூகத்தினரைச் சந்திக்கும் சி.டி.ஆர். நிர்மல் குமார்", peopleFirst: "மக்கள்\nமுதலில்", imageNote: "கேட்டு, சேவை செய்து, ஒன்றாக முன்னேறுவதற்கான அர்ப்பணிப்பு.", aboutEyebrow: "பொதுச் சேவையில் ஒரு பயணம்", aboutTop: "மக்களை மையமாகக் கொண்ட", aboutBottom: "தலைமை.", aboutLead: "பொறியியல், சட்டம் மற்றும் குற்றவியல் கல்வி பெற்ற சி.டி.ஆர். நிர்மல் குமார், எரிசக்தி வளங்கள் மற்றும் சட்டத்துறையில் கவனம் செலுத்தி தமிழ்நாட்டின் வளர்ச்சிக்காகப் பொதுச் சேவையில் ஈடுபட்டு வருகிறார்.", aboutBody: "அத்தியாவசிய உள்கட்டமைப்பை வலுப்படுத்துதல், நிலையான எரிசக்தி முயற்சிகளுக்கு ஆதரவு அளித்தல், திறமையான சட்டம் மற்றும் நீதித்துறைக்கு பங்களித்தல் ஆகியவற்றில் அவர் கவனம் செலுத்துகிறார். மக்களை மையமாகக் கொண்ட அணுகுமுறையுடன், பொதுமக்களின் தேவைகளையும் தமிழ்நாட்டின் நலன் மற்றும் முன்னேற்றத்தையும் முன்னிறுத்திச் செயல்படுகிறார்.", education: "கல்வி", computerScience: "கணினி அறிவியல்", lawDegree: "சட்டம்", criminology: "குற்றவியல் மற்றும் காவல் நிர்வாகம்",
    workEyebrow: "முன்னேற்றத்திற்கான பணி", workTop: "முன்னேற்றத்திற்கு ஆற்றல்.", workBottom: "நீதியை வலுப்படுத்துதல்.", workIntro: "நம்பகமான பொதுக் கட்டமைப்புகள் மற்றும் அனைவருக்கும் சேவை செய்யும் நிறுவனங்கள் வழியாக வலுவான, நிலையான, நீதியான தமிழ்நாட்டை உருவாக்குதல்.", energy: "எரிசக்தி வளங்கள்", energyText: "புதுப்பிக்கத்தக்க எரிசக்தி, நம்பகமான மின்சாரக் கட்டமைப்பு மற்றும் தமிழ்நாட்டிற்கான நிலையான ஆற்றல் வளர்ச்சிக்கு ஆதரவு.", energyCaption: "தூய்மையான, உறுதியான எதிர்காலம்", law: "சட்டம் மற்றும் நீதி", lawText: "சட்ட நிர்வாகம், நீதித்துறை உள்கட்டமைப்பு மற்றும் திறமையான நீதி அமைப்பை அணுகும் வாய்ப்பை வலுப்படுத்துதல்.", lawCaption: "நியாயம் · அணுகல் · பொறுப்புணர்வு", quote: "ஒவ்வொருவரும் உணரக்கூடிய தாக்கத்தை ஏற்படுத்தும்போதுதான் வளர்ச்சி அர்த்தமுள்ளதாகிறது.", quoteCaption: "மக்களை மையமாகக் கொண்ட நிர்வாக அணுகுமுறை",
    newsEyebrow: "தொகுதியிலிருந்து", newsTitle: "செய்திகள் மற்றும்", newsBottom: "புதுப்பிப்புகள்.", publicUpdate: "பொதுச் செய்தி",
    videosEyebrow: "அதிகாரப்பூர்வ காட்சிப் பதிவுகள்", videosTitle: "காணொளி", videosBottom: "பதிவுகள்.", videosBadge: "நேரடி வீடியோ ஆவணம்", watchVideo: "காணொளியைக் காண்க", watchOnYoutube: "YouTube-ல் காண", directHd: "நேரடி HD", closeVideo: "வீடியோவை மூடவும்",
    galleryEyebrow: "சமூகத்துடன்", galleryTitle: "சேவையின்", galleryBottom: "தருணங்கள்.",
    connectEyebrow: "தொடர்பில் இருங்கள்", connectTop: "பொதுச் சேவை", connectBottom: "ஒரு உரையாடலில் தொடங்குகிறது.", connectText: "தமிழ்நாட்டை வடிவமைக்கும் பணிகள், நிகழ்வுகள் மற்றும் முயற்சிகள் குறித்த புதுப்பிப்புகளைப் பெறுங்கள்.", socialNames: ["பேஸ்புக்", "எக்ஸ் / ட்விட்டர்", "இன்ஸ்டாகிராம்"], footerRole: "எரிசக்தி வளங்கள் மற்றும் சட்டத்துறை அமைச்சர் · தமிழ்நாடு அரசு", backToTop: "மேலே செல்லவும்",
    closePortal: "குடிமக்கள் சேவைப் பலகையை மூடவும்", portalKicker: "சி.டி.ஆர். நிர்மல் குமார் அலுவலகம்",
    verifyTitle: "அடையாளத்தை உறுதிப்படுத்தவும்", verifyText: "குடிமக்கள் சேவையைப் பயன்படுத்த உங்கள் மின்னஞ்சலை உள்ளிடவும்.", mobileLabel: "கைபேசி எண் (விருப்பத்தேர்வு)",
    emailLabel: "மின்னஞ்சல் முகவரி", emailPlaceholder: "பெயர்@gmail.com",
    sendOtp: "மின்னஞ்சல் OTP பெறுக", gmailSmtpNote: "ironkyle007@gmail.com வழியாக உங்கள் மின்னஞ்சல் முகவரிக்கு 6 இலக்க சரிபார்ப்புக் குறியீடு (Gmail SMTP) அனுப்பப்படும்.",
    otpTitle: "சரிபார்ப்புக் குறியீட்டை உள்ளிடவும்", otpText: "இந்த மின்னஞ்சல் முகவரிக்கு அனுப்பிய 6 இலக்கக் குறியீட்டை உள்ளிடவும்: ", otpLabel: "ஒருமுறை குறியீடு (OTP)",
    verifyContinue: "உறுதிப்படுத்தி தொடரவும்",
    petitionTitle: "மனு அளிக்க", petitionText: "உங்கள் கோரிக்கையை தொகுதி அலுவலகத்திற்கு நேரடியாகச் சமர்ப்பிக்கவும்.",
    petitionerName: "மனுதாரர் பெயர்", namePlaceholder: "உங்கள் முழுப் பெயர்", departmentLabel: "தொடர்புடைய அரசுத் துறை",
    subject: "தலைப்பு", subjectPlaceholder: "எந்த உதவி தேவை?", details: "விவரங்கள்", detailsPlaceholder: "பிரச்சினையையும் இருப்பிடத்தையும் விரிவாக விவரிக்கவும்",
    submitPetition: "மனுவைச் சமர்ப்பிக்கவும்",
    trackTitle: "மனுவின் நிலையை அறியவும்", trackText: "சமர்ப்பித்த மனுவின் குறிப்பு எண்ணையும் பதிவுசெய்த மின்னஞ்சலையும் உள்ளிடவும்.",
    reference: "குறிப்பு எண்", checkStatus: "நிலையைச் சரிபார்க்கவும்", petitionReceived: "மனு பெறப்பட்டது",
    databaseRecorded: "மனு அதிகாரப்பூர்வமாகப் பதிவு செய்யப்பட்டது",
    thankYou: "தொடர்புகொண்டதற்கு நன்றி.", localReference: "உங்கள் மனு குறிப்பு எண்:", trackThis: "இந்த மனுவின் நிலையைக் காண்க",
    petitionStatus: "மனுவின் நிலை", requestReceived: "மனு விவரங்கள்", noRecord: "மனு பதிவு காணப்படவில்லை",
    noRecordText: "குறிப்பு எண்ணும் பதிவுசெய்த மின்னஞ்சல் முகவரியும் சரியாக உள்ளனவா எனச் சரிபார்க்கவும்.",
    tryAnother: "வேறு மனுவைச் சரிபார்க்கவும்", citizenPortal: "குடிமக்கள் சேவை மையம்", chooseAction: "தொடர விரும்பும் செயலைத் தேர்ந்தெடுக்கவும்.",
    sendingOtp: "OTP அனுப்பப்படுகிறது...", verifying: "சரிபார்க்கப்படுகிறது...", submitting: "சமர்ப்பிக்கப்படுகிறது...",
    resendIn: "மீண்டும் OTP பெற ", resendOtp: "மீண்டும் OTP பெறுக", changeEmail: "மின்னஞ்சலை மாற்ற", changeMobile: "எண்ணை மாற்ற",
    verifyAndSubmit: "OTP சரிபார்த்து மனுவைச் சமர்ப்பிக்கவும்",
    verifyAndTrack: "OTP சரிபார்த்து நிலையைக் காண்க",
    sendOtpToTrack: "பாதுகாப்பு OTP பெறுக",
    copyRef: "நகலெடு", copied: "நகலெடுக்கப்பட்டது!",
    petitionSaved: "உங்கள் மனு வெற்றிகரமாகப் பதிவு செய்யப்பட்டு தொகுதி அலுவலகத்திற்கு அனுப்பப்பட்டுள்ளது. மின்னஞ்சல் உறுதிப்படுத்தல் அனுப்பப்பட்டுள்ளது.",
    petitionTimeline: "மனு நடவடிக்கை வரலாறு", submittedOn: "சமர்ப்பிக்கப்பட்ட தேதி",
    securityVerificationNote: "பாதுகாப்புக் காரணங்களுக்காக பதிவுசெய்த மின்னஞ்சல் முகவரிக்கு OTP அனுப்பப்படும்.",
    loginTitle: "குடிமக்கள் உள்நுழைவு", loginText: "உங்கள் மின்னஞ்சலை உள்ளிட்டு Gmail SMTP சரிபார்ப்புக் குறியீடு பெற்று உள்நுழையவும்.",
    sendLoginOtp: "உள்நுழைவு OTP பெறுக", verifyAndLogin: "சரிபார்த்து உள்நுழையவும்",
    myPetitionsTitle: "பதிவுசெய்யப்பட்ட மனுக்கள்", noPetitionsYet: "இந்த மின்னஞ்சலில் இதுவரை மனுக்கள் பதிவு செய்யப்படவில்லை.",
    newPetition: "புதிய மனு அளிக்க", signOut: "வெளியேறு", verifiedCitizen: "சரிபார்க்கப்பட்ட பயனர்",
    attachDocument: "ஆவணங்கள் / புகைப்படங்கள் / வீடியோக்களை இணைக்கவும் (விருப்பத்தேர்வு)",
    uploadClickText: "கோப்பு, புகைப்படம் அல்லது வீடியோவைத் தேர்ந்தெடுக்க கிளிக் செய்யவும்",
    uploadFormats: "PDF, JPG, PNG, DOCX, MP4, MOV, WEBM (அதிகபட்சம் 25MB)",
    attachedBadge: "இணைக்கப்பட்ட கோப்பு:",
    removeAttachment: "நீக்கு",
    viewAttachment: "இணைப்பைப் பதிவிறக்கவும்",
    playVideo: "வீடியோவை இயக்கவும்",
    hasAttachmentTag: "ஆவணம் / வீடியோ இணைக்கப்பட்டுள்ளது",
    fileTooLarge: "கோப்பின் அளவு 25MB-க்கு குறைவாக இருக்க வேண்டும்.",
    invalidFileType: "PDF, படங்கள் (JPG, PNG), ஆடியோ அல்லது வீடியோ (MP4, MOV, WEBM) கோப்புகளை மட்டுமே பதிவேற்ற முடியும்.",
    voiceRecordLabel: "வாட்ஸ்அப் பாணியில் குரல் மனு பதிவு (Voice Note)",
    voiceRecordHint: "எழுத சிரமமாக உள்ளதா? மைக்ரோஃபோன் மூலம் உங்கள் கோரிக்கையை நேரடியாகப் பேசி மனுவாக அனுப்பலாம்.",
    voiceStartRecord: "குரல் பதிவு செய்ய கிளிக் செய்யவும் (Tap to Record)",
    voiceRecording: "குரல் பதிவாகிறது...",
    voiceCancel: "ரத்து செய்",
    voiceDone: "முடிக்க & சேமிக்க",
    voicePlaybackSpeed: "வேகம்",
    voiceReRecord: "அழித்து மீண்டும் பதிவு செய்க",
    voiceNoteAttached: "குரல் மனு இணைக்கப்பட்டது (WhatsApp Audio)",
    voicePlayNote: "குரல் மனுவை இயக்கவும்",
    voiceMaxLimit: "அதிகபட்ச பதிவு நேரம்: 5 நிமிடங்கள்"
  } : {
    nav: ["Home", "About", "Energy & Law", "News", "Videos", "Gallery", "My Petitions", "Connect"],
    brandSubtitle: "PUBLIC SERVICE · TAMIL NADU", homeLabel: "CTR Nirmal Kumar home", navigationLabel: "Main navigation", languageLabel: "Choose language", login: "Login", getInTouch: "Get in touch",
    government: "GOVERNMENT OF TAMIL NADU", heroTop: "A future built", heroBottom: "around people.", ministerRole: "Hon’ble Minister for Energy Resources & Law", constituencyRole: "MLA · Thiruparankundram", heroIntro: "Committed to public service, responsible governance and the progress of Tamil Nadu.", submit: "Submit Petition", track: "Track Petition", meet: "Meet Nirmal Kumar", values: "SERVICE · INTEGRITY · PROGRESS", scroll: "SCROLL TO DISCOVER", scrollAbout: "Scroll to about",
    roleGovernment: "GOVERNMENT OF TAMIL NADU", minister: "Minister for Energy Resources & Law", legislature: "LEGISLATIVE ASSEMBLY", constituency: "Member for Thiruparankundram", party: "TAMILAGA VETTRI KAZHAGAM", jointSecretary: "Joint General Secretary",
    aboutIndex: "01 / ABOUT", imageAlt: "CTR Nirmal Kumar meeting with community members", peopleFirst: "PEOPLE\nFIRST", imageNote: "A commitment to listen, serve and move forward together.", aboutEyebrow: "A life in public service", aboutTop: "Leadership that", aboutBottom: "keeps people at the centre.", aboutLead: "C.T.R. Nirmal Kumar, B.E., LL.B., M.A., is committed to public service and the development of Tamil Nadu, with a focus on Energy Resources and Law.", aboutBody: "Through his public responsibilities, he works towards strengthening essential infrastructure, supporting sustainable energy initiatives and contributing to an effective legal and justice system. With a people-centric approach, he remains focused on addressing public needs and contributing to the welfare and progress of Tamil Nadu.", education: "EDUCATION", computerScience: "Computer Science", lawDegree: "Bachelor of Law", criminology: "Criminology & Police Administration",
    workEyebrow: "The work ahead", workTop: "Powering progress.", workBottom: "Strengthening justice.", workIntro: "Building a stronger, sustainable and just Tamil Nadu through dependable public infrastructure and institutions that serve everyone.", energy: "Energy Resources", energyText: "Supporting renewable energy development, reliable power infrastructure and sustainable energy for Tamil Nadu.", energyCaption: "A CLEANER, MORE RESILIENT FUTURE", law: "Law & Justice", lawText: "Strengthening legal administration, judicial infrastructure and access to an effective justice system.", lawCaption: "FAIRNESS · ACCESS · ACCOUNTABILITY", quote: "Development matters when every person can feel its impact.", quoteCaption: "A PEOPLE-FIRST APPROACH TO GOVERNANCE",
    newsEyebrow: "From the constituency", newsTitle: "News &", newsBottom: "updates.", publicUpdate: "PUBLIC UPDATE",
    videosEyebrow: "Official Media", videosTitle: "Video", videosBottom: "dispatches.", videosBadge: "Direct Video Player", watchVideo: "Watch Video", watchOnYoutube: "Watch on YouTube", directHd: "Direct HD", closeVideo: "Close Video",
    galleryEyebrow: "In the community", galleryTitle: "Moments of", galleryBottom: "service.",
    connectEyebrow: "Stay connected", connectTop: "Public service", connectBottom: "starts with a conversation.", connectText: "Follow CTR Nirmal Kumar for updates on the work, events and initiatives shaping Tamil Nadu.", socialNames: ["Facebook", "X / Twitter", "Instagram"], footerRole: "MINISTER FOR ENERGY RESOURCES & LAW · GOVERNMENT OF TAMIL NADU", backToTop: "BACK TO TOP",
    closePortal: "Close citizen portal", portalKicker: "OFFICE OF CTR NIRMAL KUMAR",
    verifyTitle: "Verify identity", verifyText: "Enter your email address to access the citizen portal.", mobileLabel: "Mobile number (Optional)",
    emailLabel: "Email address", emailPlaceholder: "yourname@gmail.com",
    sendOtp: "Send Email OTP", gmailSmtpNote: "A real 6-digit verification code will be sent to your email address via Gmail SMTP (ironkyle007@gmail.com).",
    otpTitle: "Enter verification code", otpText: "Enter the 6-digit code sent to ", otpLabel: "One-time code (OTP)",
    verifyContinue: "Verify and continue",
    petitionTitle: "Submit a petition", petitionText: "Share an issue directly with the constituency office.",
    petitionerName: "Petitioner name", namePlaceholder: "Enter your full name", departmentLabel: "Relevant Government Department",
    subject: "Subject", subjectPlaceholder: "What do you need help with?", details: "Details", detailsPlaceholder: "Describe the issue and location in detail",
    submitPetition: "Submit petition",
    trackTitle: "Track a petition", trackText: "Enter your petition reference number and registered email address.",
    reference: "Reference number", checkStatus: "Check status", petitionReceived: "PETITION RECEIVED",
    databaseRecorded: "PETITION RECORDED IN DATABASE",
    thankYou: "Thank you for reaching out.", localReference: "Your petition reference is", trackThis: "Track this petition",
    petitionStatus: "PETITION STATUS", requestReceived: "Petition Details", noRecord: "No petition found",
    noRecordText: "Check the reference number and registered email address, or verify if the petition was submitted.",
    tryAnother: "Try another reference", citizenPortal: "Citizen Portal", chooseAction: "Choose what you would like to do.",
    sendingOtp: "Sending OTP...", verifying: "Verifying...", submitting: "Submitting...",
    resendIn: "Resend OTP in ", resendOtp: "Resend OTP", changeEmail: "Change email", changeMobile: "Change email",
    verifyAndSubmit: "Verify & Submit Petition",
    verifyAndTrack: "Verify & View Status",
    sendOtpToTrack: "Send OTP to Track",
    copyRef: "Copy", copied: "Copied!",
    petitionSaved: "Your petition has been recorded in MySQL and forwarded to the constituency office. Confirmation email sent.",
    petitionTimeline: "Status Update Timeline", submittedOn: "Submitted on",
    securityVerificationNote: "For security, a 6-digit OTP will be sent to the registered email address via Gmail SMTP before tracking details are displayed.",
    loginTitle: "Citizen Portal Login", loginText: "Enter your email address to sign in with a secure Gmail SMTP one-time verification code.",
    sendLoginOtp: "Send Login OTP", verifyAndLogin: "Verify & Enter Portal",
    myPetitionsTitle: "My Registered Petitions", noPetitionsYet: "No petitions recorded under this email address yet.",
    newPetition: "Submit New Petition", signOut: "Sign out", verifiedCitizen: "Verified Citizen",
    attachDocument: "Attach Document / Photo / Video (Optional)",
    uploadClickText: "Click or drag & drop to upload supporting document, photo, or video",
    uploadFormats: "PDF, JPG, PNG, DOCX, MP4, MOV, WEBM (Max 25MB)",
    attachedBadge: "Attached file:",
    removeAttachment: "Remove",
    viewAttachment: "Download Attachment",
    playVideo: "Play Video",
    hasAttachmentTag: "Document / Video Attached",
    fileTooLarge: "File size exceeds 25MB limit. Please choose a smaller file.",
    invalidFileType: "Only PDF, images (JPG, PNG, WEBP), audio or videos (MP4, MOV, WEBM) are allowed.",
    voiceRecordLabel: "WhatsApp Voice Grievance (Voice Note)",
    voiceRecordHint: "Difficulty typing? Speak your grievance directly using your microphone.",
    voiceStartRecord: "Tap to Record Voice Note",
    voiceRecording: "Recording in progress...",
    voiceCancel: "Cancel",
    voiceDone: "Stop & Save",
    voicePlaybackSpeed: "Speed",
    voiceReRecord: "Delete & Re-record",
    voiceNoteAttached: "Voice Note Attached (WhatsApp Audio)",
    voicePlayNote: "Play Voice Note",
    voiceMaxLimit: "Maximum recording duration: 5 minutes"
  };

  const nav = copy.nav
    .map((label, index) => [label, ["#home", "#about", "#portfolio", "#news", "#videos", "#gallery", null, "#connect"][index]])
    .filter(([, href]) => href);

  const mainSocialCards = [
    {
      platform: "Facebook",
      handle: "CTR Nirmal Kumar",
      url: "https://www.facebook.com/CTR.NirmalKumar",
      icon: (
        <svg viewBox="0 0 48 48" width="46" height="46" fill="none">
          <circle cx="24" cy="24" r="24" fill="#1877F2" />
          <path d="M28.5 24.5H24.5V36H19.5V24.5H16.5V20.5H19.5V17.8C19.5 14.8 21.3 13 24.2 13H28.5V17H26C24.7 17 24.5 17.6 24.5 18.5V20.5H28.5L28.5 24.5Z" fill="white" />
        </svg>
      )
    },
    {
      platform: "Instagram",
      handle: "ctr.nirmalkumar",
      url: "https://www.instagram.com/ctr.nirmalkumar",
      icon: (
        <svg viewBox="0 0 48 48" width="46" height="46" fill="none">
          <defs>
            <linearGradient id="igCardGrad" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FFDC80" />
              <stop offset="25%" stopColor="#F77737" />
              <stop offset="50%" stopColor="#F56040" />
              <stop offset="75%" stopColor="#FD1D1D" />
              <stop offset="100%" stopColor="#833AB4" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" rx="14" fill="url(#igCardGrad)" />
          <rect x="11" y="11" width="26" height="26" rx="7" stroke="white" strokeWidth="2.8" />
          <circle cx="24" cy="24" r="6.5" stroke="white" strokeWidth="2.8" />
          <circle cx="31" cy="17" r="2.2" fill="white" />
        </svg>
      )
    },
    {
      platform: "X (Twitter)",
      handle: "CTR_Nirmalkumar",
      url: "https://x.com/CTR_Nirmalkumar",
      icon: (
        <svg viewBox="0 0 48 48" width="46" height="46" fill="none">
          <rect width="48" height="48" rx="14" fill="#000000" />
          <path d="M34.5 12H38.5L29.7 22L40 36H32L25.7 27.7L18.5 36H14.5L23.8 25.3L14 12H22.2L28 19.7L34.5 12ZM33.1 33.6H35.3L21.1 14.2H18.7L33.1 33.6Z" fill="white" />
        </svg>
      )
    }
  ];

  useEffect(() => {
    document.documentElement.lang = tamil ? "ta" : "en";
    document.title = tamil ? "சி.டி.ஆர். நிர்மல் குமார் | தமிழ்நாடு அமைச்சர்" : "CTR Nirmal Kumar | Minister for Energy Resources & Law, Tamil Nadu";
    document.querySelector('meta[name="description"]')?.setAttribute("content", tamil
      ? "தமிழ்நாடு எரிசக்தி வளங்கள் மற்றும் சட்டத்துறை அமைச்சர், திருப்பரங்குன்றம் சட்டமன்ற உறுப்பினர் சி.டி.ஆர். நிர்மல் குமாரின் அதிகாரப்பூர்வ இணையதளம்."
      : "Official website of CTR Nirmal Kumar, Minister for Energy Resources and Law, Government of Tamil Nadu, and MLA for Thiruparankundram.");
  }, [tamil]);

  useEffect(() => {
    if (cooldown <= 0) return undefined;
    const timer = setInterval(() => {
      setCooldown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [cooldown]);

  const openPortal = (intent) => {
    setPortalIntent(intent);
    if (intent === "submit") {
      setPortalStage("petition");
    } else if (intent === "track") {
      setPortalStage("track");
    } else {
      setPortalStage(verificationToken ? "dashboard" : "login");
    }
    setOtp("");
    setPetitionResult(null);
    setAttachedFile(null);
    setVoiceNote(null);
    setLoading(false);
    setErrorMessage("");
    setSuccessMessage("");
    setCooldown(0);
    setCopied(false);
    setMenuOpen(false);
    setIsRecording(false);
    setRecordingSeconds(0);
    setRecordingError("");
    setVoiceIsPlaying(false);
    setVoiceCurrentTime(0);
    setVoiceTotalDuration(0);
    if (recordingTimerRef.current) {
      clearInterval(recordingTimerRef.current);
      recordingTimerRef.current = null;
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }
  };

  const closePortal = () => {
    setPortalIntent(null);
    if (isRecording) {
      cancelVoiceRecording();
    }
    if (voiceAudioRef.current) {
      voiceAudioRef.current.pause();
    }
    setVoiceIsPlaying(false);
  };

  useEffect(() => {
    return () => {
      if (recordingTimerRef.current) clearInterval(recordingTimerRef.current);
      if (mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentY = window.scrollY;
          const isScrolledPast = currentY > 36;
          setScrolled((prev) => (prev !== isScrolledPast ? isScrolledPast : prev));
          setShowBackToTop(currentY > 380);

          const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
          if (maxScroll > 0) {
            const pct = Math.min(100, Math.max(0, (currentY / maxScroll) * 100));
            setScrollProgress(pct);
          }
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    // High-Performance Hardware-Accelerated Scroll-Trigger Reveal (Aadhav Flow)
    const headings = Array.from(document.querySelectorAll(
      ".about-copy, .section-heading, .videos-heading, .gallery-heading, .connect-header, .mla-office-details, .constituency-map-header"
    ));
    const cardGrids = Array.from(document.querySelectorAll(
      ".mandate-strip, .portfolio-grid, .news-grid, .videos-grid, .gallery-grid, .social-cards-grid, .education-items, .map-toolbar, .map-workspace-grid, .ward-stats-strip"
    ));

    headings.forEach((hdg) => hdg.classList.add("aadhav-heading-reveal"));

    const itemElements = [];
    cardGrids.forEach((grid) => {
      Array.from(grid.children).forEach((child, idx) => {
        child.classList.add("aadhav-item-reveal");
        child.style.setProperty("--aadhav-stagger", (idx % 4).toString());
        itemElements.push(child);
      });
    });

    const aboutImg = document.querySelector(".about-image-column");
    if (aboutImg) {
      aboutImg.classList.add("aadhav-item-reveal");
      aboutImg.style.setProperty("--aadhav-stagger", "0");
      itemElements.push(aboutImg);
    }

    const watermarks = Array.from(document.querySelectorAll(".section-watermark-bg"));
    watermarks.forEach((wm) => wm.classList.add("aadhav-watermark-reveal"));

    const allTargets = [...headings, ...itemElements, ...watermarks];

    // Immediately activate elements in initial viewport fold
    const windowH = window.innerHeight;
    allTargets.forEach((target) => {
      const rect = target.getBoundingClientRect();
      if (rect.top < windowH * 0.75 && rect.bottom > 0) {
        target.classList.add("is-inview");
      }
    });

    if (!("IntersectionObserver" in window)) {
      allTargets.forEach((el) => el.classList.add("is-inview"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-inview");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.04,
        rootMargin: "0px 0px -40px 0px"
      }
    );

    allTargets.forEach((target) => {
      if (!target.classList.contains("is-inview")) {
        observer.observe(target);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, [language]);

  useEffect(() => {
    if (!portalIntent && !activePhoto && !activeNews && !activeVideo) return undefined;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        if (activeVideo) setActiveVideo(null);
        else if (activeNews) setActiveNews(null);
        else if (activePhoto) setActivePhoto(null);
        else closePortal();
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [portalIntent, activePhoto, activeNews, activeVideo]);

  // Auto-fetch petitions when admin is in dashboard
  useEffect(() => {
    if (portalStage === "admin-dashboard" && isAdminLoggedIn && adminToken && adminPetitions.length === 0) {
      fetchAdminPetitions(adminToken);
    }
  }, [portalStage, isAdminLoggedIn, adminToken]);

  const isValidEmail = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((e || "").trim());
  const isValidIndianMobile = (p) => !p || /^[6-9]\d{9}$/.test((p || "").replace(/\D/g, ""));
  const sanitizeRefNo = (raw) => {
    if (!raw) return "";
    const upper = raw.trim().toUpperCase();
    const match = upper.match(/CTR-\d{4}-\d{6}/);
    return match ? match[0] : upper;
  };
  const isAudioAttachment = (filename, mimeType) => {
    if (mimeType && mimeType.startsWith("audio/")) return true;
    if (filename && (filename.toLowerCase().includes("voice_petition") || filename.toLowerCase().includes("voice_note"))) return true;
    if (!filename) return false;
    return /\.(ogg|mp3|wav|m4a|aac|opus|flac)$/i.test(filename) || (/\.webm$/i.test(filename) && mimeType && mimeType.startsWith("audio/"));
  };

  const isVideoAttachment = (filename, mimeType) => {
    if (mimeType && mimeType.startsWith("video/")) return true;
    if (mimeType && mimeType.startsWith("audio/")) return false;
    if (filename && (filename.toLowerCase().includes("voice_petition") || filename.toLowerCase().includes("voice_note"))) return false;
    if (!filename) return false;
    return /\.(mp4|mov|3gp|avi|mkv|m4v)$/i.test(filename) || (/\.webm$/i.test(filename) && (!mimeType || mimeType.startsWith("video/")));
  };

  const formatAudioTime = (seconds) => {
    if (isNaN(seconds) || seconds < 0) return "00:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const startVoiceRecording = async () => {
    setRecordingError("");
    if (typeof navigator === "undefined" || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setRecordingError(
        tamil
          ? "உங்கள் உலாவியில் ஆடியோ பதிவு வசதி ஆதரிக்கப்படவில்லை."
          : "Audio recording is not supported in this browser."
      );
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true
        }
      });
      mediaStreamRef.current = stream;

      const mimeCandidates = [
        "audio/webm;codecs=opus",
        "audio/webm",
        "audio/mp4",
        "audio/ogg;codecs=opus",
        "audio/ogg"
      ];
      let selectedMime = "";
      if (typeof MediaRecorder !== "undefined" && MediaRecorder.isTypeSupported) {
        selectedMime = mimeCandidates.find((m) => MediaRecorder.isTypeSupported(m)) || "";
      }

      const recorder = selectedMime
        ? new MediaRecorder(stream, { mimeType: selectedMime })
        : new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;
      audioChunksRef.current = [];

      recorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) {
          audioChunksRef.current.push(e.data);
        }
      };

      recorder.onstop = () => {
        const finalMime = recorder.mimeType || selectedMime || "audio/webm";
        const blob = new Blob(audioChunksRef.current, { type: finalMime });

        if (mediaStreamRef.current) {
          mediaStreamRef.current.getTracks().forEach((track) => track.stop());
          mediaStreamRef.current = null;
        }

        if (blob.size === 0) return;

        const ext = finalMime.includes("mp4") ? "m4a" : finalMime.includes("ogg") ? "ogg" : "webm";
        const timestamp = new Date().toISOString().replace(/[-:T]/g, "").slice(0, 14);
        const fileName = `Voice_Petition_${timestamp}.${ext}`;

        const reader = new FileReader();
        reader.onload = () => {
          setVoiceNote({
            name: fileName,
            type: finalMime,
            size: blob.size,
            data: reader.result,
            duration: recordingSecondsRef.current || 0
          });

          // Auto-fill subject & details if empty for smooth voice-only petition submission
          setIssue((prev) => (!prev || prev.trim().length < 3 ? (tamil ? "குடிமக்கள் குரல் மனு (Voice Note)" : "Citizen Voice Grievance") : prev));
          setDetails((prev) => (!prev || prev.trim().length < 10 ? (tamil ? "குரல் பதிவில் முழு கோரிக்கையும் பதிவு செய்யப்பட்டுள்ளது (WhatsApp Voice Note Attached)." : "Citizen grievance is recorded in the attached voice note.") : prev));
        };
        reader.readAsDataURL(blob);
      };

      recorder.start(250);
      setIsRecording(true);
      setRecordingSeconds(0);
      recordingSecondsRef.current = 0;

      if (recordingTimerRef.current) clearInterval(recordingTimerRef.current);
      recordingTimerRef.current = setInterval(() => {
        setRecordingSeconds((prev) => {
          const next = prev + 1;
          recordingSecondsRef.current = next;
          // 5 minute max safeguard (300 seconds)
          if (next >= 300) {
            stopVoiceRecording();
          }
          return next;
        });
      }, 1000);
    } catch (err) {
      console.error("Mic access error:", err);
      if (err.name === "NotAllowedError" || err.name === "PermissionDeniedError") {
        setRecordingError(
          tamil
            ? "மைக்ரோஃபோன் அனுமதி மறுக்கப்பட்டது. பிரவுசர் அமைப்பில் மைக்கை அனுமதிக்கவும்."
            : "Microphone access denied. Please allow microphone permission in your browser."
        );
      } else {
        setRecordingError(
          tamil ? `மைக்ரோஃபோன் பிழை: ${err.message}` : `Microphone error: ${err.message}`
        );
      }
    }
  };

  const stopVoiceRecording = () => {
    if (recordingTimerRef.current) {
      clearInterval(recordingTimerRef.current);
      recordingTimerRef.current = null;
    }
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
      mediaRecorderRef.current.stop();
    }
    setIsRecording(false);
  };

  const cancelVoiceRecording = () => {
    if (recordingTimerRef.current) {
      clearInterval(recordingTimerRef.current);
      recordingTimerRef.current = null;
    }
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
      mediaRecorderRef.current.stop();
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }
    audioChunksRef.current = [];
    setIsRecording(false);
    setRecordingSeconds(0);
    recordingSecondsRef.current = 0;
  };

  const toggleVoicePlayback = () => {
    if (!voiceAudioRef.current) return;
    if (voiceIsPlaying) {
      voiceAudioRef.current.pause();
      setVoiceIsPlaying(false);
    } else {
      voiceAudioRef.current
        .play()
        .then(() => setVoiceIsPlaying(true))
        .catch((err) => console.error("Playback error:", err));
    }
  };

  const handleVoiceSpeedToggle = () => {
    const speeds = [1, 1.5, 2];
    const nextIndex = (speeds.indexOf(voiceSpeed) + 1) % speeds.length;
    const nextSpeed = speeds[nextIndex];
    setVoiceSpeed(nextSpeed);
    if (voiceAudioRef.current) {
      voiceAudioRef.current.playbackRate = nextSpeed;
    }
  };

  const handleRemoveVoiceNote = () => {
    if (voiceAudioRef.current) {
      voiceAudioRef.current.pause();
    }
    setVoiceIsPlaying(false);
    setVoiceCurrentTime(0);
    setVoiceTotalDuration(0);
    setVoiceNote(null);
  };

  // Helper for resilient JSON API requests with clear bilingual error messages
  const safeApiRequest = async (url, body) => {
    let res;
    try {
      res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });
    } catch {
      throw new Error(
        tamil
          ? "சேவையகத்தை தொடர்பு கொள்ள முடியவில்லை. தயவுசெய்து சிறிது நேரம் கழித்து மீண்டும் முயற்சிக்கவும்."
          : "Unable to connect to the server. Please check that the server is running."
      );
    }

    let data = null;
    try {
      const text = await res.text();
      if (text && text.trim().length > 0) {
        data = JSON.parse(text);
      }
    } catch {
      data = null;
    }

    if (!res.ok) {
      const msg = data?.message || (res.status === 502 || res.status === 504 || res.status === 503
        ? (tamil ? "சர்வர் தற்காலிகமாக பதிலளிக்கவில்லை. மீண்டும் முயற்சிக்கவும்." : "Server is temporarily unavailable. Please try again.")
        : (tamil ? `சர்வர் பிழை (${res.status})` : `Server error (${res.status})`));
      throw new Error(msg);
    }

    if (!data) {
      throw new Error(
        tamil
          ? "சேவையகத்திலிருந்து செல்லுபடியான பதில் கிடைக்கவில்லை."
          : "Invalid or empty response received from server."
      );
    }

    if (!data.success) {
      throw new Error(data.message || (tamil ? "கோரிக்கை தோல்வியடைந்தது." : "Request failed."));
    }

    return data;
  };

  // ==========================================
  // MLA CONSTITUENCY OFFICE ADMIN HANDLERS
  // ==========================================
  const handleAdminLogin = async (event) => {
    if (event) event.preventDefault();
    setAdminError("");
    setAdminSuccess("");
    setErrorMessage("");
    setSuccessMessage("");
    setAdminLoading(true);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: adminUsernameInput.trim(),
          password: adminPasswordInput.trim()
        })
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || (tamil ? "தவறான பயனர் பெயர் அல்லது கடவுச்சொல்." : "Invalid admin username or password."));
      }

      try {
        sessionStorage.setItem("ctr_admin_token", data.token);
      } catch {
        // ignore
      }
      setAdminToken(data.token);
      setIsAdminLoggedIn(true);
      setAdminPasswordInput("");
      setSuccessMessage(data.message || (tamil ? "நிர்வாக உள்நுழைவு வெற்றிகரமானது!" : "Admin logged in successfully!"));
      setPortalStage("admin-dashboard");
      fetchAdminPetitions(data.token);
    } catch (err) {
      setErrorMessage(err.message || (tamil ? "உள்நுழைவு தோல்வியடைந்தது." : "Admin login failed."));
      setAdminError(err.message || (tamil ? "உள்நுழைவு தோல்வியடைந்தது." : "Admin login failed."));
    } finally {
      setAdminLoading(false);
    }
  };

  const handleAdminLogout = async () => {
    try {
      if (adminToken) {
        await fetch("/api/admin/logout", {
          method: "POST",
          headers: { Authorization: `Bearer ${adminToken}` }
        });
      }
    } catch {
      // ignore
    }
    try {
      sessionStorage.removeItem("ctr_admin_token");
    } catch {
      // ignore
    }
    setAdminToken("");
    setIsAdminLoggedIn(false);
    setAdminPetitions([]);
    setAdminSelectedPetition(null);
    setAdminAttachmentData(null);
    setAdminPetitionHistory([]);
    setAdminSuccess("");
    setAdminError("");
    setSuccessMessage("");
    setErrorMessage("");
    setPortalStage("login");
  };

  const fetchAdminPetitions = async (token = adminToken) => {
    if (!token) return;
    setAdminLoading(true);
    setAdminError("");
    try {
      const res = await fetch("/api/admin/petitions", {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        if (res.status === 401) {
          handleAdminLogout();
          throw new Error(tamil ? "நிர்வாக அமர்வு காலாவதியானது. மீண்டும் உள்நுழையவும்." : "Admin session expired. Please log in again.");
        }
        throw new Error(data.message || (tamil ? "மனுக்களை ஏற்றுவதில் பிழை." : "Failed to load petitions."));
      }
      setAdminPetitions(data.petitions || []);
      if (data.stats) setAdminStats(data.stats);
    } catch (err) {
      setAdminError(err.message);
    } finally {
      setAdminLoading(false);
    }
  };

  const handleSelectPetitionForDetail = async (petition) => {
    setAdminSelectedPetition(petition);
    setAdminNewStatus(petition.status || "Received");
    setAdminNotesInput(petition.adminNotes || "");
    setAdminAttachmentData(null);
    setAdminPetitionHistory([]);
    setAdminError("");
    setAdminSuccess("");

    // Fetch timeline history
    try {
      setAdminHistoryLoading(true);
      const res = await fetch(`/api/admin/petitions/${petition.id}`, {
        headers: { Authorization: `Bearer ${adminToken}` }
      });
      const data = await res.json();
      if (data.success && data.history) {
        setAdminPetitionHistory(data.history);
      }
    } catch {
      // ignore
    } finally {
      setAdminHistoryLoading(false);
    }

    // If petition has attachment, fetch heavy data
    if (petition.hasAttachment) {
      try {
        setAdminAttachmentLoading(true);
        const resAtt = await fetch(`/api/admin/petitions/${petition.id}/attachment`, {
          headers: { Authorization: `Bearer ${adminToken}` }
        });
        const dataAtt = await resAtt.json();
        if (dataAtt.success && dataAtt.attachmentData) {
          setAdminAttachmentData({
            name: dataAtt.attachmentName,
            type: dataAtt.attachmentType,
            data: dataAtt.attachmentData
          });
        }
      } catch {
        // ignore
      } finally {
        setAdminAttachmentLoading(false);
      }
    }
  };

  const handleAdminUpdateStatus = async (event) => {
    if (event) event.preventDefault();
    if (!adminSelectedPetition) return;

    setAdminUpdatingStatus(true);
    setAdminError("");
    setAdminSuccess("");

    try {
      const res = await fetch(`/api/admin/petitions/${adminSelectedPetition.id}/update-status`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${adminToken}`
        },
        body: JSON.stringify({
          status: adminNewStatus,
          adminNotes: adminNotesInput.trim()
        })
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || (tamil ? "மனுவின் நிலையை மாற்ற முடியவில்லை." : "Failed to update petition status."));
      }

      setAdminSuccess(data.message || (tamil ? "மனுவின் நிலை வெற்றிகரமாக மாற்றப்பட்டது!" : "Petition status updated successfully!"));

      // Update in local state
      setAdminPetitions((prev) =>
        prev.map((p) =>
          p.id === adminSelectedPetition.id
            ? { ...p, status: adminNewStatus, adminNotes: adminNotesInput.trim(), updatedAt: new Date().toISOString() }
            : p
        )
      );

      setAdminSelectedPetition((prev) =>
        prev
          ? { ...prev, status: adminNewStatus, adminNotes: adminNotesInput.trim(), updatedAt: new Date().toISOString() }
          : null
      );

      // Refresh list to update counts
      fetchAdminPetitions(adminToken);
    } catch (err) {
      setAdminError(err.message);
    } finally {
      setAdminUpdatingStatus(false);
    }
  };

  const formatDateTime = (dateStr) => {
    if (!dateStr) return "—";
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString(tamil ? "ta-IN" : "en-IN", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      });
    } catch {
      return String(dateStr);
    }
  };

  const filteredAdminPetitions = adminPetitions.filter((p) => {
    if (adminStatusFilter !== "ALL") {
      const matchSt = (p.status || "").toLowerCase().replace(/\s+/g, "");
      const targetSt = adminStatusFilter.toLowerCase().replace(/\s+/g, "");
      if (matchSt !== targetSt) return false;
    }
    if (adminSearch.trim()) {
      const q = adminSearch.toLowerCase().trim();
      const ref = (p.referenceNo || "").toLowerCase();
      const name = (p.petitionerName || "").toLowerCase();
      const phone = (p.phone || "").toLowerCase();
      const email = (p.email || "").toLowerCase();
      const sub = (p.subject || "").toLowerCase();
      const desc = (p.description || "").toLowerCase();
      const cat = (p.category || "").toLowerCase();
      return (
        ref.includes(q) ||
        name.includes(q) ||
        phone.includes(q) ||
        email.includes(q) ||
        sub.includes(q) ||
        desc.includes(q) ||
        cat.includes(q)
      );
    }
    return true;
  });

  // 1. Send OTP for Citizen Login
  const handleSendLoginOtp = async (event) => {
    event.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    if (!isValidEmail(email)) {
      setErrorMessage(tamil ? "சரியான மின்னஞ்சல் முகவரியை உள்ளிடவும்." : "Please enter a valid email address.");
      return;
    }

    setLoading(true);
    try {
      const data = await safeApiRequest("/api/otp/send", { email: email.trim(), purpose: "login" });
      setPortalStage("login-otp");
      setCooldown(data.cooldownSeconds || 60);
      setSuccessMessage(data.message);
      setOtp("");
    } catch (err) {
      setErrorMessage(err.message);
    } finally {
      setLoading(false);
    }
  };

  // 2. Verify OTP for Citizen Login and Fetch Petitions
  const handleVerifyLogin = async (event) => {
    event.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    if (otp.length !== 6) {
      setErrorMessage(tamil ? "சரியான 6 இலக்கக் குறியீட்டை உள்ளிடவும்." : "Please enter a valid 6-digit OTP.");
      return;
    }

    setLoading(true);
    try {
      const verifyData = await safeApiRequest("/api/otp/verify", { email: email.trim(), otp: otp.trim(), purpose: "login" });
      const token = verifyData.verificationToken;
      setVerificationToken(token);

      // Fetch user's submitted petitions
      try {
        const petData = await safeApiRequest("/api/citizen/my-petitions", { verificationToken: token, email: email.trim() });
        if (petData.success && Array.isArray(petData.petitions)) {
          setUserPetitions(petData.petitions);
        }
      } catch (errPet) {
        console.warn("Could not retrieve user petitions:", errPet.message);
      }

      setPortalStage("dashboard");
      setSuccessMessage(tamil ? "வெற்றிகரமாக உள்நுழைந்துள்ளீர்கள்." : "Logged in successfully.");
    } catch (err) {
      setErrorMessage(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const allowedTypes = [
      "application/pdf",
      "image/jpeg",
      "image/png",
      "image/jpg",
      "image/webp",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "video/mp4",
      "video/webm",
      "video/ogg",
      "video/quicktime",
      "video/3gpp",
      "video/x-msvideo",
      "video/x-matroska",
      "audio/webm",
      "audio/ogg",
      "audio/mpeg",
      "audio/mp3",
      "audio/wav",
      "audio/x-m4a",
      "audio/aac"
    ];
    const allowedExts = [
      ".pdf", ".jpg", ".jpeg", ".png", ".webp", ".doc", ".docx",
      ".mp4", ".mov", ".webm", ".3gp", ".avi", ".mkv", ".m4v",
      ".mp3", ".wav", ".m4a", ".aac", ".ogg"
    ];
    const ext = file.name ? file.name.substring(file.name.lastIndexOf(".")).toLowerCase() : "";

    const isAllowed =
      allowedTypes.includes(file.type) ||
      allowedExts.includes(ext) ||
      (file.type && (file.type.startsWith("video/") || file.type.startsWith("image/") || file.type.startsWith("audio/")));
    if (!isAllowed) {
      setErrorMessage(copy.invalidFileType);
      return;
    }

    // Limit to 25MB for videos / images / documents / audio
    if (file.size > 25 * 1024 * 1024) {
      setErrorMessage(copy.fileTooLarge);
      return;
    }

    setErrorMessage("");
    const reader = new FileReader();
    reader.onload = () => {
      setAttachedFile({
        name: file.name,
        type: file.type || "application/octet-stream",
        size: file.size,
        data: reader.result
      });
    };
    reader.onerror = () => {
      setErrorMessage(tamil ? "கோப்பைப் படிக்க முடியவில்லை." : "Failed to read the selected file.");
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveFile = () => {
    setAttachedFile(null);
  };

  // 3. Send OTP for Petition Submission
  const handleSendSubmitOtp = async (event) => {
    event.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    if (!petitionerName.trim() || petitionerName.trim().length < 2) {
      setErrorMessage(tamil ? "மனுதாரர் பெயரை உள்ளிடவும் (குறைந்தது 2 எழுத்துக்கள்)." : "Please enter petitioner name (min 2 characters).");
      return;
    }
    if (!isValidEmail(email)) {
      setErrorMessage(tamil ? "சரியான மின்னஞ்சல் முகவரியை உள்ளிடவும்." : "Please enter a valid email address.");
      return;
    }
    if (phone && !isValidIndianMobile(phone)) {
      setErrorMessage(tamil ? "சரியான 10 இலக்க இந்திய கைபேசி எண்ணை உள்ளிடவும்." : "Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    let currentIssue = issue.trim();
    let currentDetails = details.trim();

    // If citizen recorded a voice note or attached a file, allow empty text by auto-filling friendly defaults
    if (voiceNote || attachedFile) {
      if (!currentIssue || currentIssue.length < 3) {
        currentIssue = voiceNote
          ? (tamil ? "குடிமக்கள் குரல் மனு (Voice Note)" : "Citizen Voice Grievance")
          : (tamil ? "இணைக்கப்பட்ட மனு (Attached Grievance)" : "Attached Citizen Grievance");
        setIssue(currentIssue);
      }
      if (!currentDetails || currentDetails.length < 10) {
        currentDetails = voiceNote
          ? (tamil
            ? "குரல் பதிவில் முழு கோரிக்கையும் பதிவு செய்யப்பட்டுள்ளது (WhatsApp Voice Note Attached)."
            : "Citizen grievance is recorded in the attached voice note.")
          : (tamil
            ? "மனு விவரங்கள் இணைக்கப்பட்ட ஆவணத்தில் உள்ளன (Attached Document)."
            : "Grievance details are in the attached document.");
        setDetails(currentDetails);
      }
    }

    if (!currentIssue || currentIssue.length < 3) {
      setErrorMessage(tamil ? "மனு தலைப்பை உள்ளிடவும்." : "Please enter petition subject (min 3 characters).");
      return;
    }
    if (!currentDetails || currentDetails.length < 10) {
      setErrorMessage(tamil ? "பிரச்சினை குறித்த விவரங்களை விரிவாக உள்ளிடவும் (குறைந்தது 10 எழுத்துக்கள்)." : "Please describe details of the petition (min 10 characters).");
      return;
    }

    setLoading(true);
    try {
      const data = await safeApiRequest("/api/otp/send", { email: email.trim(), phone: phone.trim() || undefined, purpose: "submit_petition" });
      setPortalStage("otp");
      setCooldown(data.cooldownSeconds || 60);
      setSuccessMessage(data.message);
      setOtp("");
    } catch (err) {
      setErrorMessage(err.message);
    } finally {
      setLoading(false);
    }
  };

  // 4. Verify OTP and Submit Petition
  const handleVerifyAndSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    if (otp.length !== 6) {
      setErrorMessage(tamil ? "சரியான 6 இலக்கக் குறியீட்டை உள்ளிடவும்." : "Please enter a valid 6-digit OTP.");
      return;
    }

    setLoading(true);
    try {
      // 1. Verify OTP securely on the backend
      const verifyData = await safeApiRequest("/api/otp/verify", {
        email: email.trim(),
        phone: phone.trim() || undefined,
        otp: otp.trim(),
        purpose: "submit_petition"
      });

      const token = verifyData.verificationToken;
      setVerificationToken(token);

      // 2. Submit petition with security verification token
      const finalDepartment = department === "Others" && otherDepartmentText.trim()
        ? `Others (${otherDepartmentText.trim()})`
        : department;

      const submitData = await safeApiRequest("/api/petitions/submit", {
        verificationToken: token,
        email: email.trim(),
        phone: phone.trim() || undefined,
        name: petitionerName,
        subject: issue,
        department: finalDepartment,
        category: finalDepartment,
        details,
        constituency,
        attachment: attachedFile ? {
          name: attachedFile.name,
          type: attachedFile.type,
          data: attachedFile.data
        } : null,
        voiceAttachment: voiceNote ? {
          name: voiceNote.name,
          type: voiceNote.type,
          data: voiceNote.data
        } : null
      });

      setPetitionRef(submitData.referenceNo);
      setAttachedFile(null);
      setVoiceNote(null);
      setPortalStage("submitted");
      setSuccessMessage(copy.petitionSaved);
    } catch (err) {
      setErrorMessage(err.message);
    } finally {
      setLoading(false);
    }
  };

  // 5. Send OTP for Tracking
  const handleSendTrackOtp = async (event) => {
    event.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    const cleanRef = sanitizeRefNo(petitionRef);
    if (!cleanRef) {
      setErrorMessage(tamil ? "மனுவின் குறிப்பு எண்ணை உள்ளிடவும்." : "Please enter the petition reference number.");
      return;
    }
    if (!isValidEmail(email)) {
      setErrorMessage(tamil ? "பதிவுசெய்த மின்னஞ்சல் முகவரியை உள்ளிடவும்." : "Please enter the registered email address.");
      return;
    }

    setPetitionRef(cleanRef);
    setLoading(true);
    try {
      const data = await safeApiRequest("/api/otp/send", {
        email: email.trim(),
        purpose: "track_petition",
        referenceNo: cleanRef
      });

      setPortalStage("track-otp");
      setCooldown(data.cooldownSeconds || 60);
      setSuccessMessage(data.message);
      setOtp("");
    } catch (err) {
      setErrorMessage(err.message);
    } finally {
      setLoading(false);
    }
  };

  // 6. Verify OTP and View Track Result
  const handleVerifyAndTrack = async (event) => {
    event.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    if (otp.length !== 6) {
      setErrorMessage(tamil ? "சரியான 6 இலக்கக் குறியீட்டை உள்ளிடவும்." : "Please enter a valid 6-digit OTP.");
      return;
    }

    const cleanRef = sanitizeRefNo(petitionRef);
    setPetitionRef(cleanRef);
    setLoading(true);
    try {
      // 1. Verify OTP on the backend
      const verifyData = await safeApiRequest("/api/otp/verify", {
        email: email.trim(),
        otp: otp.trim(),
        purpose: "track_petition",
        referenceNo: cleanRef
      });

      const token = verifyData.verificationToken;
      setVerificationToken(token);

      // 2. Fetch verified petition status and status timeline history
      const trackData = await safeApiRequest("/api/petitions/track", {
        verificationToken: token,
        referenceNo: cleanRef,
        email: email.trim()
      });

      setPetitionResult(trackData.petition);
      setPortalStage("track-result");
    } catch (err) {
      setErrorMessage(err.message);
    } finally {
      setLoading(false);
    }
  };

  // 7. Resend OTP with cooldown timer
  const handleResendOtp = async (purpose) => {
    if (cooldown > 0 || loading) return;
    setErrorMessage("");
    setSuccessMessage("");
    setLoading(true);
    try {
      const cleanRef = sanitizeRefNo(petitionRef);
      const data = await safeApiRequest("/api/otp/send", {
        email: email.trim(),
        phone: phone.trim() || undefined,
        purpose,
        referenceNo: purpose === "track_petition" ? cleanRef : undefined
      });
      setCooldown(data.cooldownSeconds || 60);
      setSuccessMessage(data.message || (tamil ? "புதிய சரிபார்ப்புக் குறியீடு அனுப்பப்பட்டது." : "New verification code sent."));
      setOtp("");
    } catch (err) {
      setErrorMessage(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCopyReference = (refText) => {
    if (!refText) return;
    navigator.clipboard?.writeText(refText).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  return <main lang={tamil ? "ta" : "en"}>
    {/* Dynamic Glowing Gold/Maroon Reading Progress Bar */}
    <div className="scroll-progress-bar" style={{ width: `${scrollProgress}%` }} aria-hidden="true" />

    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <a className="brand" href="#home" aria-label={copy.homeLabel}><img className="brand-symbol" src="/hero-thalaivar.png" alt={tamil ? "கழகத் தலைவர் சின்னம்" : "Party Leader Emblem"} /><span className="brand-name">{tamil ? "CTR. நிர்மல் குமார்" : "CTR. NIRMAL KUMAR"}<small>{copy.brandSubtitle}</small></span></a>
      <nav className={menuOpen ? "navigation is-open" : "navigation"} aria-label={copy.navigationLabel}>
        <div className="nav-links">
          {nav.map(([label, href]) => href ? (
            <a
              href={href}
              key={href}
              onClick={(e) => {
                setMenuOpen(false);
                const target = document.querySelector(href);
                if (target) {
                  e.preventDefault();
                  target.scrollIntoView({ behavior: "smooth" });
                }
              }}
            >
              {label}
            </a>
          ) : (
            <button
              className="navigation-action"
              key={label}
              onClick={() => {
                setMenuOpen(false);
                openPortal("login");
              }}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="nav-actions">
          <button
            className="header-portal"
            onClick={() => {
              setMenuOpen(false);
              openPortal("login");
            }}
          >
            {copy.login} <ArrowUpRight size={15} />
          </button>
          <a
            className="header-cta"
            href="#connect"
            onClick={(e) => {
              setMenuOpen(false);
              const target = document.querySelector("#connect");
              if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: "smooth" });
              }
            }}
          >
            {copy.getInTouch} <ArrowUpRight size={15} />
          </a>
        </div>
      </nav>
      <div className="header-actions">
        <div className="language-switch" aria-label={copy.languageLabel}>
          <button className={!tamil ? "selected" : ""} onClick={() => setLanguage("EN")}>EN</button>
          <span />
          <button className={tamil ? "selected" : ""} onClick={() => setLanguage("தமிழ்")}>தமிழ்</button>
        </div>
        <button
          className="menu-button"
          aria-label={menuOpen ? (tamil ? "வழிசெலுத்தலை மூடவும்" : "Close navigation") : (tamil ? "வழிசெலுத்தலைத் திறக்கவும்" : "Open navigation")}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>

    <section className="hero" id="home">
      <div className="hero-texture" />
      <div className="hero-copy"><div className="overline"><span /> {copy.government} <span /></div>
        <h1>{copy.heroTop}<br /><i>{copy.heroBottom}</i></h1>
        <p className="hero-role">{copy.ministerRole}<br /><strong>{credentials}</strong><br />{copy.constituencyRole}</p>
        <p className="hero-intro">{copy.heroIntro}</p>
        <div className="hero-actions">
          <button className="button button-gold" onClick={() => openPortal("submit")}>{copy.submit} <ArrowRight size={16} /></button>
          <button className="button button-ghost" onClick={() => openPortal("track")}>{copy.track} <ArrowUpRight size={16} /></button>
          <a
            className="hero-about-link"
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            {copy.meet} <ArrowDown size={14} />
          </a>
        </div>
        <div className="hero-caption"><span className="caption-rule" /> {copy.values}</div>
      </div>
      <div className="hero-portrait-wrap"><div className="portrait-halo" /><img src={`${media}07/ctr-nirmal-kumar-cm-joseph-vijay.png`} className="hero-portrait" alt={tamil ? "தமிழ்நாடு முதலமைச்சருடன் CTR. நிர்மல் குமார்" : "CTR Nirmal Kumar with the Chief Minister of Tamil Nadu"} /><div className="portrait-label"><span>{tamil ? "மாண்புமிகு அமைச்சர்" : "HON’BLE MINISTER"}</span><strong>{tamil ? "CTR. நிர்மல் குமார்" : "CTR. NIRMAL KUMAR"}</strong><small>{tamil ? <>எரிசக்தி வளங்கள் மற்றும் சட்டத்துறை அமைச்சர்<br />தமிழ்நாடு அரசு</> : <>MINISTER FOR ENERGY RESOURCES & LAW<br />GOVERNMENT OF TAMIL NADU</>}</small></div></div>
    </section>

    <section className="mandate-strip" aria-label={tamil ? "பொது பொறுப்புகள்" : "Public roles"}>
      <div><span className="strip-icon"><Landmark size={18} /></span><p><small>{copy.roleGovernment}</small><strong>{copy.minister}</strong></p></div><span className="strip-separator" />
      <div><span className="strip-icon"><BriefcaseBusiness size={18} /></span><p><small>{copy.legislature}</small><strong>{copy.constituency}</strong></p></div><span className="strip-separator" />
      <div><span className="strip-icon"><Sun size={18} /></span><p><small>{copy.party}</small><strong>{copy.jointSecretary}</strong></p></div>
    </section>

    <section className="about-section section-pad" id="about">
      <div className="section-watermark-bg" aria-hidden="true">{tamil ? "அறிமுகம்" : "ABOUT CTR"}</div>
      <div className="about-image-column"><span className="section-index">{copy.aboutIndex}</span><div className="about-image-frame"><img src={`${media}07/ctr-nirmal-kumar-tvk-2-1024x683.jpg`} alt={copy.imageAlt.replace("சி.டி.ஆர்.", "CTR.")} loading="lazy" /><span className="image-stamp">{copy.peopleFirst}</span></div><span className="image-note">{copy.imageNote}</span></div>
      <div className="about-copy"><span className="eyebrow">{copy.aboutEyebrow}</span><h2>{copy.aboutTop}<br /><em>{copy.aboutBottom}</em></h2><p className="lead">{copy.aboutLead.replace("சி.டி.ஆர்.", "CTR.").replace("C.T.R.", "CTR.")}</p><p>{copy.aboutBody}</p>
        <div className="education-block"><div className="education-heading"><GraduationCap size={19} /><span>{copy.education}</span></div><div className="education-items"><div><strong>B.E.</strong><span>{tamil ? "கணினி அறிவியலில் இளங்கலைப் பட்டம்" : "Bachelor’s Degree in Computer Science"}</span></div><div><strong>LL.B.</strong><span>{tamil ? "சட்டத்தில் இளங்கலைப் பட்டம்" : "Bachelor’s Degree in Law"}</span></div><div><strong>M.A.</strong><span>{tamil ? "குற்றவியல் மற்றும் காவல் நிர்வாகம்" : "Criminology and Police Administration"}</span></div></div></div>
      </div>
    </section>

    <section className="portfolio-section section-pad" id="portfolio">
      <div className="section-watermark-bg" aria-hidden="true">{tamil ? "முக்கிய பணிகள்" : "PORTFOLIO"}</div>
      <div className="section-heading"><div><span className="eyebrow">{tamil ? "முக்கிய பொறுப்புகள்" : "Key Responsibilities"}</span><h2>{copy.workTop}<br /><em>{copy.workBottom}</em></h2></div><p>{tamil ? "எரிசக்தி வளங்கள் மற்றும் சட்டத்துறை அமைச்சராக, தமிழ்நாட்டின் எரிசக்தித் துறையை வலுப்படுத்துதல், புதுப்பிக்கத்தக்க எரிசக்தி வளர்ச்சிக்கு ஆதரவு அளித்தல், நம்பகமான மின்சாரக் கட்டமைப்பை உறுதிசெய்தல் மற்றும் திறமையான சட்டம், நீதித்துறைக்குப் பங்களித்தல் ஆகியவற்றில் CTR. நிர்மல் குமார் உறுதியுடன் செயல்படுகிறார்." : "As Minister for Energy Resources and Law, CTR. Nirmal Kumar is committed to strengthening Tamil Nadu’s energy sector, supporting renewable energy development, ensuring reliable power infrastructure, and contributing to an effective legal and justice system."}</p></div>
      <div className="portfolio-grid"><article className="portfolio-card energy-card"><span className="card-number">01</span><Sun size={28} strokeWidth={1.5} /><h3>{copy.energy}</h3><p>{copy.energyText}</p><span className="card-bottom">{copy.energyCaption}</span></article>
        <article className="portfolio-card law-card"><span className="card-number">02</span><Scale size={28} strokeWidth={1.5} /><h3>{copy.law}</h3><p>{copy.lawText}</p><span className="card-bottom">{copy.lawCaption}</span></article>
        <div className="quote-card"><span className="quote-mark">“</span><blockquote>{copy.quote}</blockquote><span className="quote-credit">{copy.quoteCaption}</span></div>
      </div><p className="portfolio-closing">{tamil ? "வலுவான, நிலையான மற்றும் நீதியான தமிழ்நாட்டை உருவாக்குதல்." : "Building a stronger, sustainable and just Tamil Nadu."}</p>
    </section>

    {/* Dedicated MLA Office Showcase Section (Namma Aadhav style) */}
    <MlaOfficeSection tamil={tamil} />

    {/* Full Thiruparankundram Constituency Ward Boundary & Infrastructure Map */}
    <ConstituencyMap tamil={tamil} />

    <section className="news-section section-pad" id="news">
      <div className="section-watermark-bg" aria-hidden="true">{tamil ? "செய்திகள்" : "DISPATCHES"}</div>
      <div className="section-heading news-heading"><div><span className="eyebrow">{copy.newsEyebrow}</span><h2>{copy.newsTitle} <em>{copy.newsBottom}</em></h2></div><span className="section-badge-pill">{tamil ? "செய்திப் பதிவுகள்" : "Official Updates"}</span></div>
      <div className="news-grid">{stories.map((item, index) => {
        return (
          <article
            className="news-card news-card-featured"
            key={item.title}
            onClick={() => {
              setActiveNews(item);
              setSelectedNewsPhoto(item.image);
            }}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setActiveNews(item);
                setSelectedNewsPhoto(item.image);
              }
            }}
            aria-label={tamil ? `${item.tamil} - முழு விவரம் வாசிக்க கிளிக் செய்க` : `${item.title} - Click to read full article`}
          >
            <div className={`news-image${item.portrait ? " news-image-portrait" : ""}`}>
              <img src={item.image} alt={tamil ? item.altTamil : item.alt} loading="lazy" decoding="async" />
              <span className="news-number">{index < 9 ? `0${index + 1}` : index + 1}</span>
              <div className="news-image-overlay-pill">
                <span>{tamil ? "முழு செய்தி வாசிக்க" : "Read Article"} <ArrowUpRight size={13} /></span>
              </div>
            </div>
            <div className="news-meta">
              <span>{tamil ? item.dateTamil : item.date}</span>
              <span>{tamil ? item.categoryTamil ?? copy.publicUpdate : item.category ?? copy.publicUpdate}</span>
            </div>
            <h3 className="news-card-title">{tamil ? item.tamil : item.title}</h3>
            <div className="news-card-footer">
              <span className="news-read-action">
                <span>{tamil ? "முழு விவரம்" : "Read Full Story"}</span>
                <ArrowUpRight size={14} />
              </span>
              {item.caption && (
                <span className="news-card-caption-tag">{tamil ? item.captionTamil : item.caption}</span>
              )}
            </div>
          </article>
        );
      })}</div>
    </section>

    <section className="videos-section section-pad" id="videos">
      <div className="section-watermark-bg" aria-hidden="true">{tamil ? "காணொளிகள்" : "VIDEOS"}</div>
      <div className="section-heading videos-heading">
        <div>
          <span className="eyebrow">{copy.videosEyebrow}</span>
          <h2>{copy.videosTitle} <em>{copy.videosBottom}</em></h2>
        </div>
        <span className="section-badge-pill videos-badge-pill">{copy.videosBadge}</span>
      </div>
      <div className="videos-grid">
        {officialVideos.map((vid, idx) => (
          <article
            key={vid.id}
            className="video-card"
            onClick={() => setActiveVideo(vid)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setActiveVideo(vid); } }}
            aria-label={tamil ? `${vid.tamil} - காணொளியை இயக்க கிளிக் செய்க` : `${vid.title} - Click to play video`}
          >
            <div className="video-card-thumb-wrap">
              {vid.thumbnail ? (
                <img src={vid.thumbnail} alt={tamil ? vid.tamil : vid.title} loading="lazy" decoding="async" />
              ) : (
                <video
                  src={`${vid.videoUrl}#t=0.5`}
                  muted
                  playsInline
                  preload="metadata"
                  aria-hidden="true"
                />
              )}
              <div className="video-card-overlay">
                <div className="video-card-play-btn" aria-label={copy.playVideo}>
                  <Play size={26} fill="currentColor" strokeWidth={0} />
                </div>
              </div>
              <span className="video-card-duration">{vid.duration}</span>
              <span className="video-card-index">0{idx + 1}</span>
            </div>
            <div className="video-card-content">
              <div className="video-card-meta">
                <span className="video-card-date">{tamil ? vid.dateTamil : vid.date}</span>
                <span className="video-card-category">{tamil ? vid.categoryTamil : vid.category}</span>
              </div>
              <h3 className="video-card-title">{tamil ? vid.tamil : vid.title}</h3>
              <p className="video-card-desc">{tamil ? vid.descriptionTamil : vid.description}</p>
              <div className="video-card-footer">
                <span className="video-card-play-action">
                  <Play size={14} fill="currentColor" strokeWidth={0} />
                  <span>{copy.watchVideo}</span>
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>

    <section className="gallery-section" id="gallery">
      <div className="section-watermark-bg" aria-hidden="true">{tamil ? "தருணங்கள்" : "MOMENTS"}</div>
      <div className="gallery-heading section-pad"><div><span className="eyebrow">{copy.galleryEyebrow}</span><h2>{copy.galleryTitle} <em>{copy.galleryBottom}</em></h2></div><span className="gallery-badge-pill">{tamil ? "புகைப்பட ஆவணம்" : "Visual Moments"}</span></div>
      <div className="gallery-grid">{gallery.map((image, index) => {
        const photoSrc = getPhotoUrl(image);
        const photoNum = index < 9 ? `0${index + 1}` : `${index + 1}`;
        return (
          <button
            type="button"
            className="gallery-tile"
            key={image}
            onClick={() => setActivePhoto({ src: photoSrc, index: index + 1 })}
            aria-label={tamil ? `புகைப்படம் ${photoNum}ஐ பெரிதாக்கிக் காணவும்` : `View photograph ${photoNum}`}
          >
            <img src={photoSrc} alt={tamil ? `CTR. நிர்மல் குமார், பொதுச் சேவைத் தருணம் ${photoNum}` : `CTR Nirmal Kumar, public service moment ${photoNum}`} loading="lazy" decoding="async" />
            <span>{photoNum} <ArrowUpRight size={15} /></span>
          </button>
        );
      })}</div>
    </section>

    <section className="connect-section section-pad" id="connect">
      <div className="section-watermark-bg" aria-hidden="true">{tamil ? "தொடர்பு" : "CONNECT"}</div>
      <div className="connect-header">
        <span className="eyebrow">{copy.connectEyebrow}</span>
        <h2>{copy.connectTop} <em>{copy.connectBottom}</em></h2>
        <p>{copy.connectText}</p>
      </div>

      <div className="social-cards-container">
        {/* Official Profiles */}
        <div className="social-cards-grid">
          {mainSocialCards.map((card, idx) => (
            <div className="social-media-card" key={idx}>
              <div className="social-card-icon-wrap">
                {card.icon}
              </div>
              <h3 className="social-card-platform">{card.platform}</h3>
              <p className="social-card-handle">{card.handle}</p>
              <a
                href={card.url}
                target="_blank"
                rel="noreferrer"
                className="social-card-btn"
              >
                <span>{tamil ? "பின்தொடர" : "Follow"}</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          ))}
        </div>

        {/* MLA Office Direct Contact & Public Notice */}
        <div className="connect-office-card">
          <div className="connect-office-header">
            <span className="connect-office-kicker">
              {tamil ? "அலுவலகம் · தொடர்புக்கு" : "OFFICE CONTACT"}
            </span>
            <div className="connect-office-links">
              <a href="tel:8015664603" className="connect-office-pill">
                <Phone size={15} />
                <span>Ph: 80156 64603</span>
              </a>
              <a href="mailto:tpkmlactr@gmail.com" className="connect-office-pill">
                <Mail size={15} />
                <span>Mail: tpkmlactr@gmail.com</span>
              </a>
            </div>
          </div>

          <div className="connect-public-notice" role="note">
            <strong>
              {tamil ? "📢 பொது மக்கள் கவனத்திற்கு:" : "📢 Attention Public:"}
            </strong>
            <span>
              {tamil
                ? " தாங்கள் அளிக்கும் மனுவில் தங்களின் பெயர், தொலைபேசி எண் மற்றும் முகவரியை குறிப்பிடவும்."
                : " Please mention your Name, Phone Number, and Address in the petition you submit."}
            </span>
          </div>
        </div>
      </div>
    </section>
    <footer className="site-footer">
      <a className="footer-brand" href="#home">
        <img className="brand-symbol footer-symbol" src="/hero-thalaivar.png" alt="" />
        <span className="footer-identity">
          <strong>{tamil ? "நிர்மல் குமார்" : "NIRMAL KUMAR"}</strong>
          <small>B.E. · LL.B. · M.A.</small>
          <small>{tamil ? "திருப்பரங்குன்றம் சட்டமன்ற உறுப்பினர்" : "MLA · THIRUPARANKUNDRAM"}</small>
        </span>
      </a>
      <span>{copy.footerRole}</span>
      <a href="#home" aria-label={copy.backToTop} onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
        {copy.backToTop} <ChevronDown size={14} />
      </a>
    </footer>

    {portalIntent && <div className="portal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) closePortal(); }}>
      <section className="portal-dialog" role="dialog" aria-modal="true" aria-labelledby="portal-title">
        <button className="portal-close" onClick={closePortal} aria-label={copy.closePortal}><X size={19} /></button>
        <div className="portal-header-brand">
          <img className="portal-mark-image" src="/hero-thalaivar.png" alt="" />
          <span className="portal-party-name">தமிழக வெற்றிக் கழகம்</span>
        </div>
        <span className="portal-kicker">{copy.portalKicker}</span>

        {errorMessage && <div className="portal-alert-error" role="alert"><AlertCircle size={14} style={{ display: 'inline', marginRight: 6, verticalAlign: '-2px' }} />{errorMessage}</div>}
        {successMessage && <div className="portal-alert-success" role="status"><Check size={14} style={{ display: 'inline', marginRight: 6, verticalAlign: '-2px' }} />{successMessage}</div>}

        {/* 0. CITIZEN LOGIN (EMAIL OTP) */}
        {portalStage === "login" && <form className="portal-form" onSubmit={handleSendLoginOtp}>
          <h2 id="portal-title">{copy.loginTitle}</h2>
          <p>{copy.loginText}</p>

          <label htmlFor="portal-login-email">{copy.emailLabel} *</label>
          <input
            id="portal-login-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder={copy.emailPlaceholder}
          />

          <button className="portal-submit" type="submit" disabled={loading || !email.trim()}>
            {loading ? <><span className="portal-spinner" /> {copy.sendingOtp}</> : <><Mail size={16} /> {copy.sendLoginOtp}</>}
          </button>
          <small className="portal-preview-note">{copy.gmailSmtpNote}</small>
        </form>}

        {/* 0B. LOGIN OTP VERIFICATION */}
        {portalStage === "login-otp" && <form className="portal-form" onSubmit={handleVerifyLogin}>
          <h2 id="portal-title">{copy.otpTitle}</h2>
          <p>{copy.otpText}<strong>{email}</strong>.</p>

          <label htmlFor="portal-otp-login">{copy.otpLabel} *</label>
          <input
            className="otp-input"
            id="portal-otp-login"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength="6"
            placeholder="000000"
            value={otp}
            onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
            required
            pattern="[0-9]{6}"
          />

          <button className="portal-submit" type="submit" disabled={loading || otp.length !== 6}>
            {loading ? <><span className="portal-spinner" /> {copy.verifying}</> : <><KeyRound size={16} /> {copy.verifyAndLogin}</>}
          </button>

          <div className="portal-resend-row">
            <button
              type="button"
              className="portal-text-button"
              disabled={cooldown > 0 || loading}
              onClick={() => handleResendOtp("login")}
            >
              {cooldown > 0 ? `${copy.resendIn}${cooldown}s` : copy.resendOtp}
            </button>
            <button
              type="button"
              className="portal-text-button"
              onClick={() => { setPortalStage("login"); setErrorMessage(""); setSuccessMessage(""); }}
            >
              {copy.changeEmail}
            </button>
          </div>
        </form>}

        {/* 1. SUBMIT PETITION FORM (WITH EMAIL OTP INPUT) */}
        {portalStage === "petition" && <form className="portal-form" onSubmit={handleSendSubmitOtp}>
          <h2 id="portal-title">{copy.petitionTitle}</h2>
          <p>{copy.petitionText}</p>

          <label htmlFor="petitioner-name">{copy.petitionerName} *</label>
          <input
            id="petitioner-name"
            value={petitionerName}
            onChange={(e) => setPetitionerName(e.target.value)}
            required
            maxLength="100"
            placeholder={copy.namePlaceholder}
          />

          <label htmlFor="portal-email">{copy.emailLabel} *</label>
          <input
            id="portal-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder={copy.emailPlaceholder}
          />

          <label htmlFor="portal-phone">{copy.mobileLabel}</label>
          <div className="phone-input">
            <span className="portal-phone-prefix">+91</span>
            <input
              id="portal-phone"
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              maxLength="10"
              placeholder="9876543210 (optional)"
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
            />
          </div>

          <label htmlFor="petition-department">{copy.departmentLabel} *</label>
          <select
            id="petition-department"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            required
          >
            {PETITION_DEPARTMENTS.map((dept) => (
              <option key={dept.key} value={dept.key}>
                {tamil ? dept.ta : dept.en}
              </option>
            ))}
          </select>

          {department === "Others" && (
            <input
              type="text"
              value={otherDepartmentText}
              onChange={(e) => setOtherDepartmentText(e.target.value)}
              placeholder={tamil ? "துறையின் பெயரை உள்ளிடவும் (எ.கா: விவசாயம், மீன்வளம்...)" : "Specify department (e.g. Agriculture, Fisheries...)"}
              maxLength="80"
              style={{ marginTop: "-8px", marginBottom: "18px" }}
              autoFocus
            />
          )}

          <label htmlFor="petition-issue">{copy.subject} *</label>
          <input
            id="petition-issue"
            value={issue}
            onChange={(e) => setIssue(e.target.value)}
            required
            maxLength="100"
            placeholder={copy.subjectPlaceholder}
          />

          <label htmlFor="petition-details">{copy.details} *</label>
          <textarea
            id="petition-details"
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            required
            rows="4"
            maxLength="1000"
            placeholder={copy.detailsPlaceholder}
          />

          {/* WhatsApp Voice Grievance & File Attachment Section */}
          <div className="portal-voice-attachment-container">
            {/* 1. WHATSAPP VOICE RECORDING SECTION */}
            {!voiceNote && !isRecording && (
              <div className="portal-voice-record-card">
                <div className="portal-voice-record-header">
                  <div className="portal-voice-record-title">
                    <Mic size={18} className="portal-wa-mic-icon" />
                    <span>{copy.voiceRecordLabel}</span>
                  </div>
                  <span className="portal-voice-badge">{tamil ? "குரல் பதிவு" : "Voice Note"}</span>
                </div>
                <p className="portal-voice-record-hint">{copy.voiceRecordHint}</p>

                {recordingError && (
                  <div className="portal-voice-error-msg">
                    <AlertTriangle size={14} style={{ marginRight: 6, flexShrink: 0 }} />
                    <span>{recordingError}</span>
                  </div>
                )}

                <button
                  type="button"
                  className="portal-voice-start-btn"
                  onClick={startVoiceRecording}
                >
                  <span className="portal-voice-mic-circle">
                    <Mic size={18} />
                  </span>
                  <span className="portal-voice-btn-text">{copy.voiceStartRecord}</span>
                </button>
              </div>
            )}

            {/* Active WhatsApp Recording Bar */}
            {isRecording && (
              <div className="portal-voice-recording-active">
                <div className="portal-wa-rec-left">
                  <span className="portal-wa-rec-pulse-dot" />
                  <span className="portal-wa-rec-timer">{formatAudioTime(recordingSeconds)}</span>
                </div>

                <div className="portal-wa-live-soundwave">
                  <span className="wa-bar" style={{ animationDelay: "0ms" }} />
                  <span className="wa-bar" style={{ animationDelay: "150ms" }} />
                  <span className="wa-bar" style={{ animationDelay: "300ms" }} />
                  <span className="wa-bar" style={{ animationDelay: "450ms" }} />
                  <span className="wa-bar" style={{ animationDelay: "200ms" }} />
                  <span className="wa-bar" style={{ animationDelay: "350ms" }} />
                  <span className="wa-bar" style={{ animationDelay: "100ms" }} />
                  <span className="wa-bar" style={{ animationDelay: "250ms" }} />
                </div>

                <div className="portal-wa-rec-actions">
                  <button
                    type="button"
                    className="portal-wa-cancel-btn"
                    onClick={cancelVoiceRecording}
                    title={copy.voiceCancel}
                  >
                    <Trash2 size={15} />
                    <span>{copy.voiceCancel}</span>
                  </button>
                  <button
                    type="button"
                    className="portal-wa-stop-btn"
                    onClick={stopVoiceRecording}
                    title={copy.voiceDone}
                  >
                    <Square size={13} style={{ fill: "currentColor" }} />
                    <span>{copy.voiceDone}</span>
                  </button>
                </div>
              </div>
            )}

            {/* If WhatsApp Voice Note Recorded: Voice Note Player Card */}
            {voiceNote && (
              <div className="portal-voice-player-card">
                <audio
                  ref={voiceAudioRef}
                  src={voiceNote.data}
                  preload="metadata"
                  onTimeUpdate={() => {
                    if (voiceAudioRef.current) {
                      setVoiceCurrentTime(voiceAudioRef.current.currentTime);
                    }
                  }}
                  onLoadedMetadata={() => {
                    if (voiceAudioRef.current && voiceAudioRef.current.duration && !isNaN(voiceAudioRef.current.duration)) {
                      setVoiceTotalDuration(voiceAudioRef.current.duration);
                    } else if (voiceNote.duration) {
                      setVoiceTotalDuration(voiceNote.duration);
                    }
                  }}
                  onEnded={() => {
                    setVoiceIsPlaying(false);
                    setVoiceCurrentTime(0);
                  }}
                />
                <div className="portal-voice-card-top">
                  <div className="portal-voice-tag-group">
                    <span className="portal-voice-wa-tag">
                      <Mic size={13} style={{ marginRight: 4 }} />
                      {copy.voiceNoteAttached}
                    </span>
                    <span className="portal-voice-filename">{voiceNote.name}</span>
                  </div>
                  <button
                    type="button"
                    className="portal-voice-discard-btn"
                    onClick={handleRemoveVoiceNote}
                    title={copy.voiceReRecord}
                  >
                    <Trash2 size={13} />
                    <span>{copy.voiceReRecord}</span>
                  </button>
                </div>

                <div className="portal-voice-player-body">
                  <button
                    type="button"
                    className="portal-voice-play-pause-btn"
                    onClick={toggleVoicePlayback}
                    aria-label={voiceIsPlaying ? "Pause" : "Play"}
                  >
                    {voiceIsPlaying ? <Pause size={18} /> : <Play size={18} style={{ marginLeft: 2 }} />}
                  </button>

                  <div className="portal-voice-waveform-area">
                    <div className="portal-wa-waveform">
                      {WAVE_BARS.map((height, idx) => {
                        const totalBars = WAVE_BARS.length;
                        const barThreshold = (idx / totalBars) * 100;
                        const currentPercent = (voiceTotalDuration > 0 ? (voiceCurrentTime / voiceTotalDuration) : 0) * 100;
                        const isPlayed = currentPercent >= barThreshold;
                        return (
                          <span
                            key={idx}
                            className={`portal-wa-bar ${isPlayed ? "is-played" : ""}`}
                            style={{ height: `${height}px` }}
                          />
                        );
                      })}
                    </div>
                    <div className="portal-voice-time-row">
                      <span>{formatAudioTime(voiceCurrentTime)}</span>
                      <span>{formatAudioTime(voiceTotalDuration || voiceNote.duration || 0)}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="portal-voice-speed-pill"
                    onClick={handleVoiceSpeedToggle}
                    title={copy.voicePlaybackSpeed}
                  >
                    {voiceSpeed}x
                  </button>
                </div>
              </div>
            )}

            {/* 2. SUPPORTING DOCUMENT / PHOTO / VIDEO UPLOAD SECTION (ALWAYS AVAILABLE!) */}
            <div className="portal-upload-container" style={{ marginTop: 14 }}>
              <span className="portal-upload-label">
                <Paperclip size={13} style={{ verticalAlign: "-2px", marginRight: 4 }} />
                {copy.attachDocument}
              </span>

              {!attachedFile ? (
                <label className="portal-upload-box" htmlFor="portal-file-input">
                  <input
                    id="portal-file-input"
                    type="file"
                    className="portal-file-hidden"
                    onChange={handleFileChange}
                    accept=".pdf,.jpg,.jpeg,.png,.webp,.doc,.docx,.mp4,.mov,.webm,.3gp,.avi,.mkv,video/*,image/*"
                  />
                  <UploadCloud size={22} className="portal-upload-icon" />
                  <span className="portal-upload-main-text">{copy.uploadClickText}</span>
                  <span className="portal-upload-sub-text">{copy.uploadFormats}</span>
                </label>
              ) : (
                <div className="portal-upload-preview-wrapper">
                  <div className="portal-upload-preview">
                    <div className="portal-preview-info">
                      {isVideoAttachment(attachedFile.name, attachedFile.type) ? (
                        <Video size={18} className="portal-preview-icon portal-icon-video" />
                      ) : (
                        <FileText size={18} className="portal-preview-icon" />
                      )}
                      <div className="portal-preview-meta">
                        <span className="portal-preview-filename" title={attachedFile.name}>{attachedFile.name}</span>
                        <span className="portal-preview-size">
                          {attachedFile.size > 1024 * 1024
                            ? `${(attachedFile.size / (1024 * 1024)).toFixed(2)} MB`
                            : `${(attachedFile.size / 1024).toFixed(1)} KB`}
                        </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="portal-upload-remove-btn"
                      onClick={handleRemoveFile}
                      title={copy.removeAttachment}
                    >
                      <X size={14} />
                      <span>{copy.removeAttachment}</span>
                    </button>
                  </div>
                  {isVideoAttachment(attachedFile.name, attachedFile.type) && attachedFile.data && (
                    <div className="portal-video-container">
                      <video
                        controls
                        src={attachedFile.data}
                        className="portal-video-player"
                        preload="metadata"
                      />
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          <button
            className="portal-submit"
            type="submit"
            disabled={loading || !email.trim() || (!voiceNote && !attachedFile && (!issue.trim() || !details.trim()))}
          >
            {loading ? <><span className="portal-spinner" /> {copy.sendingOtp}</> : <><Mail size={16} /> {copy.sendOtp} <ArrowRight size={16} /></>}
          </button>
          <small className="portal-preview-note">{copy.gmailSmtpNote}</small>
        </form>}

        {/* 2. OTP VERIFICATION FOR SUBMISSION */}
        {portalStage === "otp" && <form className="portal-form" onSubmit={handleVerifyAndSubmit}>
          <h2 id="portal-title">{copy.otpTitle}</h2>
          <p>{copy.otpText}<strong>{email}</strong>.</p>

          {voiceNote && (
            <div className="portal-attached-tag portal-attached-voice-tag" style={{ background: "#f0fdf4", borderColor: "#86efac", color: "#166534" }}>
              <Mic size={13} style={{ color: "#00a884", flexShrink: 0 }} />
              <span>
                {copy.voiceNoteAttached}: <strong>{voiceNote.name}</strong>
              </span>
            </div>
          )}

          {attachedFile && (
            <div className="portal-attached-tag">
              {isVideoAttachment(attachedFile.name, attachedFile.type) ? (
                <Video size={13} style={{ color: "#78221e", flexShrink: 0 }} />
              ) : (
                <Paperclip size={13} style={{ flexShrink: 0 }} />
              )}
              <span>
                {copy.attachedBadge} <strong>{attachedFile.name}</strong> (
                {attachedFile.size > 1024 * 1024
                  ? `${(attachedFile.size / (1024 * 1024)).toFixed(2)} MB`
                  : `${(attachedFile.size / 1024).toFixed(1)} KB`})
              </span>
            </div>
          )}

          <label htmlFor="portal-otp">{copy.otpLabel} *</label>
          <input
            className="otp-input"
            id="portal-otp"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength="6"
            placeholder="000000"
            value={otp}
            onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
            required
            pattern="[0-9]{6}"
          />

          <button className="portal-submit" type="submit" disabled={loading || otp.length !== 6}>
            {loading ? <><span className="portal-spinner" /> {copy.submitting}</> : <>{copy.verifyAndSubmit} <ArrowRight size={16} /></>}
          </button>

          <div className="portal-resend-row">
            <button
              type="button"
              className="portal-text-button"
              disabled={cooldown > 0 || loading}
              onClick={() => handleResendOtp("submit_petition")}
            >
              {cooldown > 0 ? `${copy.resendIn}${cooldown}s` : copy.resendOtp}
            </button>
            <button
              type="button"
              className="portal-text-button"
              onClick={() => { setPortalStage("petition"); setErrorMessage(""); setSuccessMessage(""); }}
            >
              {copy.changeEmail}
            </button>
          </div>
        </form>}

        {/* 3. PETITION SUBMITTED SUCCESS */}
        {portalStage === "submitted" && <div className="portal-form portal-result">
          <span className="portal-status">{copy.databaseRecorded}</span>
          <h2 id="portal-title">{copy.thankYou}</h2>
          <p>{copy.petitionSaved}</p>

          <div className="portal-ref-box">
            <div>
              <small style={{ color: "#796e63", display: "block", fontSize: 10, fontWeight: 700 }}>{copy.reference}</small>
              <span className="portal-ref-number">{petitionRef}</span>
            </div>
            <button
              type="button"
              className="portal-copy-btn"
              onClick={() => handleCopyReference(petitionRef)}
            >
              {copied ? <><Check size={12} color="#1e7e34" /> {copy.copied}</> : <><Copy size={12} /> {copy.copyRef}</>}
            </button>
          </div>

          <button className="portal-submit" onClick={() => {
            setPortalIntent("track");
            setPortalStage("track");
            setErrorMessage("");
            setSuccessMessage("");
          }}>
            {copy.trackThis} <ArrowRight size={16} />
          </button>
          <button className="portal-secondary" onClick={closePortal}>
            {copy.closePortal}
          </button>
        </div>}

        {/* 4. TRACK PETITION FORM (WITH EMAIL VERIFICATION) */}
        {portalStage === "track" && <form className="portal-form" onSubmit={handleSendTrackOtp}>
          <h2 id="portal-title">{copy.trackTitle}</h2>
          <p>{copy.trackText}</p>

          <label htmlFor="petition-reference">{copy.reference} *</label>
          <input
            id="petition-reference"
            value={petitionRef}
            onChange={(e) => {
              const val = e.target.value.toUpperCase();
              const match = val.match(/CTR-\d{4}-\d{6}/);
              if (val.length > 15 && match) {
                setPetitionRef(match[0]);
              } else {
                setPetitionRef(val);
              }
            }}
            onPaste={(e) => {
              const pasted = e.clipboardData ? e.clipboardData.getData("text") : "";
              const match = pasted.match(/CTR-\d{4}-\d{6}/i);
              if (match) {
                e.preventDefault();
                setPetitionRef(match[0].toUpperCase());
              }
            }}
            required
            placeholder="CTR-2610-123456"
          />

          <label htmlFor="portal-track-email">{copy.emailLabel} *</label>
          <input
            id="portal-track-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder={copy.emailPlaceholder}
          />

          <button className="portal-submit" type="submit" disabled={loading || !petitionRef.trim() || !email.trim()}>
            {loading ? <><span className="portal-spinner" /> {copy.sendingOtp}</> : <><Mail size={16} /> {copy.sendOtpToTrack} <ArrowRight size={16} /></>}
          </button>
          <small className="portal-preview-note">{copy.securityVerificationNote}</small>
        </form>}

        {/* 5. TRACK OTP VERIFICATION */}
        {portalStage === "track-otp" && <form className="portal-form" onSubmit={handleVerifyAndTrack}>
          <h2 id="portal-title">{copy.otpTitle}</h2>
          <p>{copy.otpText}<strong>{email}</strong>.</p>

          <label htmlFor="portal-otp-track">{copy.otpLabel} *</label>
          <input
            className="otp-input"
            id="portal-otp-track"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength="6"
            placeholder="000000"
            value={otp}
            onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
            required
            pattern="[0-9]{6}"
          />

          <button className="portal-submit" type="submit" disabled={loading || otp.length !== 6}>
            {loading ? <><span className="portal-spinner" /> {copy.verifying}</> : <>{copy.verifyAndTrack} <ArrowRight size={16} /></>}
          </button>

          <div className="portal-resend-row">
            <button
              type="button"
              className="portal-text-button"
              disabled={cooldown > 0 || loading}
              onClick={() => handleResendOtp("track_petition")}
            >
              {cooldown > 0 ? `${copy.resendIn}${cooldown}s` : copy.resendOtp}
            </button>
            <button
              type="button"
              className="portal-text-button"
              onClick={() => { setPortalStage("track"); setErrorMessage(""); setSuccessMessage(""); }}
            >
              {copy.changeEmail}
            </button>
          </div>
        </form>}

        {/* 6. VERIFIED TRACK RESULT WITH TIMELINE */}
        {portalStage === "track-result" && <div className="portal-form portal-result">
          <span className="portal-status">{copy.petitionStatus}</span>
          <h2 id="portal-title">{petitionResult ? copy.requestReceived : copy.noRecord}</h2>

          {petitionResult ? (
            <>
              <div className="portal-petition-card">
                <div className="portal-card-header">
                  <div>
                    <span style={{ fontSize: 9, color: "#796e63", fontWeight: 700, letterSpacing: ".06em" }}>{copy.reference}</span>
                    <h3 style={{ margin: "2px 0 0", fontSize: 17, color: "#78221e", fontFamily: "var(--serif)" }}>{petitionResult.referenceNo}</h3>
                  </div>
                  <span className={`portal-status-badge status-${petitionResult.status ? petitionResult.status.toLowerCase().replace(/\s+/g, '') : 'received'}`}>
                    {tamil
                      ? (petitionResult.status === "Received" ? "பெறப்பட்டது" : petitionResult.status === "Under Review" ? "பரிசீலனையில் உள்ளது" : petitionResult.status === "In Progress" ? "நடவடிக்கை" : petitionResult.status === "Resolved" ? "தீர்வு" : petitionResult.status)
                      : petitionResult.status}
                  </span>
                </div>

                <div className="portal-field-row">
                  <label>{copy.petitionerName}</label>
                  <span>{petitionResult.petitionerName} {petitionResult.maskedEmail ? `(${petitionResult.maskedEmail})` : ''}</span>
                </div>

                <div className="portal-field-row">
                  <label>{copy.subject}</label>
                  <span>{petitionResult.subject}</span>
                </div>

                {petitionResult.department && (
                  <div className="portal-field-row">
                    <label>{copy.departmentLabel}</label>
                    <span style={{ fontWeight: 600, color: "#8c2024" }}>🏛️ {petitionResult.department}</span>
                  </div>
                )}

                <div className="portal-field-row">
                  <label>{copy.details}</label>
                  <span style={{ color: "#54493e", whiteSpace: "normal", fontSize: 11 }}>{petitionResult.description}</span>
                </div>

                <div className="portal-field-row">
                  <label>{copy.submittedOn}</label>
                  <span style={{ color: "#796e63", fontSize: 11 }}>{new Date(petitionResult.createdAt).toLocaleDateString(tamil ? "ta-IN" : "en-IN", { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
                </div>

                {/* 1. Recorded WhatsApp Voice Note (if present) */}
                {(petitionResult.voiceAttachmentName || (isAudioAttachment(petitionResult.attachmentName) && petitionResult.attachmentData)) && (
                  <div className="portal-field-row portal-attachment-field-row">
                    <label>{copy.voiceRecordLabel}</label>
                    <div className="portal-voice-tracking-card" style={{ marginTop: 4 }}>
                      <div className="portal-voice-tracking-header">
                        <Mic size={15} style={{ marginRight: 6, color: "#00a884" }} />
                        <span>{tamil ? "வாட்ஸ்அப் குரல் மனு (WhatsApp Voice Note)" : "Citizen WhatsApp Voice Note"}</span>
                      </div>
                      <audio
                        controls
                        src={petitionResult.voiceAttachmentData || petitionResult.attachmentData}
                        className="portal-voice-tracking-player"
                        preload="metadata"
                        style={{ width: "100%", marginTop: 8 }}
                      />
                      <div style={{ marginTop: 8, textAlign: "right" }}>
                        <a
                          href={petitionResult.voiceAttachmentData || petitionResult.attachmentData}
                          download={petitionResult.voiceAttachmentName || (isAudioAttachment(petitionResult.attachmentName) ? petitionResult.attachmentName : `Voice_${petitionResult.referenceNo}.webm`)}
                          className="portal-download-btn portal-download-voice-btn"
                          style={{ display: "inline-flex" }}
                        >
                          <Download size={13} style={{ marginRight: 4 }} />
                          <span>{tamil ? "குரல் பதிவு பதிவிறக்கம்" : "Download Voice Note"}</span>
                        </a>
                      </div>
                    </div>
                  </div>
                )}

                {/* 2. Uploaded Document / Photo / Video (if present) */}
                {petitionResult.attachmentName && (!isAudioAttachment(petitionResult.attachmentName) || petitionResult.voiceAttachmentName) && (
                  <div className="portal-field-row portal-attachment-field-row">
                    <label>{copy.attachDocument}</label>
                    <div className="portal-attached-download-card">
                      <div className="portal-attached-info">
                        {isVideoAttachment(petitionResult.attachmentName, petitionResult.attachmentType) ? (
                          <Video size={16} className="portal-attached-icon portal-icon-video" />
                        ) : (
                          <FileText size={15} className="portal-attached-icon" />
                        )}
                        <span className="portal-attached-filename" title={petitionResult.attachmentName}>
                          {petitionResult.attachmentName}
                        </span>
                      </div>
                      {petitionResult.attachmentData && (
                        <a
                          href={petitionResult.attachmentData}
                          download={petitionResult.attachmentName}
                          className="portal-download-btn"
                          target="_blank"
                          rel="noreferrer"
                        >
                          <Download size={13} />
                          <span>{copy.viewAttachment}</span>
                        </a>
                      )}
                    </div>

                    {isVideoAttachment(petitionResult.attachmentName, petitionResult.attachmentType) && petitionResult.attachmentData && (
                      <div className="portal-video-container" style={{ marginTop: 8 }}>
                        <video
                          controls
                          src={petitionResult.attachmentData}
                          className="portal-video-player"
                          preload="metadata"
                        />
                      </div>
                    )}
                  </div>
                )}

                {petitionResult.history && petitionResult.history.length > 0 && (
                  <div className="portal-history-section">
                    <span className="portal-history-title">{copy.petitionTimeline}</span>
                    {petitionResult.history.map((hist, idx) => (
                      <div className="portal-timeline-item" key={idx}>
                        <div className="portal-timeline-dot" />
                        <div className="portal-timeline-header">
                          <span>{hist.status}</span>
                          <span className="portal-timeline-date">{new Date(hist.date).toLocaleDateString(tamil ? "ta-IN" : "en-IN", { day: '2-digit', month: 'short', year: 'numeric' })}</span>
                        </div>
                        <div className="portal-timeline-comment">{hist.comments}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <button className="portal-submit" onClick={() => { setPortalStage("track"); setPetitionResult(null); setErrorMessage(""); setSuccessMessage(""); }}>
                {copy.tryAnother} <ArrowRight size={16} />
              </button>
            </>
          ) : (
            <>
              <p>{copy.noRecordText}</p>
              <button className="portal-submit" onClick={() => { setPortalStage("track"); setErrorMessage(""); setSuccessMessage(""); }}>
                {copy.tryAnother} <ArrowRight size={16} />
              </button>
            </>
          )}
        </div>}

        {/* 7. DASHBOARD SELECTION & CITIZEN PORTAL */}
        {portalStage === "dashboard" && <div className="portal-form portal-result">
          {email && (
            <div className="portal-user-tag">
              <ShieldCheck size={14} color="#1e7e34" />
              <span>{copy.verifiedCitizen}: <strong>{email}</strong></span>
            </div>
          )}

          <h2 id="portal-title">{copy.citizenPortal}</h2>
          <p>{copy.chooseAction}</p>

          {/* User's registered petitions list if logged in */}
          {userPetitions && userPetitions.length > 0 && (
            <div style={{ textAlign: "left", marginBottom: 18 }}>
              <div className="portal-history-title"><Inbox size={13} style={{ display: "inline", verticalAlign: "-2px", marginRight: 5 }} />{copy.myPetitionsTitle}</div>
              <div className="portal-mini-list">
                {userPetitions.map((p) => (
                  <div
                    key={p.referenceNo}
                    className="portal-mini-item"
                    onClick={() => {
                      setPetitionRef(p.referenceNo);
                      setPortalStage("track");
                    }}
                  >
                    <div>
                      <div className="portal-mini-ref">
                        {p.referenceNo}
                        {p.hasAttachment && (
                          <span className="portal-mini-attachment-badge" title={copy.hasAttachmentTag}>
                            <Paperclip size={10} style={{ marginLeft: 5, verticalAlign: "-1px", color: "#8b1e22" }} />
                          </span>
                        )}
                      </div>
                      <div className="portal-mini-subject">{p.subject}</div>
                      {p.department && (
                        <div style={{ fontSize: 9, color: "#8c2024", fontWeight: 600, marginTop: 2 }}>🏛️ {p.department}</div>
                      )}
                    </div>
                    <span className={`portal-status-badge status-${p.status ? p.status.toLowerCase().replace(/\s+/g, '') : 'received'}`} style={{ fontSize: 9, padding: "2px 7px" }}>
                      {p.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <button className="portal-submit" onClick={() => { setPortalIntent("submit"); setPortalStage("petition"); setErrorMessage(""); setSuccessMessage(""); }}>
            {copy.submitPetition} <ArrowRight size={16} />
          </button>
          <button className="portal-secondary" onClick={() => { setPortalIntent("track"); setPortalStage("track"); setErrorMessage(""); setSuccessMessage(""); }}>
            {copy.trackTitle} <ArrowRight size={16} />
          </button>

          {verificationToken && (
            <button
              className="portal-secondary"
              style={{ marginTop: 8, borderColor: "transparent", color: "#8b3027", fontSize: 10 }}
              onClick={() => {
                setVerificationToken(null);
                setUserPetitions([]);
                setPortalStage("login");
              }}
            >
              <LogOut size={12} style={{ display: "inline", verticalAlign: "-1px", marginRight: 4 }} />
              {copy.signOut}
            </button>
          )}
        </div>}
      </section>
    </div>}

    {activePhoto && (
      <div className="photo-lightbox-backdrop" onClick={() => setActivePhoto(null)} role="dialog" aria-modal="true">
        <div className="photo-lightbox-content" onClick={(e) => e.stopPropagation()}>
          <button className="photo-lightbox-close" onClick={() => setActivePhoto(null)} aria-label={tamil ? "மூடவும்" : "Close"}>
            <X size={20} />
          </button>
          <img src={activePhoto.src} alt="" className="photo-lightbox-img" />
          <div className="photo-lightbox-caption">
            <span>{tamil ? `புகைப்படம் ${activePhoto.index < 10 ? `0${activePhoto.index}` : activePhoto.index} / ${gallery.length} · மக்கள் சேவைத் தருணங்கள்` : `Photograph ${activePhoto.index < 10 ? `0${activePhoto.index}` : activePhoto.index} / ${gallery.length} · Moments of Public Service`}</span>
          </div>
        </div>
      </div>
    )}
    {activeNews && (
      <div
        className="news-modal-backdrop"
        onClick={() => setActiveNews(null)}
        role="dialog"
        aria-modal="true"
        aria-labelledby="news-modal-title"
      >
        <div className="news-modal-dialog" onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            className="news-modal-close"
            onClick={() => setActiveNews(null)}
            aria-label={tamil ? "மூடவும்" : "Close"}
          >
            <X size={20} />
          </button>

          <div className="news-modal-image-wrapper">
            <img
              src={selectedNewsPhoto || activeNews.image}
              alt={tamil ? activeNews.altTamil : activeNews.alt}
              className="news-modal-image"
            />
            {activeNews.caption && (
              <span className="news-modal-image-caption">
                {tamil ? activeNews.captionTamil : activeNews.caption}
              </span>
            )}
          </div>

          <div className="news-modal-body">
            <div className="news-modal-meta-row">
              <span className="news-modal-category-badge">
                {tamil ? activeNews.categoryTamil ?? copy.publicUpdate : activeNews.category ?? copy.publicUpdate}
              </span>
              <span className="news-modal-date-tag">
                {tamil ? activeNews.dateTamil : activeNews.date}
              </span>
            </div>

            <h2 id="news-modal-title" className="news-modal-title">
              {tamil ? activeNews.tamil : activeNews.title}
            </h2>

            <div className="news-modal-content">
              <p>{tamil ? activeNews.summaryTamil : activeNews.summary}</p>
            </div>

            {/* If the news article has multiple photos (Photo Album) */}
            {activeNews.photos && activeNews.photos.length > 1 && (
              <div className="news-modal-gallery-album">
                <div className="news-modal-album-heading">
                  <span>📸 {tamil ? `நிகழ்வின் புகைப்பட ஆவணம் (${activeNews.photos.length} படங்கள்)` : `Event Photo Album (${activeNews.photos.length} Photos)`}</span>
                </div>
                <div className="news-modal-thumbnails">
                  {activeNews.photos.map((photo, pIdx) => (
                    <button
                      key={pIdx}
                      type="button"
                      className={`news-thumb-btn${(selectedNewsPhoto || activeNews.image) === photo ? " is-active" : ""}`}
                      onClick={() => setSelectedNewsPhoto(photo)}
                      title={tamil ? `புகைப்படம் ${pIdx + 1}` : `Photo ${pIdx + 1}`}
                    >
                      <img src={photo} alt="" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* If the news article has a direct inspection video */}
            {activeNews.videoUrl && (
              <div className="news-modal-video-section">
                <div className="news-modal-video-heading">
                  <Play size={13} fill="currentColor" strokeWidth={0} />
                  <span>{tamil ? "நேரடி கள ஆய்வு வீடியோ (Official Field Video)" : "Official Field Video"}</span>
                </div>
                <div className="news-modal-video-player-wrap">
                  <video
                    src={activeNews.videoUrl}
                    controls
                    playsInline
                    preload="metadata"
                    poster={activeNews.image}
                    className="news-modal-video-player"
                  />
                </div>
              </div>
            )}

            <div className="news-modal-footer">
              <button
                type="button"
                className="news-modal-close-btn"
                onClick={() => setActiveNews(null)}
              >
                <span>{tamil ? "மூடவும்" : "Close Article"}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    )}

    {/* Direct Cinema Video Lightbox Modal */}
    {activeVideo && (() => {
      const isPortrait = activeVideo.orientation === "portrait";
      return (
        <div
          className={`video-modal-backdrop${isPortrait ? " is-portrait-modal" : ""}`}
          onClick={() => setActiveVideo(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-modal-title"
        >
          <div
            className={`video-modal-dialog${isPortrait ? " is-portrait-dialog" : ""}`}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="video-modal-close"
              onClick={() => setActiveVideo(null)}
              aria-label={copy.closeVideo}
            >
              <X size={22} />
            </button>

            <div className={`video-modal-player-wrap${isPortrait ? " is-portrait-player" : ""}`}>
              <video
                key={activeVideo.id || activeVideo.videoUrl}
                src={activeVideo.videoUrl}
                controls
                autoPlay
                playsInline
                preload="metadata"
                poster={activeVideo.thumbnail}
                className="video-modal-player"
              >
                Your browser does not support HTML5 direct video playback.
              </video>
            </div>

            <div className="video-modal-body">
              <div className="video-modal-meta-row">
                <span className="video-modal-category-badge">
                  {tamil ? activeVideo.categoryTamil : activeVideo.category}
                </span>
                <span className="video-modal-date-tag">
                  {tamil ? activeVideo.dateTamil : activeVideo.date}
                </span>
                <span className="video-modal-duration-tag">
                  {activeVideo.duration}
                </span>
                {isPortrait && (
                  <span className="video-modal-reel-badge">9:16 Reel</span>
                )}
              </div>

              <h2 id="video-modal-title" className="video-modal-title">
                {tamil ? activeVideo.tamil : activeVideo.title}
              </h2>

              <p className="video-modal-desc">
                {tamil ? activeVideo.descriptionTamil : activeVideo.description}
              </p>

              <div className="video-modal-footer">
                <button
                  type="button"
                  className="video-modal-close-btn"
                  onClick={() => setActiveVideo(null)}
                >
                  <span>{copy.closeVideo}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      );
    })()}

    {/* Floating Back-To-Top Luxury Pill */}
    <button
      type="button"
      className={`floating-back-to-top${showBackToTop ? " is-visible" : ""}`}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label={tamil ? "மேலே செல்லவும்" : "Back to top"}
      title={tamil ? "மேலே செல்லவும்" : "Back to top"}
    >
      <ArrowUp size={16} strokeWidth={2.6} />
      <span>{tamil ? "மேலே" : "Top"}</span>
    </button>
  </main>;
}