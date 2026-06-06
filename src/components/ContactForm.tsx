/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Mail, Send, Linkedin, Github, MapPin, CheckCircle } from "lucide-react";
import { PERSONAL_INFO } from "../data";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    organization: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    setIsSubmitting(true);
    // Simulate API dispatch latency
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({ name: "", email: "", organization: "", message: "" });
    }, 1200);
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-white relative">
      <div className="max-w-[1120px] mx-auto px-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Contact Information & Channels */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <span className="font-sans font-bold text-[10px] tracking-widest text-[#0D9488] uppercase bg-[#E0F2F1] px-3 py-1 rounded-full border border-[#B2DFDB] shadow-sm">
                Inquire Directly
              </span>
              <h2 className="font-sans font-bold text-2xl md:text-3xl text-primary tracking-tight">
                Let's Connect
              </h2>
              <div className="w-12 h-1 bg-[#00658d] rounded-full mt-3"></div>
              <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                Thank you for reviewing my AI-powered clinical dossier. I am actively seeking positions in clinical trials, safety database administration, and regulatory writing. Don't hesitate to reach out!
              </p>
            </div>

            {/* Direct Channel Tiles */}
            <div className="space-y-4">
              
              {/* Email Card */}
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="flex items-center gap-4 bg-surface-container-low border border-outline-variant/65 rounded-lg p-4 shadow-sm hover:border-secondary/40 hover:bg-surface-container transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-full bg-primary-fixed text-primary flex items-center justify-center shrink-0 border border-outline-variant/50">
                  <Mail size={18} />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-xs text-primary uppercase tracking-wider">Email Correspondence</h4>
                  <p className="font-body text-sm text-[#00658d] hover:underline font-medium break-all">
                    {PERSONAL_INFO.email}
                  </p>
                </div>
              </a>

              {/* LinkedIn Card */}
              <a
                href={PERSONAL_INFO.linkedIn}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 bg-surface-container-low border border-outline-variant/65 rounded-lg p-4 shadow-sm hover:border-secondary/40 hover:bg-surface-container transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-full bg-primary-fixed text-primary flex items-center justify-center shrink-0 border border-outline-variant/50">
                  <Linkedin size={18} />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-xs text-primary uppercase tracking-wider">LinkedIn Handle</h4>
                  <p className="font-body text-sm text-[#00658d] hover:underline font-medium break-all">
                    linkedin.com/in/atharav-muley
                  </p>
                </div>
              </a>

              {/* GitHub Card */}
              <a
                href={PERSONAL_INFO.gitHub}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 bg-surface-container-low border border-outline-variant/65 rounded-lg p-4 shadow-sm hover:border-secondary/40 hover:bg-surface-container transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-full bg-primary-fixed text-primary flex items-center justify-center shrink-0 border border-outline-variant/50">
                  <Github size={18} />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-xs text-primary uppercase tracking-wider">GitHub Repository</h4>
                  <p className="font-body text-sm text-[#00658d] hover:underline font-medium break-all">
                    github.com/AtharavMuley
                  </p>
                </div>
              </a>

              {/* Location Card */}
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(PERSONAL_INFO.location)}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 bg-surface-container-low border border-outline-variant/65 rounded-lg p-4 shadow-sm hover:border-secondary/40 hover:bg-surface-container transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-full bg-secondary-fixed text-secondary flex items-center justify-center shrink-0 border border-outline-variant/50">
                  <MapPin size={18} />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-xs text-primary uppercase tracking-wider">Situs Location</h4>
                  <p className="font-body text-sm text-[#00658d] hover:underline font-medium">
                    {PERSONAL_INFO.location}
                  </p>
                </div>
              </a>

            </div>

            {/* Scientific branding stamp */}
            <div className="text-[11px] font-sans font-semibold text-outline tracking-wider uppercase">
              ATHARAV ARUN MULEY — Savitribai Phule Pune University B.Pharm (2025 Graduate)
            </div>

          </div>

          {/* Recruiters Inquiry Form */}
          <div className="lg:col-span-7 bg-surface-container-lowest border border-outline-variant/60 p-6 md:p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col justify-center">
            {submitted ? (
              <div className="text-center py-8 space-y-4 animate-in fade-in zoom-in-95 duration-300">
                <div className="w-14 h-14 bg-[#E0F2F1] text-[#0D9488] rounded-full flex items-center justify-center mx-auto border border-[#B2DFDB]">
                  <CheckCircle size={32} />
                </div>
                <div className="space-y-1">
                  <h3 className="font-sans font-bold text-lg text-primary">Inquiry Dispatched Successfully</h3>
                  <p className="font-body text-sm text-on-surface-variant max-w-sm mx-auto">
                    Thank you! Your clinical inquiry has been received. Atharav will review the guidelines and initiate correspondence shortly.
                  </p>
                </div>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 border border-outline-variant text-on-surface-variant font-sans font-bold text-xs uppercase tracking-wider px-4 py-2 rounded hover:bg-surface-container transition-colors"
                >
                  Draft Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name field */}
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="font-sans font-bold text-[10px] text-primary uppercase tracking-wider">
                      Your Name <span className="text-secondary">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Dr. Sarah Jenkins"
                      className="w-full bg-surface-container-low border border-outline-variant text-on-surface text-sm rounded px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-all"
                    />
                  </div>

                  {/* Email field */}
                  <div className="space-y-1.5">
                    <label htmlFor="email" className="font-sans font-bold text-[10px] text-primary uppercase tracking-wider">
                      Your Email <span className="text-secondary">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. s.jenkins@pulse-trials.com"
                      className="w-full bg-surface-container-low border border-outline-variant text-on-surface text-sm rounded px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-all"
                    />
                  </div>
                </div>

                {/* Organization field */}
                <div className="space-y-1.5">
                  <label htmlFor="organization" className="font-sans font-bold text-[10px] text-primary uppercase tracking-wider">
                    Organization / Company
                  </label>
                  <input
                    type="text"
                    id="organization"
                    value={formData.organization}
                    onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                    placeholder="e.g. CRO, Bio-Pharm Industries, Site Consortium"
                    className="w-full bg-surface-container-low border border-outline-variant text-on-surface text-sm rounded px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-all"
                  />
                </div>

                {/* Message field */}
                <div className="space-y-1.5">
                  <label htmlFor="message" className="font-sans font-bold text-[10px] text-primary uppercase tracking-wider">
                    Correspondence Inquiry Details <span className="text-secondary">*</span>
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Provide trial outlines, hiring parameters, or feedback guidelines..."
                    className="w-full bg-surface-container-low border border-outline-variant text-on-surface text-sm rounded px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-all resize-none"
                  />
                </div>

                {/* Action button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-container text-on-primary font-sans font-bold text-xs uppercase tracking-wider py-3.5 rounded transition-all duration-150 shadow-sm active:scale-98 disabled:opacity-50"
                >
                  <Send size={14} />
                  {isSubmitting ? "Dispatching Dossier Link..." : "Send Correspondence Inquiry"}
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
