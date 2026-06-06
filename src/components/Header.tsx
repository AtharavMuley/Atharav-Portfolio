/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Menu, X, Download } from "lucide-react";
import { PERSONAL_INFO } from "../data";

interface HeaderProps {
  onDownloadResume: () => void;
}

export default function Header({ onDownloadResume }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      
      // Determine active section based on scroll position
      const sections = ["home", "about", "expertise", "projects", "certifications", "contact"];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160 && rect.bottom >= 160) {
            setActiveTab(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Home", id: "home" },
    { label: "About", id: "about" },
    { label: "Expertise", id: "expertise" },
    { label: "Projects", id: "projects" },
    { label: "Certifications", id: "certifications" },
    { label: "Contact", id: "contact" }
  ];

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of fixed navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <nav
      id="navbar"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md border-b border-outline-variant shadow-sm py-3"
          : "bg-surface/90 backdrop-blur-sm py-4"
      }`}
    >
      <div className="max-w-[1120px] mx-auto px-6 flex justify-between items-center">
        {/* Brand Name */}
        <div 
          onClick={() => scrollToSection("home")}
          className="cursor-pointer flex flex-col"
        >
          <span className="font-sans font-bold text-lg md:text-xl text-primary tracking-tight">
            {PERSONAL_INFO.shortName}
          </span>
          <span className="font-sans font-medium text-[10px] text-secondary tracking-widest uppercase">
            Clinical Portfolio
          </span>
        </div>

        {/* Desktop Navigation Links */}
        <ul className="hidden md:flex gap-6 items-center">
          {navItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => scrollToSection(item.id)}
                className={`font-sans font-semibold text-xs tracking-wider uppercase transition-all duration-200 px-3 py-1.5 rounded hover:bg-surface-container ${
                  activeTab === item.id
                    ? "text-secondary border-b-2 border-secondary rounded-t"
                    : "text-on-surface-variant hover:text-primary"
                }`}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Action Button */}
        <button
          onClick={onDownloadResume}
          className="hidden md:inline-flex items-center gap-2 bg-primary text-on-primary font-sans font-semibold text-xs uppercase tracking-wider px-5 py-2.5 rounded hover:bg-primary-container transition-all duration-200 active:scale-95 shadow-sm"
        >
          <Download size={14} />
          Download Resume
        </button>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-primary hover:bg-surface-container rounded-full transition-colors"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Drawer Navigation */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-outline-variant py-4 px-6 absolute top-full left-0 w-full shadow-lg z-40 transition-all duration-300 animate-in fade-in slide-in-from-top-5">
          <ul className="flex flex-col gap-4">
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => scrollToSection(item.id)}
                  className={`w-full text-left font-sans font-semibold text-sm tracking-wider uppercase py-2 px-3 rounded-md transition-all duration-200 ${
                    activeTab === item.id
                      ? "bg-surface-container text-secondary font-bold"
                      : "text-on-surface-variant hover:bg-surface-container-low hover:text-primary"
                  }`}
                >
                  {item.label}
                </button>
              </li>
            ))}
            <li className="pt-2 border-t border-outline-variant">
              <button
                onClick={() => {
                  setIsOpen(false);
                  onDownloadResume();
                }}
                className="w-full flex items-center justify-center gap-2 bg-primary text-on-primary font-sans font-semibold text-sm uppercase tracking-wider py-3 rounded-md hover:bg-primary-container transition-all duration-150 active:scale-95"
              >
                <Download size={16} />
                Download Resume
              </button>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
