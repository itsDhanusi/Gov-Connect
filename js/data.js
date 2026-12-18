const SCHEMES = [
  {
    id: "pm-kisan",
    name: "PM-KISAN Samman Nidhi",
    name_ta: "பிரதமர் கிசான் சம்மான் நிதி",
    category: "farmers",
    level: "Central",
    state: "All India",
    desc: "Financial support of ₹6,000 per year in three equal installments to landholding farmer families.",
    desc_ta: "நிலம் வைத்திருக்கும் விவசாய குடும்பங்களுக்கு ஆண்டுக்கு ₹6,000 மூன்று தவணைகளாக வழங்கப்படும்.",
    eligibility: [
      "Small and marginal landholding farmer families",
      "Valid cultivable land records",
      "Aadhaar-linked bank account"
    ],
    eligibility_ta: [
      "சிறு மற்றும் குறு நிலவுடைமை விவசாயக் குடும்பங்கள்",
      "சரியான சாகுபடி நில ஆவணங்கள்",
      "ஆதார் இணைக்கப்பட்ட வங்கிக் கணக்கு"
    ],
    benefits: "₹6,000 per year directly via DBT (₹2,000 every 4 months).",
    benefits_ta: "நேரடிப் பணப் பரிமாற்றம் (DBT) மூலம் ஆண்டுக்கு ₹6,000 (4 மாதங்களுக்கு ஒருமுறை ₹2,000).",
    documents: ["Aadhaar Card", "Land Ownership Records (Patta/Chitta)", "Bank Passbook"],
    documents_ta: ["ஆதார் அட்டை", "நில உரிமை ஆவணங்கள் (பட்டா / சிட்டா)", "வங்கிப் புத்தகம்"],
    process: [
      "Visit official PM-KISAN portal",
      "Click New Farmer Registration",
      "Submit Aadhaar and land details"
    ],
    process_ta: [
      "அதிகாரப்பூர்வ PM-KISAN இணையதளத்திற்குச் செல்லவும்",
      "New Farmer Registration என்பதைக் கிளிக் செய்யவும்",
      "ஆதார் மற்றும் நில விவரங்களைச் சமர்ப்பிக்கவும்"
    ],
    link: "https://pmkisan.gov.in/",
    checked: "Dec 2026"
  },
  {
    id: "pudhumai-penn",
    name: "Pudhumai Penn Scheme",
    name_ta: "புதுமைப் பெண் திட்டம்",
    category: "women",
    level: "State",
    state: "Tamil Nadu",
    desc: "Monthly assistance of ₹1,000 to girl students who studied in government schools (Classes 6–12) and pursue higher education.",
    desc_ta: "அரசுப் பள்ளிகளில் 6 முதல் 12-ம் வகுப்பு வரை பயின்று கல்லூரி சேரும் மாணவிகளுக்கு மாதம் ₹1,000 உதவித்தொகை.",
    eligibility: [
      "Female students from Tamil Nadu",
      "Studied Classes 6–12 in TN Government schools",
      "Enrolled in UG/Diploma/ITI"
    ],
    eligibility_ta: [
      "தமிழ்நாட்டைச் சேர்ந்த மாணவிகள்",
      "தமிழ்நாடு அரசுப் பள்ளிகளில் 6–12 வகுப்புகள் படித்திருக்க வேண்டும்",
      "இளங்கலை / டிப்ளமோ / ஐடிஐ படிப்பில் சேர்ந்திருக்க வேண்டும்"
    ],
    benefits: "₹1,000 per month directly credited to student's bank account.",
    benefits_ta: "மாணவியின் வங்கிக் கணக்கில் மாதம் ₹1,000 நேரடியாக வரவு வைக்கப்படும்.",
    documents: ["School TC / Study Certificate", "Aadhaar Card", "Bank Passbook", "College Admission Proof"],
    documents_ta: ["பள்ளி மாற்றுச் சான்றிதழ் / படிப்புச் சான்றிதழ்", "ஆதார் அட்டை", "வங்கிப் புத்தகம்", "கல்லூரி சேர்க்கை ஆவணம்"],
    process: [
      "Verify details via college nodal officer",
      "Register on Penkalvi portal",
      "Track approval via college"
    ],
    process_ta: [
      "கல்லூரி ஒருங்கிணைப்பாளர் மூலம் விவரங்களை உறுதி செய்யவும்",
      "பெண்கல்வி இணையதளத்தில் பதிவு செய்யவும்",
      "கல்லூரி வழியாக ஒப்புதல் நிலையை கண்காணிக்கவும்"
    ],
    link: "https://penkalvi.tn.gov.in/",
    checked: "Dec 2026"
  },
  {
    id: "post-matric",
    name: "Post Matric Scholarship",
    name_ta: "மெட்ரிக் பிந்தைய கல்வி உதவித்தொகை",
    category: "students",
    level: "Central",
    state: "All India",
    desc: "Tuition fee reimbursement and maintenance allowance for students pursuing post-matriculation higher education.",
    desc_ta: "பத்தாம் வகுப்புக்கு மேல் உயர்கல்வி பயிலும் மாணவர்களுக்கு கல்விக் கட்டணம் மற்றும் உதவித்தொகை.",
    eligibility: [
      "Students enrolled in recognized colleges/universities",
      "Annual family income within prescribed limits"
    ],
    eligibility_ta: [
      "அங்கீகரிக்கப்பட்ட கல்லூரி/பல்கலைக்கழகங்களில் பயிலும் மாணவர்கள்",
      "நிர்ணயிக்கப்பட்ட வரம்பிற்குள் ஆண்டு குடும்ப வருமானம்"
    ],
    benefits: "Tuition fee coverage and monthly maintenance allowance.",
    benefits_ta: "கல்விக் கட்டண சலுகை மற்றும் மாதாந்திர பராமரிப்பு உதவித்தொகை.",
    documents: ["Income Certificate", "Community Certificate", "Previous Marksheet", "Bank Passbook"],
    documents_ta: ["வருமானச் சான்றிதழ்", "சாதிச் சான்றிதழ்", "முந்தைய மதிப்பெண் பட்டியல்", "வங்கிப் புத்தகம்"],
    process: [
      "Register on National Scholarship Portal (NSP)",
      "Fill academic and bank details",
      "Submit to institute for verification"
    ],
    process_ta: [
      "தேசிய உதவித்தொகை இணையதளத்தில் (NSP) பதிவு செய்யவும்",
      "கல்வி மற்றும் வங்கி விவரங்களை நிரப்பவும்",
      "சரிபார்ப்புக்காக கல்வி நிறுவனத்தில் சமர்ப்பிக்கவும்"
    ],
    link: "https://scholarships.gov.in/",
    checked: "Dec 2026"
  },
  {
    id: "old-age-pension",
    name: "Indira Gandhi National Old Age Pension",
    name_ta: "முதியோர் ஓய்வூதியத் திட்டம்",
    category: "senior",
    level: "State",
    state: "Tamil Nadu",
    desc: "Monthly pension support for senior citizens aged 60 and above from low-income families.",
    desc_ta: "60 வயது மற்றும் அதற்கு மேற்பட்ட வறிய நிலையில் உள்ள மூத்த குடிமக்களுக்கு மாதாந்திர ஓய்வூதியம்.",
    eligibility: [
      "Age 60 years or above",
      "Below Poverty Line (BPL) household",
      "Resident of Tamil Nadu"
    ],
    eligibility_ta: [
      "60 வயது அல்லது அதற்கு மேற்பட்டவர்",
      "வறுமைக் கோட்டிற்குக் கீழ் உள்ள குடும்பம்",
      "தமிழ்நாட்டில் வசிப்பவர்"
    ],
    benefits: "₹1,000 monthly pension credited directly to bank account.",
    benefits_ta: "வங்கிக் கணக்கில் மாதம் ₹1,000 ஓய்வூதியம் நேரடியாக வரவு வைக்கப்படும்.",
    documents: ["Age Proof / Aadhaar", "Ration Card", "Income Certificate", "Bank Passbook"],
    documents_ta: ["வயது சான்று / ஆதார்", "குடும்ப அட்டை", "வருமானச் சான்றிதழ்", "வங்கிப் புத்தகம்"],
    process: [
      "Apply via local e-Sevai center or Taluk office",
      "Submit verification documents",
      "Track via TN e-District portal"
    ],
    process_ta: [
      "அருகிலுள்ள இ-சேவை மையம் அல்லது வட்டாட்சியர் அலுவலகத்தில் விண்ணப்பிக்கவும்",
      "சரிபார்ப்பு ஆவணங்களைச் சமர்ப்பிக்கவும்",
      "TN e-District இணையதளத்தில் நிலையைப் பார்க்கவும்"
    ],
    link: "https://www.tn.gov.in/",
    checked: "Dec 2026"
  },
  {
    id: "mudra-loan",
    name: "Pradhan Mantri Mudra Yojana",
    name_ta: "பிரதமர் முத்ரா கடன் திட்டம்",
    category: "employment",
    level: "Central",
    state: "All India",
    desc: "Collateral-free micro-enterprise loans to support self-employment and small businesses.",
    desc_ta: "சிறு மற்றும் குறு தொழில் தொடங்க பிணையமில்லாத கடன் உதவி.",
    eligibility: [
      "Indian citizen with a non-farm small business plan",
      "Good repayment history"
    ],
    eligibility_ta: [
      "விவசாயம் சாராத சிறு தொழில் திட்டம் கொண்ட இந்தியக் குடிமகன்",
      "நல்ல கடன் திருப்பிச் செலுத்தும் வரலாறு"
    ],
    benefits: "Loans categorized under Shishu, Kishor, and Tarun for business growth.",
    benefits_ta: "தொழில் வளர்ச்சிக்காக சிஷு, கிஷோர், தருண் பிரிவுகளில் கடன் வசதி.",
    documents: ["Aadhaar & PAN Card", "Business Address Proof", "Bank Statements"],
    documents_ta: ["ஆதார் மற்றும் பான் அட்டை", "தொழில் முகவரிச் சான்று", "வங்கி அறிக்கைகள்"],
    process: [
      "Visit Udyamimitra portal or nearest bank",
      "Choose loan category",
      "Submit business plan"
    ],
    process_ta: [
      "Udyamimitra இணையதளம் அல்லது அருகிலுள்ள வங்கியை அணுகவும்",
      "கடன் பிரிவைத் தேர்ந்தெடுக்கவும்",
      "தொழில் திட்டத்தைச் சமர்ப்பிக்கவும்"
    ],
    link: "https://www.mudra.org.in/",
    checked: "Dec 2026"
  },
  {
    id: "ayushman-bharat",
    name: "Ayushman Bharat PM-JAY",
    name_ta: "ஆயுஷ்மான் பாரத் மருத்துவக் காப்பீடு",
    category: "general",
    level: "Central",
    state: "All India",
    desc: "Health insurance coverage up to ₹5 lakh per family per year for secondary and tertiary hospitalization.",
    desc_ta: "குடும்பத்திற்கு ஆண்டுக்கு ₹5 லட்சம் வரை இலவச மருத்துவக் காப்பீடு.",
    eligibility: [
      "Families identified under SECC database / eligible ration cards"
    ],
    eligibility_ta: [
      "SECC தரவுத்தளத்தில் அடையாளம் காணப்பட்ட அல்லது தகுதியான குடும்ப அட்டை உள்ள குடும்பங்கள்"
    ],
    benefits: "Cashless treatment up to ₹5 lakh/year at empanelled hospitals.",
    benefits_ta: "அங்கீகரிக்கப்பட்ட மருத்துவமனைகளில் ஆண்டுக்கு ₹5 லட்சம் வரை கட்டணமில்லா சிகிச்சை.",
    documents: ["Aadhaar Card", "Ration Card", "PM-JAY Eligibility Letter"],
    documents_ta: ["ஆதார் அட்டை", "குடும்ப அட்டை", "PM-JAY தகுதி கடிதம்"],
    process: [
      "Check eligibility on PM-JAY portal",
      "Get Ayushman Card at CSC / hospital kiosk",
      "Use at empanelled hospitals"
    ],
    process_ta: [
      "PM-JAY இணையதளத்தில் தகுதியைச் சரிபார்க்கவும்",
      "CSC அல்லது மருத்துவமனை மையத்தில் ஆயுஷ்மான் அட்டை பெறவும்",
      "அங்கீகரிக்கப்பட்ட மருத்துவமனைகளில் பயன்படுத்தவும்"
    ],
    link: "https://pmjay.gov.in/",
    checked: "Dec 2026"
  }
];