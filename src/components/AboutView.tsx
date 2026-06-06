/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  GraduationCap, 
  Award, 
  MapPin, 
  Database, 
  ShieldCheck, 
  Cpu, 
  Terminal, 
  Sparkles, 
  Languages, 
  HeartPulse, 
  Info,
  CheckCircle,
  TrendingUp,
  Brain,
  AppWindow,
  Briefcase
} from "lucide-react";
import { PERSONAL_INFO } from "../data";

export default function AboutView() {
  const [hoveredBadge, setHoveredBadge] = useState<string | null>(null);

  const coreExpertise = [
    "Clinical Data Management",
    "Clinical Data Review & Validation",
    "Data Cleaning & Query Resolution",
    "TMF & eTMF Management",
    "Clinical Trial Documentation",
    "ICSR Processing",
    "Adverse Event Assessment",
    "MedDRA Coding",
    "Literature Screening",
    "Drug Safety Surveillance",
    "Regulatory Compliance",
    "ICH-GCP",
    "Scientific Documentation",
    "Data Integrity",
    "Quality Management"
  ];

  const techPlatforms = [
    "Veeva Vault eTMF",
    "Oracle Argus Safety",
    "EDC Systems",
    "CTMS",
    "Microsoft Excel Advanced",
    "Microsoft Word",
    "Microsoft PowerPoint",
    "Microsoft Outlook",
    "SharePoint",
    "Power BI"
  ];

  const aiDigital = [
    "ChatGPT",
    "Google Gemini",
    "Microsoft Copilot",
    "Perplexity AI",
    "Elicit AI",
    "Consensus AI",
    "Scite AI",
    "ResearchRabbit",
    "NotebookLM",
    "Claude AI"
  ];

  const profAttributes = [
    "Analytical Thinking",
    "Attention to Detail",
    "Problem Solving",
    "Documentation Excellence",
    "Cross-Functional Collaboration",
    "Adaptability",
    "Learning Agility",
    "Professionalism"
  ];

  return (
    <section 
      id="about" 
      className="py-20 md:py-28 bg-[#fdfdfd] relative overflow-hidden"
    >
      {/* Soft background glow nodes */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-b from-[#e0f2fe]/40 to-transparent rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-t from-teal-50/30 to-transparent rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-[1120px] mx-auto px-6 relative z-10">
        
        {/* Title and Subtitle Block */}
        <div className="max-w-3xl mx-auto text-center mb-16 md:mb-24 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-sky-500/5 border border-sky-500/10 rounded-full shadow-sm">
            <Briefcase size={12} className="text-secondary" />
            <span className="font-sans font-bold text-[10px] tracking-widest uppercase text-primary">
              Executive Profile
            </span>
          </div>

          <h2 className="font-sans font-extrabold text-3xl sm:text-4xl text-primary leading-tight tracking-tight">
            About Me & Scientific Vision
          </h2>

          <div className="w-14 h-1 bg-secondary rounded-full mx-auto my-3"></div>

          <p className="font-body text-base text-on-surface-variant leading-relaxed max-w-2xl mx-auto">
            Bridging pharmaceutical science, international compliance standards, and digital intelligence to optimize clinical trials and ensure drug safety.
          </p>
        </div>

        {/* Two-Column Premium Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* LEFT COLUMN: Narrative and Academic Credentialing */}
          <div className="lg:col-span-6 space-y-8">
            
            {/* Executive Bio Panels */}
            <div className="space-y-6 bg-white border border-outline-variant/60 shadow-sm rounded-2xl p-6 md:p-8 hover:shadow-md transition-shadow duration-300 relative">
              <div className="absolute top-4 right-4 text-slate-100 font-sans font-black text-6xl select-none pointer-events-none">
                01
              </div>

              <h3 className="font-sans font-bold text-xs uppercase tracking-widest text-[#0D9488] flex items-center gap-2">
                <HeartPulse size={14} />
                <span>Executive Bio Statement</span>
              </h3>

              <div className="space-y-4 font-body text-sm md:text-base text-on-surface-variant leading-relaxed">
                <p>
                  Bachelor of Pharmacy graduate with practical exposure to <span className="font-semibold text-primary">Clinical Research, Clinical Data Management (CDM), Pharmacovigilance</span>, and <span className="font-semibold text-primary">Medical Writing</span>. Equipped with a strong foundation in pharmaceutical sciences, clinical documentation, regulatory compliance, data integrity, and evidence-based healthcare practices. Passionate about supporting clinical development and patient safety through accurate data management, drug safety surveillance, and quality-focused documentation.
                </p>
                <p>
                  My expertise spans clinical data review and validation, data cleaning, query management, TMF documentation, ICSR processing, adverse event assessment, MedDRA coding, literature screening, and safety data evaluation. I am committed to maintaining the highest standards of compliance, accuracy, and operational excellence throughout the clinical research lifecycle.
                </p>
                <p>
                  Driven by a strong interest in <span className="font-semibold text-primary">Artificial Intelligence</span>, digital transformation, and healthcare innovation, I leverage modern technologies and AI-powered research tools to enhance productivity, improve documentation quality, streamline workflows, and support data-driven decision-making. Combining analytical thinking, attention to detail, and a continuous learning mindset, I strive to bridge science, technology, and healthcare to create meaningful impact.
                </p>
              </div>
            </div>

            {/* Academic Credentialing Panel */}
            <div className="bg-white border border-outline-variant/60 shadow-sm rounded-2xl p-6 space-y-6">
              <h3 className="font-sans font-bold text-xs uppercase tracking-widest text-primary flex items-center gap-2">
                <GraduationCap size={15} />
                <span>Undergraduate Education Achievements</span>
              </h3>

              <div className="grid grid-cols-2 gap-4">
                {/* School Name & affiliation */}
                <div className="col-span-2 bg-slate-50/50 p-4 rounded-xl border border-outline-variant/30 flex gap-3.5">
                   <MapPin size={18} className="text-secondary shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="font-sans font-bold text-xs text-primary">Sinhgad Institute of Pharmacy, Pune</p>
                    <p className="font-body text-xs text-on-surface-variant leading-relaxed">
                      Savitribai Phule Pune University (SPPU) Affiliated.
                      <br />
                      Bachelor of Pharmacy (B.Pharm) — 2025 Graduate.
                    </p>
                  </div>
                </div>

                {/* Additional KPI metric expanded */}
                <div className="col-span-2 bg-slate-50/50 p-4 rounded-xl border border-outline-variant/30 flex flex-col justify-center">
                  <span className="font-sans font-extrabold text-2xl text-[#0D9488] flex items-baseline">
                    12<span className="text-xs text-on-surface-variant font-normal ml-1">Certs</span>
                  </span>
                  <span className="font-sans text-[10px] font-bold text-outline uppercase tracking-wider mt-1">Clinical Credentials & Professional Certifications</span>
                </div>
              </div>

              {/* Languages Supported metadata row */}
              <div className="pt-3 border-t border-outline-variant/30 flex justify-between items-center text-xs">
                <span className="font-sans font-bold text-primary flex items-center gap-1.5 uppercase text-[9px] tracking-wider">
                  <Languages size={13} className="text-secondary" />
                  Supported Languages:
                </span>
                <div className="flex gap-2">
                  {PERSONAL_INFO.languages.map(lang => (
                    <span 
                      key={lang} 
                      className="font-sans text-[10px] text-on-surface-variant font-black bg-slate-100 border border-outline-variant px-2 py-0.5 rounded-md"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>

            </div>

          </div>

          {/* RIGHT COLUMN: Premium Core Competency & Tech Platform Cards */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* 1. Core Expertise Card */}
            <div className="bg-white border border-outline-variant/60 shadow-sm rounded-2xl p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-teal-500/5 rounded-lg border border-teal-500/10">
                  <Database className="w-4 h-4 text-[#0D9488]" />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-sm text-primary uppercase">Core Clinical Expertise</h4>
                  <p className="text-[10px] text-outline">Fundamental domains required by global CRO enterprises</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {coreExpertise.map(skill => (
                  <button
                    key={skill}
                    onMouseEnter={() => setHoveredBadge(skill)}
                    onMouseLeave={() => setHoveredBadge(null)}
                    className={`font-sans text-[11px] px-3 py-1.5 rounded-lg border font-semibold transition-all duration-150 flex items-center gap-1 ${
                      hoveredBadge === skill
                        ? "bg-primary text-on-primary border-primary scale-[1.02] shadow-sm"
                        : "bg-teal-500/5 text-teal-800 border-teal-500/15"
                    }`}
                  >
                    <CheckCircle size={9} className="opacity-70" />
                    <span>{skill}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Technology & Platforms */}
            <div className="bg-white border border-outline-variant/60 shadow-sm rounded-2xl p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-blue-500/5 rounded-lg border border-blue-500/10">
                  <Terminal className="w-4 h-4 text-secondary" />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-sm text-primary uppercase">Technology & Platforms</h4>
                  <p className="text-[10px] text-outline">Core clinical records software platforms</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {techPlatforms.map(skill => (
                  <button
                    key={skill}
                    onMouseEnter={() => setHoveredBadge(skill)}
                    onMouseLeave={() => setHoveredBadge(null)}
                    className={`font-sans text-[11px] px-3 py-1.5 rounded-lg border font-semibold transition-all duration-150 flex items-center gap-1 ${
                      hoveredBadge === skill
                        ? "bg-secondary text-white border-secondary scale-[1.02] shadow-sm"
                        : "bg-blue-500/5 text-blue-800 border-blue-500/15"
                    }`}
                  >
                    <span className="w-1 h-1 rounded-full bg-blue-600 block" />
                    <span>{skill}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 3. AI & Digital Innovation */}
            <div className="bg-white border border-outline-variant/60 shadow-sm rounded-2xl p-6 hover:shadow-md transition-shadow relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/5 rounded-full blur-xl pointer-events-none" />
              
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-purple-500/5 rounded-lg border border-purple-500/10">
                  <Cpu className="w-4 h-4 text-purple-600 animate-pulse" />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-sm text-primary uppercase flex items-center gap-1">
                    <span>AI & Digital Innovation</span>
                    <Sparkles size={11} className="text-purple-600 shrink-0" />
                  </h4>
                  <p className="text-[10px] text-outline">Advanced productivity frameworks & semantic research engines</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {aiDigital.map(skill => (
                  <button
                    key={skill}
                    onMouseEnter={() => setHoveredBadge(skill)}
                    onMouseLeave={() => setHoveredBadge(null)}
                    className={`font-sans text-[11px] px-3 py-1.5 rounded-lg border font-semibold transition-all duration-150 flex items-center gap-1 ${
                      hoveredBadge === skill
                        ? "bg-purple-600 text-white border-purple-600 scale-[1.02] shadow-sm"
                        : "bg-purple-500/5 text-purple-800 border-purple-500/15"
                    }`}
                  >
                    <Sparkles size={9} className="opacity-70 text-purple-600" />
                    <span>{skill}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 4. Professional Attributes */}
            <div className="bg-white border border-outline-variant/60 shadow-sm rounded-2xl p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-slate-500/5 rounded-lg border border-slate-500/10">
                  <ShieldCheck className="w-4 h-4 text-slate-600" />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-sm text-primary uppercase">Professional Attributes</h4>
                  <p className="text-[10px] text-outline">Core behavioral traits for audit stability</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {profAttributes.map(skill => (
                  <button
                    key={skill}
                    onMouseEnter={() => setHoveredBadge(skill)}
                    onMouseLeave={() => setHoveredBadge(null)}
                    className={`font-sans text-[11px] px-3 py-1.5 rounded-lg border font-semibold transition-all duration-150 flex items-center gap-1 ${
                      hoveredBadge === skill
                        ? "bg-slate-700 text-white border-slate-700 scale-[1.02] shadow-sm"
                        : "bg-slate-500/5 text-slate-800 border-slate-500/15"
                    }`}
                  >
                    <span className="w-1 h-1 rounded-full bg-slate-600 block animate-pulse" />
                    <span>{skill}</span>
                  </button>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
