export interface ServiceDetail {
  id: string;
  title: string;
  summary: string;
  tags: string[];
  modalSubtitle: string;
  overview: string;
  whenNeeded: string[];
  inclusions: string[];
  documentationFocus: string[];
  responseWindow: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'FAQs', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export const HERO_CONTENT = {
  eyebrow: 'MEDICO-LEGAL CONSULTATION & ADVISORY',
  headline: 'Protecting Your Medical Practice with Expert Medico-Legal Guidance',
  subheadline:
    'Specialized consultation for doctors, clinics, and hospitals managing Medical Legal Cases (MLC), post-mortem protocols, and professional risk advisory — delivered with clinical precision and absolute confidentiality.',
  primaryCta: 'BOOK A CONSULTATION',
  secondaryCta: 'Explore Core Services',
  trustBullets: [
    'Strict professional confidentiality',
    'Tailored advisory for practitioners & hospitals',
    'Expert guidance on MLC & post-mortem cases',
  ],
  microQuote: {
    headline: 'Accurate documentation & evidence-based opinions',
    body: 'Helping healthcare professionals manage medico-legal responsibilities through defensible workflows and legally compliant practices.',
    author: 'Dr. Pawan Kumar Shukla • Medico-Legal Consultant & Toxicologist',
  },
};

export const CREDENTIAL_STRIP = [
  'MBBS • CIMS BILASPUR',
  'MD FORENSIC MEDICINE • AIIMS RISHIKESH',
  'DM TOXICOLOGY • AIIMS RAIPUR (AIR 1)',
  '10+ YEARS FORENSIC EXPERIENCE',
  'RAIPUR • REMOTE & IN-PERSON',
];

export const WHY_MATTERS = {
  eyebrow: 'WHY IT MATTERS',
  headline: 'Why Professional Medico-Legal Support Matters',
  subtitle:
    'A single gap in process can escalate into a professional, regulatory, or reputational risk.',
  paragraphs: [
    "Today's medical professionals navigate a landscape of rising legal complexity, exacting documentation standards, and high-stakes MLC handling. Every emergency entry, consent signature, and post-mortem observation carries enduring statutory weight.",
    'Proactive, expert guidance safeguards your clinical practice — translating obligations into clear, defensible workflows so you can focus on patient care with confidence.',
    'Rather than reacting only after a police query, consumer notice, or court summons arrives, structured medico-legal oversight protects your clinical judgment from the moment a case enters your facility.',
  ],
  cards: [
    {
      id: 'complexity',
      title: 'Rising Legal Complexity',
      description:
        'Medical practice now sits at the centre of evolving statutory expectations. Proactive guidance helps you anticipate obligations before they become disputes.',
    },
    {
      id: 'documentation',
      title: 'Documentation Challenges',
      description:
        'Incomplete or inconsistent records are the most common source of professional exposure. Structured documentation review strengthens every defence.',
    },
    {
      id: 'pressure',
      title: 'MLC Handling Pressure',
      description:
        'Medical Legal Cases demand precise, timely responses. Specialist advisory ensures your handling is defensible, compliant, and professionally sound.',
    },
  ],
};

export const ABOUT_CONTENT = {
  eyebrow: 'ABOUT DR. SHUKLA',
  headline: 'A Trusted Advisor at the Intersection of Medicine & Law',
  subtitle:
    'Specialised forensic medicine and toxicology expertise built at AIIMS Rishikesh and AIIMS Raipur.',
  splitTitle: 'Clinical Precision Backed by Forensic Authority',
  bio: [
    'Dr. Pawan Kumar Shukla is a Raipur-based Medico-Legal Consultant and Toxicologist with specialised training from AIIMS Rishikesh and AIIMS Raipur.',
    'With over 10 years of experience in Forensic Medicine and Toxicology, he assists doctors, hospitals, and healthcare institutions with accurate documentation, evidence-based opinions, and legally compliant practices.',
    'Currently serving as Medico-Legal Consultant at corporate hospitals in Raipur and Assistant Professor in the Department of Forensic Medicine & Toxicology, he brings practical frontline insight to every consultation.',
  ],
  quote:
    'Helping healthcare professionals manage medico-legal responsibilities through accurate documentation, evidence-based opinions, and legally compliant practices.',
  education: [
    {
      degree: 'MBBS',
      institution: 'Govt. Medical College (CIMS), Bilaspur',
    },
    {
      degree: 'MD — Forensic Medicine & Toxicology',
      institution: 'AIIMS Rishikesh',
    },
    {
      degree: 'DM — Medical & Forensic Toxicology',
      institution: 'AIIMS Raipur (All India Rank 1)',
    },
  ],
  metrics: [
    { value: '5,000+', label: 'MEDICO-LEGAL CASES HANDLED' },
    { value: '1,000+', label: 'MEDICO-LEGAL AUTOPSIES' },
    { value: '200+', label: 'COURT SUMMONS ATTENDED' },
    { value: '10+', label: 'RESEARCH PUBLICATIONS' },
  ],
  experienceHighlights: [
    'Handled 5,000+ medico-legal cases, including road traffic accidents, physical & sexual assault, and poisoning',
    'Independently performed 1,000+ medico-legal autopsies',
    'Attended 200+ court summons and provided medico-legal expertise',
    'Handled multiple medical negligence cases',
    'Trained multiple doctors & hospital staff on handling MLC cases',
    'Extensive experience in clinical poisoning management, medico-legal documentation & expert opinions',
    'Published 10+ research articles in national & international journals',
    'Currently serving as Medico-Legal Consultant at corporate hospitals in Raipur and Assistant Professor in Forensic Medicine & Toxicology',
  ],
  advisoryNote:
    'Consultations are advisory in nature and are intended to support — not replace — formal legal representation. All matters are handled with strict professional privacy.',
};

export const SERVICES: ServiceDetail[] = [
  {
    id: 'mlc-injury',
    title: 'MLC & Injury Examination',
    summary:
      'Structured medico-legal examination and documentation of injury patterns to support accurate, defensible MLC reporting.',
    tags: ['Injury pattern assessment', 'MLC documentation', 'Examination reporting'],
    modalSubtitle:
      'Structured injury evaluation, pattern assessment, and defensible MLC reporting',
    overview:
      'Accurate, methodical documentation of injuries; classifying wounds (mechanical, blunt, sharp, thermal, firearm), antemortem vs. postmortem features, correlating timing of injuries, and drafting court-defensible MLC injury certificates.',
    whenNeeded: [
      'Road traffic accidents (RTA) with conflicting police accounts or liability disputes',
      'Physical assault, grievous hurt (IPC/BNS sections), or battery cases',
      'Alleged sexual assault forensic documentation adhering to MoHFW guidelines',
      'Industrial or workplace injury causal correlation',
      'Second opinion on previously drafted or ambiguous injury certificates',
    ],
    inclusions: [
      'Analysis of wound dimensions, edges, direction, and mechanism',
      'Differentiation of simple, grievous, and life-threatening injuries',
      'Estimation of injury age and duration',
      'Photograph preservation and chain of custody guidance',
      'Drafting and review of MLC registers and discharge injury summaries',
    ],
    documentationFocus: [
      'Standardized forensic anatomical terminology',
      'Avoiding speculative statements in initial emergency registration',
      'Recording informed consent, intoxication signs, and fitness to make statements',
    ],
    responseWindow: 'Initial advisory review within 24–48 hours; urgent review available on request',
  },
  {
    id: 'weapon-clothes',
    title: 'Weapon / Clothes Examination',
    summary:
      'Forensic examination of weapons and clothing evidence to establish correlation with injuries and reported circumstances.',
    tags: ['Weapon examination', 'Clothing evidence review', 'Injury correlation'],
    modalSubtitle:
      'Forensic weapon-injury correlation and clothing evidence examination',
    overview:
      'Examining submitted weapons (blade characteristics, bevel angles, striking surfaces, trace blood/fiber evidence) and correlating clothing cuts/tears with underlying bodily trauma.',
    whenNeeded: [
      'Police forwarding weapon (knife, rod, firearm, blunt object) for medical opinion',
      'Court summons challenging weapon-injury match',
      'Fabric tear or puncture analysis for entry angles and bullet holes',
      'Preservation of bloodstained, burnt, or chemical-soaked clothing',
      'Cross-matching microscopic fiber transfer and biological traces',
    ],
    inclusions: [
      'Macroscopic & metric evaluation of weapon dimensions',
      'Correlation report (Possible / Probable / Inconsistent with weapon submitted)',
      'Clothing tear analysis (blade profile, stab slit dimensions, weapon width)',
      'Chain of custody, sealing protocols, and specimen security guidance',
      'Formal written responses to police query dockets',
    ],
    documentationFocus: [
      'Photographic evidence with metric reference scales',
      'Defensible terminology avoiding absolute conclusions where ambiguity exists',
      'Strict recording of seal impressions and resealed forwarding notes',
    ],
    responseWindow: '36–72 hours depending on evidentiary volume and complexity',
  },
  {
    id: 'final-opinion-court',
    title: 'Final Opinion, Police Queries & Court Summons',
    summary:
      'Preparation of clear, court-ready final opinions and structured responses to police queries and judicial summons.',
    tags: ['Final opinion drafting', 'Police query response', 'Court summons preparation'],
    modalSubtitle:
      'Court-ready expert opinions, police query responses, and witness stand preparation',
    overview:
      'Drawing on 200+ court summons attended, mentoring doctors on formulating airtight final opinions (cause of death, injury nature, time since death) and preparing medical witnesses for judicial cross-examination.',
    whenNeeded: [
      'Section 91 / 160 CrPC (or BNSS equivalent) notices',
      'Final cause-of-death opinions pending viscera, histopathology, or FSL reports',
      'Subpoenas or summons before Judicial Magistrates, Sessions, or High Courts',
      'Defence against aggressive cross-examinations',
      'Vague or leading police questionnaires requiring scientifically accurate replies',
    ],
    inclusions: [
      'Synthesis of clinical notes, autopsy, toxicological, and histopathological findings',
      'Unambiguous final opinion certificates',
      'Pre-court deposition preparation (cross-examination vectors and traps)',
      'Guidance on statutory rights, privilege, and expert witness protocols under Indian law',
      'Scientifically anchored answers to police questionnaires',
    ],
    documentationFocus: [
      'Adherence to peer-reviewed forensic toxicology and pathology literature',
      'Separating factual observations from scientific inference',
      'Formal formatting conforming to judicial evidentiary standards (IEA / BSA)',
    ],
    responseWindow: '24–48 hours for urgent police questionnaires and imminent court dates',
  },
  {
    id: 'postmortem',
    title: 'Postmortem Examination',
    summary:
      'Technical medico-legal guidance on postmortem protocols, statutory compliance, and documentation standards.',
    tags: ['Protocol advisory', 'Statutory compliance', 'Documentation standards'],
    modalSubtitle:
      'Technical post-mortem protocols, statutory compliance, and autopsy reporting',
    overview:
      'Drawing from 1,000+ independently performed autopsies and DM-level forensic toxicology training at AIIMS, guiding medical officers and pathologists through autopsy protocols, time-since-death calculations, artifact identification, and statutory compliance.',
    whenNeeded: [
      'High-stakes autopsies (custodial deaths, alleged medical negligence, dowry deaths)',
      'Medical Board formation for contested or exhumation autopsies',
      'Anomalous autopsy findings (decomposition artifacts vs. ante-mortem injuries)',
      'Viscera preservation for suspected novel toxins or drugs',
      'Review of preliminary PM reports before finalizing cause of death',
    ],
    inclusions: [
      'Step-by-step cranial, thoracic, and abdominal dissection guidance',
      'Viscera collection, chemical preservatives (saturated NaCl vs. none), and FSL dispatch',
      'Histopathology & toxicology assessment',
      'Videography and photography compliance for custodial deaths',
      'PM certificate formulation avoiding vague entries like cardiorespiratory arrest',
    ],
    documentationFocus: [
      'Chronological notation from external exam through internal organ weights',
      'Exclusion of non-forensic terminology',
      'Compliance with NHRC (National Human Rights Commission) mandates for custodial cases',
    ],
    responseWindow: 'Immediate protocol advisory for ongoing cases; 48 hours for document review',
  },
  {
    id: 'medical-negligence',
    title: 'Medical Negligence Case Discussion',
    summary:
      'Confidential review of alleged medical negligence to assess exposure and prepare a defensible professional position.',
    tags: ['Negligence assessment', 'Exposure analysis', 'Defence preparation'],
    modalSubtitle:
      'Confidential case exposure audit, standard-of-care defense, and clinical review',
    overview:
      'Confidential analysis of patient charts, OT notes, consent records, and complication timelines against benchmark standards of care for Consumer Commission, Medical Council, or Criminal proceedings.',
    whenNeeded: [
      'Notices from Consumer Disputes Redressal Commission (DCDRC / SCDRC / NCDRC)',
      'Inquiries by State Medical Council or NMC',
      'FIR registered or threatened for rash or negligent acts',
      'Unexpected peri-operative mortality or adverse drug reaction',
      'Evaluating adherence to peer-accepted clinical guidelines',
    ],
    inclusions: [
      'Audit of case sheets, medication charts, and informed consent validity',
      'Comparison against national and international clinical guidelines',
      'Scientific literature citations supporting clinical choices',
      'Assessment of Bolam and Jacob Mathew legal precedents',
      'Drafting factual written replies to grievance committees',
    ],
    documentationFocus: [
      'Proving duty of care, diagnostic diligence, and absence of gross recklessness',
      'Remediation of documentation vulnerabilities before filing',
      'Timeline reconstruction of critical care decisions',
    ],
    responseWindow: 'Confidential strategy discussion scheduled within 24 hours of brief submission',
  },
  {
    id: 'hospital-management',
    title: 'Hospital Management Issues',
    summary:
      'Advisory on the medico-legal dimensions of hospital administration, policy, and operational risk management.',
    tags: ['Policy & workflow review', 'Administrative advisory', 'Operational risk'],
    modalSubtitle:
      'Medico-legal SOPs, clinical risk mitigation, and administrative compliance',
    overview:
      'Institutional advisory for hospital management, clinical directors, and CMOs on emergency intake, documentation, LAMA, and violence/crisis response.',
    whenNeeded: [
      'Drafting or updating Hospital Medico-Legal SOPs',
      'Brought-Dead protocols, body handover disputes, and police intimations',
      'LAMA and Refusal of Treatment documentation',
      'Institutional response to mob violence, patient disputes, or media inquiries',
      'Staff training on MLC documentation and emergency compliance',
    ],
    inclusions: [
      'Medico-legal audit of admission, emergency, and discharge workflows',
      'Bespoke SOPs for MLC registers, consent templates, and specimen custody',
      'Departmental risk assessments',
      'Interactive workshops for RMOs, nursing staff, and administrators',
      'Crisis management guidance',
    ],
    documentationFocus: [
      'Standardized EHR templates for forensic soundness',
      'Valid high-risk and informed consent in regional languages',
      'Timestamped family communication logs',
    ],
    responseWindow: 'Institutional audits and training modules planned per hospital schedule',
  },
  {
    id: 'other-mlc',
    title: 'Other MLC Issues',
    summary:
      'Guidance on additional medico-legal concerns — from documentation gaps to regulatory follow-up — tailored to your practice.',
    tags: ['Documentation review', 'Regulatory liaison', 'Tailored advisory'],
    modalSubtitle:
      'Customized advisory for complex, multi-jurisdictional, or unique medico-legal challenges',
    overview:
      'Bespoke consultations for clinical toxicology poisonings, mass casualty documentation, age estimation disputes, arrest/trial fitness certification, mental health certifications, and statutory cross-reporting.',
    whenNeeded: [
      'Severe or rare acute clinical poisonings',
      'Juvenile or statutory age estimation disputes',
      'Medical fitness for police custody, interrogation, or trial',
      'Contested death certificates, insurance claim rejections, or forensic queries',
      'Multi-agency investigations requiring coordinated medical responses',
    ],
    inclusions: [
      'Clinical toxicology management advisory (antidote protocols, lab monitoring)',
      'Regulatory liaison guidance',
      'Ethical-legal dilemmas (confidentiality vs. mandatory reporting)',
      'Review of historical records in long-pending cases',
      'Bespoke expert consultation',
    ],
    documentationFocus: [
      'Clinical toxicology referencing AIIMS / WHO guidelines',
      'Alignment with Indian statutes (POCSO, NDPS, Mental Healthcare Act)',
      'Objective, impartial documentation',
    ],
    responseWindow: 'Prompt triage — urgent toxicological and custody advisories prioritized',
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Submit Requirement',
    description:
      'Share your high-level practice details and requirement category through the secure intake form.',
  },
  {
    number: '02',
    title: 'Initial Review',
    description:
      'Dr. Pawan Shukla reviews your general requirements to ensure a focused, relevant consultation.',
  },
  {
    number: '03',
    title: 'Schedule Call',
    description:
      'Arrange a preferred callback or consultation time slot that fits your clinical schedule.',
  },
  {
    number: '04',
    title: 'Professional Advisory',
    description:
      'Receive structured, professional guidance tailored to your specific situation and practice.',
  },
];

export const TIME_SLOTS = [
  'Morning (09:00–12:00)',
  'Afternoon (12:00–15:00)',
  'Late Afternoon (15:00–18:00)',
  'Evening (18:00–20:00)',
];

export const FAQS: FAQItem[] = [
  {
    question: 'Who is eligible to request a consultation?',
    answer:
      'Consultations are offered exclusively to doctors, medical practitioners, and healthcare facilities. This ensures the advisory is tailored to the specific medico-legal realities of clinical practice and professional liability.',
  },
  {
    question: 'What information should I prepare before the consultation call?',
    answer:
      'Bring a high-level summary of your requirement, your medical specialty, and your practice or facility context. Please avoid sharing highly sensitive or identifiable patient records in the initial submission — detailed case material can be reviewed securely once a consultation is confirmed.',
  },
  {
    question: 'How are consultations conducted — online or offline?',
    answer:
      'Consultations are offered both online (video or phone) and in person, depending on the nature of the matter and your preference. Your preferred callback time helps us schedule the most suitable mode for your situation.',
  },
  {
    question: 'What types of MLC cases can Dr. Shukla advise on?',
    answer:
      'Advisory covers the full spectrum of medico-legal matters — MLC and injury examination, weapon and clothing evidence examination, final opinion preparation, police queries and court summons response, postmortem examination protocols, medical negligence case discussion, hospital management issues, and other MLC concerns.',
  },
  {
    question: 'Can Dr. Shukla help with postmortem documentation and compliance?',
    answer:
      'Yes. Technical guidance is provided on postmortem procedures, statutory compliance, documentation standards, and the medico-legal formalities required to ensure your records withstand scrutiny in legal and administrative proceedings.',
  },
  {
    question: 'How is my information kept confidential?',
    answer:
      'All inquiries are handled with strict professional privacy. Details shared during consultation are used solely for the purpose of providing advisory guidance and are never disclosed to third parties without your explicit consent.',
  },
  {
    question: 'Does a consultation replace formal legal representation?',
    answer:
      'No. Consultations are advisory in nature and are intended to support — not replace — formal legal representation. Dr. Shukla provides professional medico-legal guidance to help you understand and navigate your situation; for formal legal proceedings, engage a qualified advocate.',
  },
  {
    question: 'How quickly can I expect a response after submitting the form?',
    answer:
      'You will receive an initial acknowledgment within one business day of submitting your request. A callback or consultation is then scheduled during your preferred time slot to discuss your matter in detail.',
  },
  {
    question: 'Is there a fee for the consultation?',
    answer:
      'Fee structure and engagement terms are discussed during the initial acknowledgment, once the nature and scope of your requirement are understood. The intake form carries no obligation — it simply helps us prepare a focused consultation.',
  },
  {
    question: 'Can clinics and hospitals request ongoing advisory support?',
    answer:
      'Yes. Beyond case-specific consultation, Dr. Shukla offers preventative and ongoing general medico-legal advisory for doctors and healthcare practices — helping mitigate professional risks, strengthen documentation practices, and navigate hospital management and administrative concerns before they escalate.',
  },
];

export const CONTACT_INFO = {
  email: 'drpawan.medicolegal@gmail.com',
  phoneLabel: 'By appointment',
  location: 'Raipur · India · Remote & in-person',
  disclaimer:
    'Confidentiality & disclaimer: All inquiries are handled with strict professional privacy. Consultation services provide professional advisory guidance and do not guarantee specific legal outcomes. Advisory is intended to support — not replace — formal legal representation.',
  copyright: '© 2026 DR. PAWAN SHUKLA. ALL RIGHTS RESERVED.',
};
