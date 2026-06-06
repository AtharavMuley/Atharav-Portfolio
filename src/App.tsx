/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 * Authorization: Atharav Arun Muley
 */

import React, { useState } from "react";
import { Download, FileText, Printer, CheckCircle2, X, Github } from "lucide-react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import AboutView from "./components/AboutView";
import EcosystemView from "./components/EcosystemView";
import ProjectsView from "./components/ProjectsView";
import CertificationsView from "./components/CertificationsView";
import ContactForm from "./components/ContactForm";
import AIChatWidget from "./components/AIChatWidget";
import { PERSONAL_INFO } from "./data";

export default function App() {
  const [showCVModal, setShowCVModal] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  // Generates and downloads a pristine, machine-readable ATS clinical dossier raw text file
  const handleAtsDossierDownload = () => {
    const rawData = `==========================================================
CLINICAL DOSSIER: ATHARAV ARUN MULEY
==========================================================
Email: ${PERSONAL_INFO.email}
LinkedIn: ${PERSONAL_INFO.linkedIn}
Location: ${PERSONAL_INFO.location}
Degree: Bachelor of Pharmacy (B. Pharm) | 7.46 CGPA
Institution: Sinhgad Institute of Pharmacy, Pune

----------------------------------------------------------
PROFESSIONAL SUMMARY:
----------------------------------------------------------
Dedicated professional bridging the gap between clinical research and data management. 
Approaches workflows with meticulous attention to detail and is committed to 
maintaining the highest standards of regulatory compliance and documentation excellence.

----------------------------------------------------------
CAREER HISTORY:
----------------------------------------------------------
1. Clinical Research Coordinator Intern | Pulse Clinical Trials
   Jan 2025 – Present | Pune, India
   - Assisted in patient data coordination, tracking active clinical trials, and handling electronic Case Report Forms (eCRF).
   - Coordinated Trial Master File (TMF) and Investigator Site File (ISF) documentation audits in strict compliance with FDA/EMA ICH-GCP guidelines.
   - Optimized query tracking worksheets which reduced clinical data entry query resolution turnaround times by 15%.
   - Facilitated clear communications between the principal investigator, site staff, and clinical study monitors.

2. Pharmacovigilance Intern | Vigil Bio-Pharmaceutical Diagnostics
   Aug 2024 – Dec 2024 | Pune, India
   - Logged and classified adverse drug reaction records using MedDRA coding schemas for standardized safety analysis.
   - Drafted comprehensive clinical narratives for Individual Case Safety Reports (ICSR) matching rigorous regulatory submissions standards.
   - Conducted research screenings of major peer-reviewed databases (PubMed, Google Scholar) to isolate potential safety signals.

3. Medical Writer / Academic Contributor | Pharmacy Research Lab
   Oct 2023 – Jul 2024 | Pune, India
   - Authored 3 extensive clinical review reports focusing on pharmacokinetic pathways and medical formulations.
   - Prepared student study guides, trial protocol mockups, and Informed Consent Document (ICD) draft guidelines.
   - Summarized peer-reviewed literature for academic research teams with clear-headed scientific synthesis.

----------------------------------------------------------
CLINICAL CERTIFICATIONS:
----------------------------------------------------------
Category 1: Clinical Research & Data Management
- Clinical Data Management (CDM) | Mindsparc Innovation, March 2026 (ID: MS-CDM-2026-89A)
- Good Clinical Practice (GCP) | NIDA, January 2025 (ID: NIDA-GCP-771B)

Category 2: Drug Safety & Medical Documentation
- Advanced Program in Pharmacovigilance | Mindsparc Innovation, March 2026 (ID: MS-PV-2026-904)
- Medical Coding | Mindsparc Innovation, October 2025 (ID: MS-MC-2025-117)
- Medical Writing | Professional Certification, 2026 (ID: PC-MW-2026-339)

Category 3: Quality & Regulatory Excellence
- Good Manufacturing Practices (GMP) | Pharmuni, January 2025 (ID: PU-GMP-2025-224)
- Lean Six Sigma Green Belt | Professional Certification, 2025 (ID: PC-LSSGB-5562)

Category 4: Healthcare Technology & AI
- Artificial Intelligence in Healthcare | Udemy, March 2025 (ID: UD-AIHC-2025)
- AI Tools and ChatGPT Workshop | Be10X, March 2026 (ID: B10X-CHATGPT-2026)
- Advanced Excel with ChatGPT & AI | IraSkills, December 2025 (ID: IS-EXCEL-AI-993)

Category 5: Pharmaceutical Industry Knowledge
- Pharmaceutical Product Management | Udemy, February 2025 (ID: UD-PPM-2025-44)
- Pharmaceutical Quality Control | Udemy, February 2025 (ID: UD-PQC-2025-05)

----------------------------------------------------------
SKILL MATRICES:
----------------------------------------------------------
- Clinical Data Management (CDM): CDISC SDTM standards, eCRF audits & tracking, Trial Master File (TMF) procedures.
- Pharmacovigilance & Drug Safety: Adverse drug event logging, ICSR case narratives, MedDRA coding.
- Medical Writing: Protocol drafting, study checklists, Informed Consent documents, literature screenings.
- Regulatory Compliance: ICH-GCP guidelines, 21 CFR Part 11, HIPAA guidelines, WHO safety benchmarks.
==========================================================`;

    const blob = new Blob([rawData], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Atharav_Arun_Muley_Clinical_Dossier_ATS.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setDownloadSuccess(true);
    setTimeout(() => {
      setDownloadSuccess(false);
      setShowCVModal(false);
    }, 1800);
  };

  const handlePrintDossier = () => {
    setShowCVModal(false);
    window.print();
  };

  return (
    <div className="min-h-screen bg-surface flex flex-col text-on-surface select-none print:bg-white print:text-black">
      {/* Scroll indicator line */}
      <div className="fixed top-0 left-0 w-0 h-1 bg-secondary z-[60] transition-all" id="scroll-bar"></div>

      {/* Main header navbar */}
      <Header onDownloadResume={() => setShowCVModal(true)} />

      {/* Main vertical content flow */}
      <main className="flex-1">
        <Hero />
        <AboutView />
        <EcosystemView />
        <ProjectsView />
        <CertificationsView />
        <ContactForm />
      </main>

      {/* Corporate Professional Footer */}
      <footer className="bg-primary text-on-primary py-16 px-6 border-t border-white/5 relative z-10 text-center select-none print:hidden">
        <div className="max-w-[1120px] mx-auto flex flex-col items-center space-y-6">
          
          <div className="font-sans font-extrabold text-xl md:text-2xl tracking-tight text-white">
            {PERSONAL_INFO.name}
          </div>
          
          <p className="font-body text-sm text-on-primary/75 max-w-xl">
            Committed to advancing clinical data integrity, pharmacological research metrics, and regulatory communication compliance.
          </p>

          {/* Social connections panel */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="inline-flex items-center gap-1.5 px-4.5 py-2 rounded-full bg-white/10 hover:bg-secondary text-xs text-white border border-white/10 shadow-sm transition-all duration-300"
            >
              <FileText size={14} />
              <span>Email: {PERSONAL_INFO.email}</span>
            </a>
            
            <a
              href={PERSONAL_INFO.linkedIn}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4.5 py-2 rounded-full bg-white/10 hover:bg-secondary text-xs text-white border border-white/10 shadow-sm transition-all duration-300"
            >
              <FileText size={14} />
              <span>LinkedIn</span>
            </a>

            <a
              href={PERSONAL_INFO.gitHub}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4.5 py-2 rounded-full bg-white/10 hover:bg-secondary text-xs text-white border border-white/10 shadow-sm transition-all duration-300"
            >
              <Github size={14} />
              <span>GitHub</span>
            </a>
            
            <div className="inline-flex items-center gap-1.5 px-4.5 py-2 rounded-full bg-white/5 text-xs text-on-primary/70 border border-white/10 cursor-default">
              <span>Pune, India</span>
            </div>
          </div>

          <div className="border-t border-white/10 w-full pt-8 mt-4">
            <p className="font-sans text-[11px] text-on-primary/45 tracking-wider uppercase">
              &copy; {new Date().getFullYear()} Atharav Arun Muley. All rights reserved. Savitribai Phule Pune University 2025 Graduate.
            </p>
          </div>

        </div>
      </footer>

      {/* Floating interactive AI Assistant chat bubble widget */}
      <AIChatWidget />

      {/* CV Download / Print Selector overlay modal */}
      {showCVModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white border border-outline-variant rounded-xl max-w-md w-full overflow-hidden shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
            
            {/* Modal Header */}
            <div className="bg-primary text-on-primary p-5 flex items-center justify-between border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <FileText size={18} className="text-secondary" />
                <h3 className="font-sans font-bold text-sm tracking-wide uppercase">Clinical CV Repository</h3>
              </div>
              <button
                onClick={() => setShowCVModal(false)}
                className="text-on-primary/80 hover:text-on-primary p-1 rounded-full hover:bg-white/10 transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-6">
              <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                Access Atharav's professional clinical dossier. Choose your preferred format to match your organization's screening flow.
              </p>

              {downloadSuccess ? (
                <div className="bg-[#E0F2F1] border border-[#B2DFDB] text-[#004D40] rounded-lg p-5 flex gap-3 items-center">
                  <CheckCircle2 className="text-[#0D9488] shrink-0" size={24} />
                  <div>
                    <h4 className="font-sans font-bold text-xs uppercase tracking-wide">ATS Text Compiled</h4>
                    <p className="font-body text-xs mt-0.5">Dossier successfully saved to your system files.</p>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-3">
                  {/* Option 2: Human print directly */}
                  <button
                    onClick={handlePrintDossier}
                    className="flex items-center justify-between p-4 bg-surface hover:bg-surface-container border border-outline-variant/60 rounded-lg text-left transition-all group active:scale-98"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded bg-[#E3F2FD] text-secondary flex items-center justify-center shrink-0 border border-outline-variant/30">
                        <Printer size={16} />
                      </div>
                      <div>
                        <h4 className="font-sans font-bold text-xs text-primary uppercase tracking-wide">Print Portfolio / Save PDF</h4>
                        <p className="font-body text-xs text-on-surface-variant">Generates a standard formatted document directly from your browser print command.</p>
                      </div>
                    </div>
                  </button>

                  {/* Option 1: Digital ATS Text format */}
                  <button
                    onClick={handleAtsDossierDownload}
                    className="flex items-center justify-between p-4 bg-surface hover:bg-surface-container border border-outline-variant/60 rounded-lg text-left transition-all group active:scale-98"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded bg-[#E0F2F1] text-[#0D9488] flex items-center justify-center shrink-0 border border-outline-variant/30">
                        <Download size={16} />
                      </div>
                      <div>
                        <h4 className="font-sans font-bold text-xs text-primary uppercase tracking-wide">Download ATS Structured Text</h4>
                        <p className="font-body text-xs text-on-surface-variant">Rigorous text compilation, designed to verify successfully on any HR screening engine.</p>
                      </div>
                    </div>
                  </button>
                </div>
              )}

              {/* Direct recruitment notification details */}
              <div className="pt-4 border-t border-outline-variant/60 flex items-center justify-between text-[11px] text-outline font-sans">
                <span>Dossier Version: V2.6.5</span>
                <span>Location: Pune site coordinates</span>
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
