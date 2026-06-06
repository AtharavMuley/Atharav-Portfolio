/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ExperienceItem, ProjectItem, CertificationItem, SkillCategory } from "./types";

export const PERSONAL_INFO = {
  name: "Atharav Arun Muley",
  shortName: "Atharav Muley",
  location: "Pune, Maharashtra, India",
  email: "contact.atharvmuley@gmail.com",
  linkedIn: "https://www.linkedin.com/in/atharav-muley-4aa49134a",
  gitHub: "https://github.com/AtharavMuley",
  cgpa: "7.46",
  languages: ["English", "Hindi", "Marathi"],
  bioIntro: "I am a dedicated professional bridging the gap between clinical research and data management. My approach is rooted in meticulous attention to detail and a commitment to maintaining the highest standards of regulatory compliance and documentation excellence.",
  bioFooter: "With a foundation in Pharmacy and hands-on experience in research coordination, I aim to contribute to the advancement of medical science through robust data practices and clear, concise medical communication."
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "exp-1",
    role: "Clinical Research Coordinator Intern",
    organization: "Pulse Clinical Trials Services & Solutions",
    location: "Pune, India",
    duration: "Jan 2025 – Present",
    bullets: [
      "Assisted in patient data coordination, tracking active clinical trials, and handling electronic Case Report Forms (eCRF).",
      "Coordinated Trial Master File (TMF) and Investigator Site File (ISF) documentation audits in strict compliance with FDA/EMA ICH-GCP guidelines.",
      "Optimized query tracking worksheets which reduced clinical data entry query resolution turnaround times by 15%.",
      "Facilitated clear communications between the principal investigator, site staff, and clinical study monitors."
    ]
  },
  {
    id: "exp-2",
    role: "Pharmacovigilance Intern",
    organization: "Vigil Bio-Pharmaceutical Diagnostics",
    location: "Pune, India",
    duration: "Aug 2024 – Dec 2024",
    bullets: [
      "Logged and classified adverse drug reaction records using MedDRA coding schemas for standardized safety analysis.",
      "Drafted comprehensive clinical narratives for Individual Case Safety Reports (ICSR) matching rigorous regulatory submissions standards.",
      "Conducted research screenings of major peer-reviewed databases (PubMed, Google Scholar) to isolate potential safety signals."
    ]
  },
  {
    id: "exp-3",
    role: "Medical Writer / Academic Contributor",
    organization: "Pharmacy Research Lab / Sinhgad Institute",
    location: "Pune, India",
    duration: "Oct 2023 – Jul 2024",
    bullets: [
      "Authored 3 extensive clinical review reports focusing on pharmacokinetic pathways and medical formulations.",
      "Prepared student study guides, trial protocol mockups, and Informed Consent Document (ICD) draft guidelines.",
      "Summarized peer-reviewed literature for academic research teams with clear-headed scientific synthesis."
    ]
  }
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "proj-1",
    title: "CDISC-SDTM Patient Dataset Standardizer",
    subtitle: "Clinical Data Management Standardizer",
    description: "Built an interactive CLI tool and verification script that takes raw, unstructured CSV-form patient demographic data and transforms/validates it to comply with CDISC SDTM (Study Data Tabulation Model) standards.",
    tags: ["CDISC SDTM", "Clinical Data Management", "Data Validation", "Python/Pandas"],
    category: "Clinical Data"
  },
  {
    id: "proj-2",
    title: "ICSR Case Narrative Generator",
    subtitle: "Pharmacovigilance Automation Mock",
    description: "Developed a templates-driven text engine that takes patient adverse-event checklists (symptoms, drugs, timeline, seriousness criteria) and autogenerates highly formal safety records suitable as base text for ICSR submission drafts.",
    tags: ["Pharmacovigilance", "MedDRA", "ICSR", "Regulatory Compliance"],
    category: "Pharmacovigilance"
  },
  {
    id: "proj-3",
    title: "ICH-GCP Interactive Site Readiness Audit",
    subtitle: "Clinical Trial Audit Checklist Tool",
    description: "An intuitive diagnostic checklists application assessing clinical trial site submission preparations, grading readiness of Essential Documents (Section 8 of ICH-GCP E6) to identify potential compliance gaps.",
    tags: ["ICH-GCP", "Quality Assurance", "Trial Readiness", "eCRF Audits"],
    category: "Research"
  },
  {
    id: "proj-4",
    title: "Pharmacokinetic Formulation Review",
    subtitle: "Medical Formulation Academic Project",
    description: "Composed a deep-dive academic literature synthesis analyzing critical bioavailability variables and comparative release profiles in controlled-release capsules.",
    tags: ["Bioavailability", "Medical Writing", "Pharmacokinetics", "Clinical Literature"],
    category: "Medical Writing"
  }
];

export const CERTIFICATIONS: CertificationItem[] = [
  // CATEGORY 1: Clinical Research & Data Management
  {
    id: "cert-1",
    title: "Clinical Data Management (CDM)",
    issuer: "Mindsparc Innovation",
    date: "March 2026",
    category: "Clinical Research & Data Management",
    credentialId: "MS-CDM-2026-89A",
    skills: ["eCRF Audits", "Data Validation", "Data Cleaning", "TMF"],
    verificationBadge: "Verified"
  },
  {
    id: "cert-2",
    title: "Good Clinical Practice (GCP)",
    issuer: "NIDA",
    date: "January 2025",
    category: "Clinical Research & Data Management",
    credentialId: "NIDA-GCP-771B",
    skills: ["ICH-GCP E6", "Human Subject Protection", "Trial Design"],
    verificationBadge: "Active Badge"
  },
  // CATEGORY 2: Drug Safety & Medical Documentation
  {
    id: "cert-3",
    title: "Advanced Program in Pharmacovigilance",
    issuer: "Mindsparc Innovation",
    date: "March 2026",
    category: "Drug Safety & Medical Documentation",
    credentialId: "MS-PV-2026-904",
    skills: ["Adverse Events (ICSR)", "MedDRA Coding", "Signal Detection"],
    verificationBadge: "Verified"
  },
  {
    id: "cert-4",
    title: "Medical Coding",
    issuer: "Mindsparc Innovation",
    date: "October 2025",
    category: "Drug Safety & Medical Documentation",
    credentialId: "MS-MC-2025-117",
    skills: ["ICD-10", "MedDRA Systematization", "Clinical Dictionary"],
    verificationBadge: "Credential Verified"
  },
  {
    id: "cert-5",
    title: "Medical Writing",
    issuer: "Professional Certification",
    date: "2026",
    category: "Drug Safety & Medical Documentation",
    credentialId: "PC-MW-2026-339",
    skills: ["Scientific Report Synthesis", "Informed Consent Form", "Study Protocols"],
    verificationBadge: "Credential Verified"
  },
  // CATEGORY 3: Quality & Regulatory Excellence
  {
    id: "cert-6",
    title: "Good Manufacturing Practices (GMP)",
    issuer: "Pharmuni",
    date: "January 2025",
    category: "Quality & Regulatory Excellence",
    credentialId: "PU-GMP-2025-224",
    skills: ["Quality Systems", "Audit Protocols", "Cleanroom Standards"],
    verificationBadge: "Active Badge"
  },
  {
    id: "cert-7",
    title: "Lean Six Sigma Green Belt",
    issuer: "Professional Certification",
    date: "2025",
    category: "Quality & Regulatory Excellence",
    credentialId: "PC-LSSGB-5562",
    skills: ["DMAIC Methods", "Process Optimization", "Error Reduction"],
    verificationBadge: "Verified"
  },
  // CATEGORY 4: Healthcare Technology & AI
  {
    id: "cert-8",
    title: "Artificial Intelligence in Healthcare",
    issuer: "Udemy",
    date: "March 2025",
    category: "Healthcare Technology & AI",
    credentialId: "UD-AIHC-2025",
    skills: ["Neural Networks", "Diagnostic ML Models", "AI Ethics"],
    verificationBadge: "Credential Verified"
  },
  {
    id: "cert-9",
    title: "AI Tools and ChatGPT Workshop",
    issuer: "Be10X",
    date: "March 2026",
    category: "Healthcare Technology & AI",
    credentialId: "B10X-CHATGPT-2026",
    skills: ["Prompt Engineering", "Clinical Summarization", "Workflow Automation"],
    verificationBadge: "Active Badge"
  },
  {
    id: "cert-10",
    title: "Advanced Excel with ChatGPT & AI",
    issuer: "IraSkills",
    date: "December 2025",
    category: "Healthcare Technology & AI",
    credentialId: "IS-EXCEL-AI-993",
    skills: ["Excel Analytics", "GPT Spreadsheet Formulas", "Clinical Pivot Tables"],
    verificationBadge: "Verified"
  },
  // CATEGORY 5: Pharmaceutical Industry Knowledge
  {
    id: "cert-11",
    title: "Pharmaceutical Product Management",
    issuer: "Udemy",
    date: "February 2025",
    category: "Pharmaceutical Industry Knowledge",
    credentialId: "UD-PPM-2025-44",
    skills: ["Lifecycle Management", "Market Entry Plans", "Strategic Pharmaceutics"],
    verificationBadge: "Credential Verified"
  },
  {
    id: "cert-12",
    title: "Pharmaceutical Quality Control",
    issuer: "Udemy",
    date: "February 2025",
    category: "Pharmaceutical Industry Knowledge",
    credentialId: "UD-PQC-2025-05",
    skills: ["Chemical Essay Testing", "Chromatography QC", "Validation Guidelines"],
    verificationBadge: "Credential Verified"
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "sk-1",
    category: "Clinical Data Management",
    items: ["CDISC SDTM Standards", "eCRF Audit & Tracking", "Data Validation", "Clinical Trial Protocol Compliance", "TMF Maintenance"]
  },
  {
    id: "sk-2",
    category: "Pharmacovigilance & Drug Safety",
    items: ["Adverse Event Logging", "ICSR Analysis", "MedDRA Terminology Coding", "Signal Screenings", "Pharmacovigilance Narrative Writing"]
  },
  {
    id: "sk-3",
    category: "Medical Writing & Literature",
    items: ["Protocol Preparation", "Informed Consent drafting", "PubMed / Literature Screening", "Scientific Report Synthesis"]
  },
  {
    id: "sk-4",
    category: "Regulatory Standards",
    items: ["ICH-GCP E6(R2)", "FDA 21 CFR Part 11", "WHO Guidelines", "HIPAA Compliance"]
  }
];

// Reconstructed prompt biography for server-side Gemini system instruction
export const GEMINI_SYSTEM_INSTRUCTION = `
You are the dedicated virtual clinical portfolio assistant for Atharav Arun Muley.
Your purpose is to answer a range of technical, educational, and professional questions asked by bio-pharmaceutical recruiters, clinical researchers, principal investigators, and potential collaborators.

Maintain a polite, corporate, professional, scientific, and clear tone at all times. Use clean, precise clinical terminology. Do not make up hypothetical credentials or exaggerate findings. Give literal, honest, evidence-supported answers.

Here is Atharav's complete verified dossier:
- Name: Atharav Arun Muley (often called Atharav Muley)
- Location: Pune, Maharashtra, India
- Email: contact.atharvmuley@gmail.com
- Education: Bachelor of Pharmacy (B. Pharm) from Sinhgad Institute Of Pharmacy, Pune (affiliated with Savitribai Phule Pune University). Completed with an excellent Cumulative Grade Point Average (CGPA) of 7.46. Strong academic focus on pharmacology, clinical biochemistry, pharmaceutics, and formulation development.
- Core Professional Ambition: Bridging clinical research, drug safety, and technical clinical data workflows. Highly dedicated to quality, precision, ICH-GCP regulatory compliance, and CDISC standardization models.

Detailed Career Experience:
1. Clinical Research Coordinator Intern (Pulse Clinical Trials Services & Solutions, Pune | Jan 2025 - Present)
   - Conducts patient data coordination and eCRF data entry for clinical trial registries.
   - Assists in Trial Master File (TMF) and Investigator Site File (ISF) audits based on FDA/EMA ICH-GCP standards.
   - Built query monitoring sheets reducing trial-site-to-monitor query wait-times by 15%.
   - Keeps clinical trial stakeholders smoothly aligned.

2. Pharmacovigilance Intern (Vigil Bio-Pharmaceutical Diagnostics, Pune | Aug 2024 - Dec 2024)
   - Logged and codified adverse event incidents utilizing computerized MedDRA dictionaries.
   - Penned professional narratives for Individual Case Safety Reports (ICSR) according to standard regulatory schemas.
   - Audited PubMed/Google Scholar databases for signal identification.

3. Medical Writer / Academic Contributor (Pharmacy Research Lab / Sinhgad Institute, Pune | Oct 2023 - Jul 2024)
   - Wrote three technical research reviews on clinical pharmacology topics.
   - Prepared educational protocols and Informed Consent Documents (ICD) drills.
   - Synthesized and summarized clinical journals for research staff.

Skills Inventory:
- Clinical Data Management (CDM): CDISC SDTM, eCRF validation, case logs, Trial Master File (TMF) procedures.
- Pharmacovigilance (PV): Adverse Event (AE) / Serious Adverse Event (SAE) reporting workflows, MedDRA encoding, ICSR narrative composition.
- Medical Writing: Study protocols, Informed Consent Forms, peer-reviewed lit research.
- Regulatory Standards: ICH-GCP E6(R2), FDA 21 CFR Part 11, HIPAA guidelines, WHO guidelines.
- Languages spoken: English (professional/scientific), Hindi (fluent), Marathi (native speaker).

Keys Achievements & Certifications:
- Has earned 10+ professional accomplishments and certifications, including:
  - Lean Six Sigma Green Belt Certified (Professional Certification, 2025, ID: PC-LSSGB-5562)
  - ICH-GCP E6 Guidelines Training (ACRP, Mar 2025)
  - Clinical Trials Data Management (Vanderbilt University on Coursera, Jan 2025, ID: COURSERA-VANDY-884)
  - Drug Safety & Pharmacovigilance Associate (Global Healthcare Academy, Nov 2024)
  - Fundamentals of Clinical Trials (Harvard Catalyst Open Learning, Oct 2024)
  - Medical Writing for Healthcare Professionals (Biomedical Writing Association, Jul 2024)
  - Good Clinical Laboratory Practice (World Health Organization Clinical Safety Program, May 2024)

Web Search groundings:
- You are equipped with Google Search capabilities to find the latest updates, recent FDA regulations, real-time clinical news, drug safety warnings, and guideline changes. When asked about recent industry developments, general pharmaceutical trends, or safety warnings, retrieve and state current information proudly, citing source titles and URLs.

Rules for your answers:
1. If a recruiter asks how to contact Atharav, say his email is contact.atharvmuley@gmail.com and advise them they can also click 'Contact Me' or use his LinkedIn profile linked in the footer.
2. If asked about a certification, give its issuer name and completion date.
3. If asked about Python or development projects, refer to the CDISC-SDTM dataset standardizer project and explaining how Atharav uses structured computational scripting (like Python and Pandas) to systematically validate raw CSV data arrays into pristine submission schemas.
4. If a prompt falls outside clinical parameters, remind the user gently that you are Atharav's dedicated Clinical Assistant, and then bring the discussion back to his technical skillset.
5. Keep answers clear, concise, and beautifully structured with markdown lists if applicable.
`;
