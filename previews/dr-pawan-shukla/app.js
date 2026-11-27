const services = [
  {
    group: "Case review",
    title: "MLC & Injury Examination",
    summary: "Injury classification, examination records, and defensible MLC reporting.",
    overview: "Advice on documenting and classifying mechanical, blunt, sharp, thermal, and firearm injuries; distinguishing antemortem and postmortem features; assessing injury timing; and preparing court-defensible MLC certificates.",
    situations: [
      "Road traffic accidents with conflicting accounts or liability disputes",
      "Physical assault, grievous hurt, or battery examinations",
      "Forensic documentation in alleged sexual assault cases",
      "Workplace injury claims requiring causal correlation",
      "Second opinion on an unclear injury certificate"
    ],
    deliverables: [
      "Review of wound dimensions, edges, direction, and mechanism",
      "Guidance on simple, grievous, and life-threatening classifications",
      "Assessment of injury age and duration since infliction",
      "Photo preservation and chain-of-custody guidance",
      "Review of MLC registers and discharge injury summaries"
    ],
    focus: [
      "Standardized anatomical descriptions",
      "Avoiding speculative initial statements",
      "Recording consent, intoxication, and fitness to make statements"
    ],
    timing: "Initial review in 24–48 hours. Urgent review may be requested."
  },
  {
    group: "Evidence & proceedings",
    title: "Weapon / Clothes Examination",
    summary: "Forensic correlation of submitted weapons, clothing, and reported injuries.",
    overview: "Advisory on blade characteristics and bevel angles, striking surfaces, trace blood or fiber evidence, clothing cuts and tears, and their consistency with the reported bodily trauma.",
    situations: [
      "A weapon is forwarded for a medical opinion",
      "A court summons questions whether an injury matches a weapon",
      "Clothing tears or punctures need correlation with reported injuries",
      "Bloodstained, burnt, or chemically affected articles need preservation",
      "Microscopic fiber or biological traces need review"
    ],
    deliverables: [
      "Macroscopic and metric evaluation of submitted weapon dimensions",
      "A correlation opinion using calibrated terms such as possible, probable, or inconsistent",
      "Review of clothing tears against blade profile and wound dimensions",
      "Chain-of-custody and specimen-sealing guidance",
      "Written responses to police queries"
    ],
    focus: [
      "Photographs with metric reference scales",
      "Careful language where scientific ambiguity exists",
      "Recording seal impressions and forwarding notes"
    ],
    timing: "36–72 hours depending on the evidence and complexity."
  },
  {
    group: "Evidence & proceedings",
    title: "Final Opinion, Police Queries & Court Summons",
    summary: "Structured final opinions, police replies, and witness preparation.",
    overview: "Guidance on opinions about cause of death, injury, and time since death, responses to police questionnaires, and preparation for court testimony.",
    situations: [
      "A Section 91 or 160 CrPC notice, or a BNSS-equivalent request, arrives from investigating officers",
      "A final cause-of-death opinion depends on pending reports",
      "A doctor is summoned before a Judicial Magistrate, Sessions Court, or High Court",
      "Preparation is needed for cross-examination by opposing advocates",
      "A police query is vague or leading"
    ],
    deliverables: [
      "Synthesis of clinical notes, autopsy, toxicology, and histopathology",
      "Drafting guidance for opinions on cause, mechanism, and time since death",
      "Preparation for likely cross-examination and difficult questionnaires",
      "Guidance on statutory rights, privilege, and expert-witness procedures",
      "Formal report structure for judicial evidence, including IEA / BSA references"
    ],
    focus: [
      "Peer-reviewed forensic, toxicology, and pathology references",
      "Separating factual observations from scientific inference and opinion",
      "Clear, scientifically anchored responses to police questionnaires"
    ],
    timing: "24–48 hours for urgent police questionnaires and imminent court dates."
  },
  {
    group: "Evidence & proceedings",
    title: "Postmortem Examination",
    summary: "Technical guidance on autopsy protocols, statutory compliance, and records.",
    overview: "Guidance on autopsy protocols, time-since-death assessment, artifact identification, and documentation in complex or contested cases.",
    situations: [
      "Custodial death, suspected negligence, or dowry-death examination",
      "A medical board is being formed for a contested or exhumation autopsy",
      "Autopsy findings may reflect decomposition artifacts",
      "Viscera preservation is needed in suspected poisoning",
      "A preliminary report needs review before the final opinion"
    ],
    deliverables: [
      "Guidance on complete cranial, thoracic, and abdominal examination",
      "Viscera collection and preservation, including suitable preservative selection (such as saturated sodium chloride where indicated), no preservative where appropriate, and FSL dispatch",
      "Interpretation of histopathology and toxicology results",
      "Photography and videography protocol guidance",
      "Review of postmortem report wording, chronology, and organ weights"
    ],
    focus: [
      "Chronological external and internal examination notes",
      "Clear cause-of-death terminology",
      "Applicable NHRC requirements for custodial-death cases"
    ],
    timing: "Immediate protocol guidance for ongoing cases. Document review in 48 hours."
  },
  {
    group: "Case review",
    title: "Medical Negligence Case Discussion",
    summary: "Confidential review of clinical timelines, records, and standards of care.",
    overview: "Review of case records, consent, and complication timelines to identify strengths and vulnerabilities in a professional response.",
    situations: [
      "A consumer commission complaint has been received",
      "A State Medical Council or NMC inquiry has begun",
      "A complaint or police case alleges a negligent act",
      "An adverse outcome has led to a professional complaint",
      "Clinical management needs comparison with accepted guidance"
    ],
    deliverables: [
      "Audit of case sheets, medication records, and informed consent",
      "Comparison with relevant clinical practice guidelines",
      "Scientific references and relevant Bolam and Jacob Mathew precedents",
      "Help preparing factual replies to grievance committees",
      "Assessment of duty of care, diagnostic diligence, and alleged recklessness",
      "Reconstruction of the patient-care timeline"
    ],
    focus: [
      "Clear chronology of critical decisions",
      "Identification of documentation gaps",
      "Evidence-based review against peer-accepted standards of care"
    ],
    timing: "Strategy discussion scheduled within 24 hours of brief submission."
  },
  {
    group: "Hospitals & other matters",
    title: "Hospital Management Issues",
    summary: "Medico-legal procedures, institutional risk, and staff training.",
    overview: "Advisory for hospital management and clinical leaders on emergency intake, documentation, discharge, patient disputes, and operational safeguards.",
    situations: [
      "A hospital needs to draft or update medico-legal SOPs",
      "Brought-dead, body handover, or police-intimation procedures need review",
      "LAMA or refusal-of-treatment records need improvement",
      "Staff need guidance for patient disputes, mob violence, or media inquiries",
      "Emergency, ICU, or surgical teams need MLC documentation training",
      "A hospital needs a response plan for an adverse incident or media inquiry"
    ],
    deliverables: [
      "Audit of admission, emergency, and discharge workflows",
      "SOPs for MLC registers, consent, and specimen custody",
      "Risk review for clinical departments",
      "Training workshops for doctors, nurses, and administrators",
      "Guidance for consistent EHR templates and consent procedures",
      "Timestamped communication logs between consultants and patient families"
    ],
    focus: [
      "Timestamped communications",
      "Consistent documentation across departments",
      "Institutional safeguards and staff procedures"
    ],
    timing: "Institutional audits and training are planned around the hospital schedule."
  },
  {
    group: "Hospitals & other matters",
    title: "Other MLC Issues",
    summary: "Tailored help for toxicology, certification, and other complex questions.",
    overview: "Consultation for matters that do not fit a standard category, including poisoning, mass-casualty records, age estimation, fitness certification, and cross-agency reporting.",
    situations: [
      "Severe or unusual clinical poisoning",
      "Age-estimation examination for a legal proceeding",
      "Medical-fitness certification for custody or trial",
      "Contested death certificate, insurance claim, or forensic query",
      "Multiple agencies are involved in an investigation",
      "A matter involves mass-casualty records, mental-health certification, or statutory cross-reporting"
    ],
    deliverables: [
      "Toxicology case-management advice and monitoring considerations",
      "Regulatory liaison guidance",
      "Review of historical records in long-pending proceedings",
      "Advice on confidentiality and mandatory reporting questions",
      "Consultation tailored to a hospital or practice",
      "Alignment with relevant POCSO, NDPS, and Mental Healthcare Act requirements"
    ],
    focus: [
      "Objective and impartial documentation",
      "Evidence-based toxicology guidance",
      "Relevant statutory requirements"
    ],
    timing: "Urgent toxicology and custody matters are prioritized."
  }
];

const faqs = [
  ["Who is eligible to request a consultation?", "Consultations are offered to doctors, medical practitioners, and healthcare facilities."],
  ["What information should I prepare?", "Bring a high-level summary, your specialty or role, and the practice or facility context. Avoid identifiable patient records in the initial request. The public site says detailed case material can be reviewed once a consultation is confirmed."],
  ["Are consultations online or in person?", "Consultations may be by video, phone, or in person, depending on the matter and preference."],
  ["What types of MLC cases are covered?", "Advice covers injury examination, weapon and clothing evidence, final opinions, police queries and court summons, postmortem protocols, medical-negligence discussions, hospital management, and other medico-legal matters."],
  ["Can Dr. Shukla advise on postmortem documentation?", "The site describes guidance on postmortem procedures, statutory compliance, documentation standards, and related medico-legal formalities."],
  ["How is information handled?", "The public FAQ says consultation details are used for advisory purposes and are disclosed to third parties only with explicit consent. This local preview does not collect or transmit information; the live site's data retention and sharing practices were not independently verified."],
  ["Does consultation replace legal representation?", "No. The advisory is intended to support, not replace, formal legal representation. Engage a qualified advocate for formal legal proceedings."],
  ["How quickly should I expect a response?", "The public FAQ states an initial acknowledgment within one business day, followed by scheduling. The live delivery process was not verified in this review."],
  ["Is there a consultation fee?", "The public FAQ says fees and engagement terms are discussed during initial acknowledgment after the scope is understood."],
  ["Can a hospital request ongoing support?", "The public FAQ says clinics and hospitals may request ongoing advisory to strengthen documentation, reduce professional risk, and address administrative issues."]
];

function renderList(items) {
  return items.map((item) => `<li>${item}</li>`).join("");
}

function renderServices() {
  const groups = [...new Set(services.map((service) => service.group))];
  const root = document.querySelector("#service-list");
  root.innerHTML = groups.map((group) => {
    const rows = services.filter((service) => service.group === group).map((service) => {
      const category = service.title.replaceAll("&", "and");
      return `
        <details class="service" id="service-${services.indexOf(service)}">
          <summary>
            <span class="service-title"><strong>${service.title}</strong><span>${service.summary}</span><span class="service-timing"><strong>Published timing</strong> ${service.timing}</span></span>
          </summary>
          <div class="service-content">
            <p>${service.overview}</p>
            <p class="service-timing-detail"><strong>Timing:</strong> ${service.timing}</p>
            <div class="service-facts">
              <div><h4>When this may help</h4><ul>${renderList(service.situations)}</ul></div>
              <div><h4>Advisory may include</h4><ul>${renderList(service.deliverables)}</ul></div>
            </div>
            <div class="service-facts service-notes">
              <div><h4>Documentation focus</h4><ul>${renderList(service.focus)}</ul></div>
            </div>
            <div class="service-foot">
              <p>Callback windows are scheduling preferences. The practice states an initial acknowledgment target of one business day.</p>
              <a class="button" href="#consultation" data-category="${category}">Request a callback</a>
            </div>
          </div>
        </details>`;
    }).join("");
    return `<section class="service-group" aria-label="${group}"><h3>${group}</h3><div class="service-list">${rows}</div></section>`;
  }).join("");
}

function renderFaqs() {
  document.querySelector("#faq-list").innerHTML = faqs.map(([question, answer]) => `
    <details class="faq-item"><summary>${question}</summary><p>${answer}</p></details>
  `).join("");
}

renderServices();
renderFaqs();

const categorySelect = document.querySelector("#category");
for (const service of services) {
  const option = document.createElement("option");
  option.value = service.title.replaceAll("&", "and");
  option.textContent = service.title;
  categorySelect.append(option);
}

document.querySelectorAll("[data-category]").forEach((link) => {
  link.addEventListener("click", () => {
    categorySelect.value = link.dataset.category;
  });
});

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("#primary-nav");
menuToggle.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!open));
  nav.classList.toggle("is-open", !open);
});

nav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    nav.classList.remove("is-open");
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.classList.contains("is-open")) {
    nav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.focus();
  }
});

const sections = [...document.querySelectorAll("main section[id]")];
const navigationLinks = [...document.querySelectorAll(".primary-nav a[href^='#']")];
const activeSectionObserver = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    for (const link of navigationLinks) {
      if (link.getAttribute("href") === `#${entry.target.id}`) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    }
  }
}, { rootMargin: "-25% 0px -65% 0px" });
sections.forEach((section) => activeSectionObserver.observe(section));

const form = document.querySelector("#consultation-form");
const formStatus = document.querySelector("#form-status");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  formStatus.hidden = false;
  formStatus.textContent = "Preview complete. No request was sent or saved. To contact the practice, use drpawan.medicolegal@gmail.com.";
  formStatus.focus();
});
