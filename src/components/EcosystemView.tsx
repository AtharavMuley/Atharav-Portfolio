/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion } from "motion/react";
import {
  Database,
  ShieldAlert,
  FileText,
  BrainCircuit,
  Settings2,
  CheckCircle2,
  Terminal,
  Cpu,
  Workflow,
  Sparkles,
  Sheet,
  Search,
  BookOpen,
  ArrowUpRight,
  Monitor,
  GitBranch,
  Layers,
  ChevronRight,
  Info
} from "lucide-react";

interface CompetencyCategory {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  competencies: string[];
  platforms: { name: string; isAi?: boolean; category?: string }[];
  accentColor: string;
  badgeTextColor: string;
  badgeBgColor: string;
}

export default function EcosystemView() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories: CompetencyCategory[] = [
    {
      id: "cdm",
      title: "Clinical Data Management",
      description: "Structured medical database registries compliance, electronic recording system design, and trial documentation workflows matching ICH-GCP specifications.",
      icon: <Database className="w-6 h-6 text-teal-600" />,
      competencies: [
        "Clinical Data Management (CDM)",
        "Clinical Data Review & Validation",
        "Data Cleaning & Query Resolution",
        "Trial Master File (TMF) Management",
        "Clinical Trial Documentation",
        "Regulatory Compliance & ICH-GCP"
      ],
      platforms: [
        { name: "Veeva Vault eTMF" },
        { name: "Electronic Data Capture (EDC)" },
        { name: "Clinical Trial Management Systems (CTMS)" },
        { name: "Microsoft Excel" },
        { name: "Microsoft Word" },
        { name: "SharePoint" }
      ],
      accentColor: "border-teal-500/20 group-hover:border-teal-500/40",
      badgeTextColor: "text-teal-700 bg-teal-50 border-teal-200/50",
      badgeBgColor: "bg-teal-500/10"
    },
    {
      id: "pv",
      title: "Pharmacovigilance & Drug Safety",
      description: "Rigorous case narratives compilation, adverse event codifications, and medical screenings aligned to standard regulatory database submission standards.",
      icon: <ShieldAlert className="w-6 h-6 text-indigo-600" />,
      competencies: [
        "ICSR Processing",
        "Adverse Event Case Management",
        "MedDRA Coding",
        "Narrative Writing",
        "Causality Assessment",
        "Literature Screening & Safety Review"
      ],
      platforms: [
        { name: "Oracle Argus Safety" },
        { name: "MedDRA Browser" },
        { name: "Microsoft Excel" },
        { name: "Microsoft Word" },
        { name: "Safety Databases" },
        { name: "Literature Search Tools" }
      ],
      accentColor: "border-indigo-500/20 group-hover:border-indigo-500/40",
      badgeTextColor: "text-indigo-700 bg-indigo-50 border-indigo-200/50",
      badgeBgColor: "bg-indigo-500/10"
    },
    {
      id: "mw",
      title: "Medical Writing & Scientific Communication",
      description: "Synthesizing complex medical and pharmacological datasets into clear study protocols, investigator brochures, and professional clinical study reports.",
      icon: <FileText className="w-6 h-6 text-sky-600" />,
      competencies: [
        "Medical Writing",
        "Scientific Writing",
        "Clinical Study Reports (CSRs)",
        "Clinical Protocols & Investigator Brochures",
        "Literature Review & Data Interpretation",
        "Regulatory Documentation"
      ],
      platforms: [
        { name: "Microsoft Word" },
        { name: "Microsoft PowerPoint" },
        { name: "Reference Management Tools" },
        { name: "Literature Search Databases" },
        { name: "Document Management Systems" },
        { name: "AI-Assisted Writing Tools", isAi: true }
      ],
      accentColor: "border-sky-500/20 group-hover:border-sky-500/40",
      badgeTextColor: "text-sky-700 bg-sky-50 border-sky-200/50",
      badgeBgColor: "bg-sky-500/10"
    },
    {
      id: "ai",
      title: "Healthcare AI & Digital Innovation",
      description: "Harnessing cutting-edge LLMs and specialized scientific semantic frameworks to accelerate regulatory writing efficiency and systematic review workflows.",
      icon: <BrainCircuit className="w-6 h-6 text-purple-600 animate-pulse" />,
      competencies: [
        "AI-Assisted Clinical Research",
        "AI-Driven Scientific Literature Review",
        "AI-Powered Medical Writing",
        "Healthcare Data Analytics",
        "Intelligent Documentation Management",
        "Digital Health Innovation"
      ],
      platforms: [
        { name: "ChatGPT", isAi: true, category: "Core AI Platform" },
        { name: "Google Gemini", isAi: true, category: "Core AI Platform" },
        { name: "Microsoft Copilot", isAi: true, category: "Core AI Platform" },
        { name: "Perplexity AI", isAi: true, category: "Core AI Platform" },
        { name: "Elicit AI", isAi: true, category: "Discovery AI" },
        { name: "Consensus AI", isAi: true, category: "Discovery AI" },
        { name: "Scite AI", isAi: true, category: "Discovery AI" },
        { name: "Semantic Scholar AI", isAi: true, category: "Discovery AI" },
        { name: "ResearchRabbit", isAi: true, category: "Discovery AI" },
        { name: "NotebookLM", isAi: true, category: "Synthesis AI" },
        { name: "Claude AI", isAi: true, category: "Core AI Platform" },
        { name: "Canva AI", isAi: true, category: "Design AI" },
        { name: "TrialGPT", isAi: true, category: "Clinical Specific" },
        { name: "BioGPT", isAi: true, category: "Clinical Specific" },
        { name: "PubMed AI Search", isAi: true, category: "Discovery AI" },
        { name: "Connected Papers", isAi: true, category: "Discovery AI" },
        { name: "Litmaps", isAi: true, category: "Discovery AI" },
        { name: "Scholarcy", isAi: true, category: "Synthesis AI" },
        { name: "Jenni AI", isAi: true, category: "Writing AI" },
        { name: "Paperpal", isAi: true, category: "Writing AI" },
        { name: "Grammarly Premium AI", isAi: true, category: "Writing AI" },
        { name: "Trinka AI", isAi: true, category: "Writing AI" }
      ],
      accentColor: "border-purple-500/20 group-hover:border-purple-500/40",
      badgeTextColor: "text-purple-700 bg-purple-50 border-purple-200/50",
      badgeBgColor: "bg-purple-500/10"
    },
    {
      id: "prod",
      title: "Digital Productivity & Documentation Ecosystem",
      description: "Advanced data manipulation, document control protocols, and cross-team knowledge workflows utilizing enterprise-grade collaboration frameworks.",
      icon: <Workflow className="w-6 h-6 text-rose-600" />,
      competencies: [
        "Advanced Data Analysis",
        "Business Communication",
        "Scientific Documentation",
        "Presentation Design",
        "Workflow Automation",
        "Knowledge Management"
      ],
      platforms: [
        { name: "Advanced Microsoft Excel" },
        { name: "Microsoft Word" },
        { name: "Microsoft PowerPoint" },
        { name: "Microsoft Outlook" },
        { name: "Google Workspace" },
        { name: "Notion" },
        { name: "SharePoint" },
        { name: "Document Management Systems" },
        { name: "Veeva Vault eTMF" },
        { name: "Electronic Data Capture (EDC)" },
        { name: "Clinical Trial Management Systems (CTMS)" }
      ],
      accentColor: "border-rose-500/20 group-hover:border-rose-500/40",
      badgeTextColor: "text-rose-700 bg-rose-50 border-rose-200/50",
      badgeBgColor: "bg-rose-500/10"
    }
  ];

  const filteredCategories = activeCategory === "All"
    ? categories
    : categories.filter(c => c.title === activeCategory);

  return (
    <section 
      id="expertise" 
      className="py-20 md:py-28 bg-white relative overflow-hidden"
    >
      {/* Decorative Subtle Grid Lines Background */}
      <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,transparent)] pointer-events-none" />
      
      <div className="max-w-[1120px] mx-auto px-6 relative z-10">
        
        {/* Title block modeled on premium scientific organizations */}
        <div className="max-w-3xl mx-auto text-center mb-16 md:mb-24 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-primary/5 rounded-full border border-primary/10">
            <Settings2 size={13} className="text-secondary animate-spin" style={{ animationDuration: "14s" }} />
            <span className="font-sans font-extrabold text-[10px] tracking-widest uppercase text-primary">
              Core Competency Mapping
            </span>
          </div>

          <h2 className="font-sans font-bold text-3xl sm:text-4xl text-primary tracking-tight">
            Core Expertise & Technology Ecosystem
          </h2>

          <div className="w-12 h-1 bg-[#00658d] rounded-full mx-auto my-3"></div>

          <p className="font-body text-base text-on-surface-variant leading-relaxed">
            A comprehensive overview of specialized domains, software suites, and innovative AI protocols aligned with the clinical data parameters required by premium CROs and global bio-pharmaceutical leaders.
          </p>
        </div>

        {/* Tab filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12 max-w-4xl mx-auto">
          <button
            onClick={() => setActiveCategory("All")}
            className={`font-sans font-bold text-[11px] tracking-wide px-4 py-2.5 rounded-xl uppercase transition-all duration-200 ${
              activeCategory === "All"
                ? "bg-primary text-on-primary shadow-sm"
                : "bg-slate-100 text-on-surface-variant hover:bg-slate-200"
            }`}
          >
            All Areas
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.title)}
              className={`font-sans font-bold text-[11px] tracking-wide px-4 py-2.5 rounded-xl uppercase transition-all duration-200 ${
                activeCategory === cat.title
                  ? "bg-primary text-on-primary shadow-sm"
                  : "bg-slate-100 text-on-surface-variant hover:bg-slate-200"
              }`}
            >
              {cat.id === "ai" ? "Healthcare AI" : cat.id === "cdm" ? "CDM" : cat.id === "pv" ? "Drug Safety (PV)" : cat.id === "mw" ? "Medical Writing" : "General Productivity"}
            </button>
          ))}
        </div>

        {/* Categories Stack of Premium Bento Sheets */}
        <div className="space-y-12">
          {filteredCategories.map((cat) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5 }}
              className={`group relative bg-gradient-to-br from-white to-surface-container-low border ${cat.accentColor} rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-xl transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 gap-8`}
            >
              
              {/* Col 1: Summary description and title */}
              <div className="lg:col-span-4 space-y-4 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="inline-flex gap-3 items-center">
                    <div className="p-2.5 bg-white border border-outline-variant/60 rounded-xl shadow-sm">
                      {cat.icon}
                    </div>
                    <h3 className="font-sans font-bold text-lg md:text-xl text-primary">
                      {cat.title}
                    </h3>
                  </div>
                  
                  <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                    {cat.description}
                  </p>
                </div>

                {/* IQVIA, Parexel, CRO-friendly mapping note */}
                <div className="hidden lg:flex items-center gap-2 text-[10px] text-outline font-sans font-semibold tracking-wider uppercase border-t border-outline-variant/40 pt-4">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" />
                  <span>Enforced CRO Skill Standard</span>
                </div>
              </div>

              {/* Col 2: Core Competency List */}
              <div className="lg:col-span-4 space-y-4 border-t lg:border-t-0 lg:border-x border-outline-variant/50 pt-6 lg:pt-0 lg:px-6">
                <h4 className="font-sans font-bold text-[11px] tracking-wider text-primary uppercase flex items-center gap-2">
                  <CheckCircle2 size={13} className="text-[#0D9488]" />
                  <span>Core Competencies</span>
                </h4>

                <div className="grid grid-cols-1 gap-2.5">
                  {cat.competencies.map((comp) => (
                    <div
                      key={comp}
                      className="flex items-start gap-2.5 group/item"
                    >
                      <ChevronRight size={13} className="text-secondary shrink-0 mt-1 transition-transform group-hover/item:translate-x-0.5" />
                      <span className="font-sans text-xs text-on-surface-variant font-medium group-hover/item:text-primary transition-colors">
                        {comp}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Col 3: Technology Platofrm Badges */}
              <div className="lg:col-span-4 space-y-4 pt-6 lg:pt-0">
                <h4 className="font-sans font-bold text-[11px] tracking-wider text-primary uppercase flex items-center gap-2">
                  <Terminal size={13} className="text-secondary" />
                  <span>Software & Platforms</span>
                </h4>

                <div className="flex flex-wrap gap-2">
                  {cat.platforms.map((plat) => (
                    <span
                      key={plat.name}
                      className={`inline-flex items-center gap-1.5 font-sans font-semibold text-[11px] px-3 py-1.5 rounded-md border transition-all duration-150 cursor-default ${
                        plat.isAi
                          ? "bg-purple-500/5 text-purple-700 border-purple-500/20 hover:bg-purple-500 hover:text-white"
                          : "bg-white border-outline-variant/60 text-on-surface-variant hover:border-secondary/45 hover:text-primary hover:shadow-sm"
                      }`}
                    >
                      {plat.isAi && <Sparkles size={11} className="shrink-0 text-purple-600 group-hover:text-white" />}
                      <span>{plat.name}</span>
                      {plat.category && (
                        <span className="text-[8px] opacity-60 font-medium px-1 bg-purple-500/10 rounded">
                          {plat.category}
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>

            </motion.div>
          ))}
        </div>

        {/* Segmented Branding Info Box */}
        <div className="bg-[#f8fafc] border border-outline-variant/50 p-6 rounded-xl mt-16 max-w-4xl mx-auto flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div className="flex gap-3 items-center">
            <Info size={18} className="text-secondary shrink-0" />
            <p className="font-body text-xs text-on-surface-variant max-w-xl">
              <strong>Recruiter System Reference:</strong> This curriculum framework complies directly with recruitment matrix frameworks implemented by global clinical research enterprises including <strong>IQVIA, ICON plc, Parexel, Thermo Fisher, Fortrea</strong>, and <strong>Laboratory Corporation of America</strong>.
            </p>
          </div>
          <button 
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            className="shrink-0 inline-flex items-center gap-1 font-sans font-bold text-[10px] uppercase tracking-wider text-secondary border border-secondary/35 hover:bg-secondary hover:text-white px-4 py-2.5 rounded transition-all duration-150 active:scale-95"
          >
            <span>Inquire Skill Fit</span>
            <ArrowUpRight size={12} />
          </button>
        </div>

      </div>
    </section>
  );
}
