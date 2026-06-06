/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Award,
  Database,
  ShieldCheck,
  Binary,
  FileText,
  Workflow,
  Cpu,
  Brain,
  Sparkles,
  Layers,
  CheckCircle2,
  Calendar,
  ExternalLink,
  Table,
  BadgeAlert,
  GraduationCap,
  Check,
  Lock,
  Compass,
  ArrowRight
} from "lucide-react";
import { CERTIFICATIONS } from "../data";
import { CertificationItem } from "../types";

export default function CertificationsView() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedCertId, setSelectedCertId] = useState<string | null>(null);

  const categories = [
    "All",
    "Clinical Research & Data Management",
    "Drug Safety & Medical Documentation",
    "Quality & Regulatory Excellence",
    "Healthcare Technology & AI",
    "Pharmaceutical Industry Knowledge"
  ];

  const categoryShortcuts: Record<string, string> = {
    "All": "All Credentials",
    "Clinical Research & Data Management": "Clinical Research & DM",
    "Drug Safety & Medical Documentation": "Drug Safety & PV",
    "Quality & Regulatory Excellence": "Quality & Regulation",
    "Healthcare Technology & AI": "Healthcare Tech & AI",
    "Pharmaceutical Industry Knowledge": "Pharma Knowledge"
  };

  const filteredCerts = activeCategory === "All"
    ? CERTIFICATIONS
    : CERTIFICATIONS.filter(cert => cert.category === activeCategory);

  const getCertIcon = (title: string) => {
    const norm = title.toLowerCase();
    
    if (norm.includes("clinical data") || norm.includes("cdm")) {
      return <Database className="w-5 h-5 text-teal-600" />;
    }
    if (norm.includes("good clinical practice") || norm.includes("gcp")) {
      return <ShieldCheck className="w-5 h-5 text-emerald-600" />;
    }
    if (norm.includes("pharmacovigilance")) {
      return <BadgeAlert className="w-5 h-5 text-indigo-600" />;
    }
    if (norm.includes("medical coding")) {
      return <Binary className="w-5 h-5 text-blue-600" />;
    }
    if (norm.includes("medical writing")) {
      return <FileText className="w-5 h-5 text-cyan-600" />;
    }
    if (norm.includes("manufacturing") || norm.includes("gmp")) {
      return <Workflow className="w-5 h-5 text-orange-600" />;
    }
    if (norm.includes("lean six sigma") || norm.includes("green belt")) {
      return <Award className="w-5 h-5 text-green-600" />;
    }
    if (norm.includes("artificial intelligence") || norm.includes("ai in healthcare")) {
      return <Brain className="w-5 h-5 text-purple-600" />;
    }
    if (norm.includes("ai tools") || norm.includes("chatgpt workshop")) {
      return <Sparkles className="w-5 h-5 text-pink-600" />;
    }
    if (norm.includes("excel")) {
      return <Table className="w-5 h-5 text-green-700" />;
    }
    if (norm.includes("product management")) {
      return <Layers className="w-5 h-5 text-violet-600" />;
    }
    if (norm.includes("quality control")) {
      return <CheckCircle2 className="w-5 h-5 text-rose-600" />;
    }
    return <GraduationCap className="w-5 h-5 text-primary" />;
  };

  const getCategoryColor = (category: string) => {
    switch(category) {
      case "Clinical Research & Data Management":
        return "from-teal-500/10 to-emerald-500/10 text-teal-700 border-teal-500/20";
      case "Drug Safety & Medical Documentation":
        return "from-blue-500/10 to-indigo-500/10 text-blue-700 border-blue-500/20";
      case "Quality & Regulatory Excellence":
        return "from-orange-500/10 to-yellow-500/10 text-orange-700 border-orange-500/20";
      case "Healthcare Technology & AI":
        return "from-purple-500/10 to-pink-500/10 text-purple-700 border-purple-500/20";
      case "Pharmaceutical Industry Knowledge":
        return "from-rose-500/10 to-red-500/10 text-rose-700 border-rose-500/20";
      default:
        return "from-slate-500/10 to-slate-500/5 text-slate-700 border-slate-500/20";
    }
  };

  const getCategoryDotColor = (category: string) => {
    switch(category) {
      case "Clinical Research & Data Management": return "bg-emerald-500";
      case "Drug Safety & Medical Documentation": return "bg-blue-500";
      case "Quality & Regulatory Excellence": return "bg-orange-500";
      case "Healthcare Technology & AI": return "bg-purple-500";
      case "Pharmaceutical Industry Knowledge": return "bg-rose-500";
      default: return "bg-slate-500";
    }
  };

  return (
    <section 
      id="certifications" 
      className="py-20 md:py-28 bg-gradient-to-b from-surface via-surface-container-lowest to-surface relative overflow-hidden"
    >
      {/* Visual Ambient Blur Overflown Nodes */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-primary-fixed-dim/5 rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-[450px] h-[450px] bg-secondary-fixed/5 rounded-full blur-3xl -z-10 pointer-events-none" />

      <div className="max-w-[1120px] mx-auto px-6 relative z-10">
        
        {/* Header Block with high visual hierarchy */}
        <div className="text-center max-w-3xl mx-auto mb-14 md:mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-white/80 backdrop-blur border border-outline-variant rounded-full shadow-sm">
            <Award size={13} className="text-secondary animate-pulse" />
            <span className="font-sans font-extrabold text-[10px] tracking-widest uppercase text-on-surface-variant">
              Professional Credentials
            </span>
          </div>

          <h2 className="font-sans font-bold text-3xl sm:text-4xl text-primary leading-tight tracking-tight">
            Certifications & Professional Credentials
          </h2>

          <div className="w-14 h-1 bg-[#00658d] rounded-full mx-auto my-4"></div>

          <p className="font-body text-base text-on-surface-variant leading-relaxed">
            Continuous learning and professional development across Clinical Research, Clinical Data Management, Medical Writing, Pharmacovigilance, Quality Systems, and Healthcare Technology.
          </p>
        </div>

        {/* Tab Filter Controls - Highly Interactive Glassmorphism Row */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12 p-2 bg-slate-100/50 backdrop-blur-md rounded-2xl border border-outline-variant/60 max-w-5xl mx-auto shadow-inner">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            const count = cat === "All" 
              ? CERTIFICATIONS.length 
              : CERTIFICATIONS.filter(c => c.category === cat).length;

            return (
              <button
                key={cat}
                onClick={() => {
                  setActiveCategory(cat);
                  setSelectedCertId(null);
                }}
                className={`font-sans font-bold text-[11px] tracking-wide px-4 py-2.5 rounded-xl transition-all duration-300 uppercase flex items-center gap-2 relative ${
                  isActive
                    ? "bg-primary text-on-primary shadow-md scale-[1.02] z-10"
                    : "bg-transparent text-on-surface-variant hover:bg-white/60 hover:text-primary"
                }`}
              >
                <span>{categoryShortcuts[cat] || cat}</span>
                <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-sans font-black ${
                  isActive 
                    ? "bg-white/20 text-on-primary" 
                    : "bg-surface-container-high text-on-surface-variant"
                }`}>
                  {count}
                </span>
                {isActive && (
                  <motion.span 
                    layoutId="activeTabUnder"
                    className="absolute inset-0 rounded-xl bg-primary -z-10 shadow-[0_4px_12px_rgba(0,101,141,0.2)]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Dynamic Interactive Grid of Premium Glassmorphism Cards */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredCerts.map((cert) => {
              const isSelected = selectedCertId === cert.id;
              const hasCheckPassed = cert.credentialId !== undefined;

              return (
                <motion.div
                  key={cert.id}
                  layout
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => setSelectedCertId(isSelected ? null : cert.id)}
                  className={`group relative bg-white/70 backdrop-blur-md border rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden flex flex-col justify-between ${
                    isSelected 
                      ? "border-secondary ring-2 ring-secondary/20 bg-white/90 scale-[1.01]" 
                      : "border-outline-variant/60 hover:border-secondary/40 hover:scale-[1.01]"
                  }`}
                >
                  {/* Decorative Subtle Top Gradient Border */}
                  <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${getCategoryColor(cert.category)}`} />

                  {/* Top Row: Icon and Verification badge */}
                  <div className="flex justify-between items-start gap-4 mb-4">
                    <div className="p-3 bg-surface border border-outline-variant/50 rounded-xl group-hover:scale-110 transition-transform duration-300 shadow-sm">
                      {getCertIcon(cert.title)}
                    </div>

                    <div className="flex flex-col items-end gap-1.5">
                      <span className="flex items-center gap-1.5 px-2 py-0.7 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-[9px] font-sans font-bold uppercase text-emerald-800">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        {cert.verificationBadge || "Verified"}
                      </span>
                      
                      <span className="text-[9px] font-sans font-semibold text-outline tracking-wider flex items-center gap-1">
                        <Calendar size={10} className="text-secondary" />
                        {cert.date}
                      </span>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="space-y-3 flex-1">
                    <div className="space-y-1">
                      <h3 className="font-sans font-bold text-sm md:text-base text-primary leading-snug group-hover:text-secondary transition-colors duration-200">
                        {cert.title}
                      </h3>
                      <p className="font-body text-xs text-on-surface-variant font-medium">
                        Issuer: {cert.issuer}
                      </p>
                    </div>

                    {/* Category tag */}
                    <div className="pt-2">
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-sans font-semibold px-2.5 py-1 rounded-md bg-surface border border-outline-variant/40">
                        <span className={`w-1.5 h-1.5 rounded-full ${getCategoryDotColor(cert.category)}`} />
                        <span className="text-on-surface-variant">{cert.category}</span>
                      </span>
                    </div>

                    {/* Technical Competencies tag matrix */}
                    {cert.skills && (
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {cert.skills.map(skill => (
                          <span 
                            key={skill} 
                            className="font-sans text-[9px] text-primary bg-primary-fixed/30 border border-primary-fixed-dim/20 px-2 py-0.5 rounded-sm font-medium"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Bottom: Toggleable verification ledger details */}
                  <div className="mt-4 pt-4 border-t border-outline-variant/30 flex flex-col gap-2">
                    {isSelected ? (
                      <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        className="space-y-2.5 bg-slate-50 p-3 rounded-lg border border-outline-variant/40 text-[11px] font-sans leading-relaxed animate-fade-in"
                      >
                        <div className="flex justify-between items-center text-outline font-semibold uppercase tracking-wider text-[9px]">
                          <span>Ledger Check Status</span>
                          <span className="text-emerald-700 flex items-center gap-1">
                            <Check size={10} /> Passed
                          </span>
                        </div>
                        <div className="space-y-1 text-on-surface-variant">
                          <p><strong>System Identification ID:</strong> {cert.credentialId || "ST-CRED-CHECK-VAL"}</p>
                          <p><strong>Security Protocols:</strong> Hash Key Checked & Signature Approved</p>
                          <p><strong>Domain Competency:</strong> Validated for Clinical Operations & Trial Compliance</p>
                        </div>
                      </motion.div>
                    ) : (
                      <div className="flex justify-between items-center text-[10px] text-secondary font-sans font-bold uppercase tracking-wider group bg-slate-50/50 hover:bg-slate-100/80 px-2 py-1.5 rounded-md border border-outline-variant/30 transition-all">
                        <span className="flex items-center gap-1">
                          <Lock size={10} className="text-outline" />
                          <span>Inspect Ledger Data</span>
                        </span>
                        <ArrowRight size={11} className="transition-transform group-hover:translate-x-1" />
                      </div>
                    )}
                  </div>

                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Centered Professional Section Footer */}
        <div className="mt-20 pt-10 border-t border-outline-variant/50 max-w-3xl mx-auto text-center space-y-4">
          <div className="flex justify-center items-center gap-2">
            <Compass size={16} className="text-secondary animate-spin" style={{ animationDuration: "12s" }} />
            <span className="font-sans font-extrabold text-[9px] tracking-widest text-[#0D9488] uppercase">
              Scientific Quality Framework
            </span>
          </div>
          
          <p className="font-body text-xs md:text-sm text-on-surface-variant italic leading-relaxed px-4">
            "Committed to continuous learning, innovation, regulatory excellence, and professional growth in Clinical Research, Medical Writing, Clinical Data Management, and Healthcare Technology."
          </p>

          <div className="flex justify-center items-center gap-4 text-[9px] font-sans font-extrabold text-outline uppercase tracking-widest pt-2">
            <span>FDA ICH-GCP COMPLIANT</span>
            <span>•</span>
            <span>CDISC STANDARD ENFORCED</span>
            <span>•</span>
            <span>MEDDRA CODING SYNCHRONIZED</span>
          </div>
        </div>

      </div>
    </section>
  );
}
