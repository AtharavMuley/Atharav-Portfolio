/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { FolderGit, Check, ArrowUpRight, Code } from "lucide-react";
import { PROJECTS } from "../data";
import { ProjectItem } from "../types";

export default function ProjectsView() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = ["All", "Clinical Data", "Pharmacovigilance", "Medical Writing", "Research"];

  const filteredProjects = activeCategory === "All"
    ? PROJECTS
    : PROJECTS.filter(p => p.category === activeCategory);

  return (
    <section id="projects" className="py-20 md:py-28 bg-white relative">
      <div className="max-w-[1120px] mx-auto px-6">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h2 className="font-sans font-bold text-2xl md:text-3xl text-primary tracking-tight">
              Featured Clinical Projects
            </h2>
            <div className="w-12 h-1 bg-[#00658d] rounded-full mt-3"></div>
            <p className="font-body text-sm text-on-surface-variant max-w-xl mt-3">
              Experimental platforms, CDISC pipelines, and checklists designed during coursework and internships to optimize clinical accuracy.
            </p>
          </div>

          {/* Tab Filter controls */}
          <div className="flex flex-wrap gap-2 pt-2 md:pt-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`font-sans font-semibold text-xs tracking-wider px-3 py-1.5 rounded transition-all duration-200 uppercase ${
                  activeCategory === cat
                    ? "bg-primary text-on-primary shadow-sm"
                    : "bg-surface-container text-on-surface-variant hover:bg-surface-container-high hover:text-primary"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Bento/Grid list of clinical research and validation projects */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((proj) => {
            // Pick a badge accent based on category
            const isCode = proj.tags.some(t => t.toLowerCase().includes("python") || t.toLowerCase().includes("sql") || t.toLowerCase().includes("cli") || t.toLowerCase().includes("sdtm"));
            
            return (
              <div
                key={proj.id}
                className="bg-surface-container-lowest border border-outline-variant/55 rounded-xl p-6 shadow-sm hover:shadow-md hover:border-secondary/45 transition-all duration-300 flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  {/* Category Indicator & Top Row */}
                  <div className="flex justify-between items-center bg-surface-container/30 px-3 py-2 rounded-lg border border-outline-variant/40">
                    <span className="font-sans font-bold text-[10px] tracking-wider uppercase text-secondary">
                      {proj.category}
                    </span>
                    <div className="flex items-center gap-2">
                      {isCode && (
                        <span className="inline-flex items-center gap-1 text-[10px] bg-primary-fixed text-primary px-2 py-0.5 rounded font-sans font-semibold uppercase">
                          <Code size={10} />
                          Automated
                        </span>
                      )}
                      <span className="w-2 h-2 rounded-full bg-[#0D9488]" />
                    </div>
                  </div>

                  {/* Title & Subheadings */}
                  <div className="space-y-1">
                    <h3 className="font-sans font-bold text-base md:text-lg text-primary group-hover:text-secondary transition-colors duration-200">
                      {proj.title}
                    </h3>
                    <p className="font-sans font-semibold text-xs text-on-surface-variant italic">
                      {proj.subtitle}
                    </p>
                  </div>

                  {/* Body description */}
                  <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                    {proj.description}
                  </p>
                </div>

                {/* Tags section and bottom action indicators */}
                <div className="pt-6 mt-6 border-t border-outline-variant/40 space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {proj.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-sans text-[10px] bg-surface border border-outline-variant/70 px-2.5 py-1 rounded-sm text-on-surface-variant font-medium hover:bg-secondary-container hover:text-on-secondary-container transition-colors duration-150 cursor-default"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Visual expand trigger */}
                  <div className="inline-flex items-center gap-1 text-xs text-secondary font-sans font-bold uppercase tracking-wider group-hover:underline cursor-pointer">
                    <span>Audit Specifications</span>
                    <ArrowUpRight size={13} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* Empty state handles */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-16 border-2 border-dashed border-outline-variant rounded-xl max-w-sm mx-auto mt-6">
            <FolderGit size={32} className="text-outline mx-auto mb-3" />
            <p className="font-sans font-bold text-sm text-primary uppercase tracking-wider">No Projects Found</p>
            <p className="font-body text-xs text-on-surface-variant mt-1">This classification contains future items under drafting.</p>
          </div>
        )}

      </div>
    </section>
  );
}
