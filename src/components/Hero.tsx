/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { ArrowRight, MessageSquare, Check } from "lucide-react";
import { PERSONAL_INFO } from "../data";

export default function Hero() {
  const [typedText, setTypedText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const roles = [
    "Clinical Data Management",
    "Pharmacovigilance",
    "Medical Writing",
    "Clinical Research"
  ];

  // Typewriter effect logic
  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentFullText = roles[roleIndex];

    if (isDeleting) {
      timer = setTimeout(() => {
        setTypedText(currentFullText.substring(0, typedText.length - 1));
      }, 35);
    } else {
      timer = setTimeout(() => {
        setTypedText(currentFullText.substring(0, typedText.length + 1));
      }, 65);
    }

    if (!isDeleting && typedText === currentFullText) {
      timer = setTimeout(() => setIsDeleting(true), 2500); // Pause on completed word
    } else if (isDeleting && typedText === "") {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, roleIndex]);

  // Particle Canvas background logic
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let particles: Particle[] = [];
    let animationFrameId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const mouse = {
      x: null as number | null,
      y: null as number | null,
      radius: 120
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    window.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseleave", handleMouseLeave);

    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;

      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.5) * 0.4;
        this.size = Math.random() * 2 + 1;
      }

      draw() {
        if (!ctx) return;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(0, 101, 141, 0.25)"; // Clinical blue translucent
        ctx.fill();
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        // Bounce borders
        if (this.x < 0 || this.x > width) this.vx = -this.vx;
        if (this.y < 0 || this.y > height) this.vy = -this.vy;

        // Interact with mouse
        if (mouse.x !== null && mouse.y !== null) {
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < mouse.radius) {
            const force = (mouse.radius - distance) / mouse.radius;
            // Push away
            this.x -= dx * force * 0.04;
            this.y -= dy * force * 0.04;
          }
        }

        this.draw();
      }
    }

    const init = () => {
      particles = [];
      const count = Math.min(100, Math.floor((width * height) / 12000));
      for (let i = 0; i < count; i++) {
        particles.push(new Particle());
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      particles.forEach((p) => p.update());

      // Draw connection lines
      for (let a = 0; a < particles.length; a++) {
        for (let b = a + 1; b < particles.length; b++) {
          const dx = particles[a].x - particles[b].x;
          const dy = particles[a].y - particles[b].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 110) {
            const alpha = (110 - dist) / 110 * 0.15;
            ctx.strokeStyle = `rgba(0, 101, 141, ${alpha})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(particles[a].x, particles[a].y);
            ctx.lineTo(particles[b].x, particles[b].y);
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
      init();
    };

    window.addEventListener("resize", handleResize);
    init();
    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      canvas.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  const handleScrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleScrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-[95vh] md:min-h-screen flex items-center pt-20 md:pt-24 pb-12 overflow-hidden bg-surface"
    >
      {/* Background Interactive Network */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full z-0 pointer-events-auto"
      />

      <div className="max-w-[1120px] mx-auto px-6 w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 items-center relative z-10 pointer-events-none">
        
        {/* Banner Copy */}
        <div className="space-y-6 pointer-events-auto lg:col-span-7 flex flex-col items-start">
          
          <div className="flex flex-wrap gap-2.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white rounded-full border border-outline-variant shadow-sm animate-fade-in">
              <span className="w-2.5 h-2.5 rounded-full bg-[#0D9488] animate-pulse"></span>
              <span className="font-sans font-semibold text-[11px] tracking-wider uppercase text-on-surface-variant">
                Open For Opportunities
              </span>
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-800 rounded-full border border-emerald-200 shadow-sm animate-fade-in">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="font-sans font-bold text-[10px] tracking-wider uppercase">
                Lean Six Sigma Green Belt Certified
              </span>
            </div>
          </div>

          <div className="space-y-4">
            <h1 className="font-sans font-bold text-3xl sm:text-4xl lg:text-[44px] text-primary leading-tight tracking-tight">
              Advancing Healthcare <br />
              <span className="text-on-surface">Through</span>{" "}
              <span className="text-secondary block mt-1 min-h-[1.5em] transition-all duration-300">
                {typedText}
                <span className="animate-pulse ml-0.5 text-secondary">|</span>
              </span>
            </h1>
            
            <p className="font-body text-body-lg text-on-surface-variant max-w-xl">
              Committed to scientific excellence, data integrity, and strict
              regulatory compliance in the Biotech, Pharmaceutical, and Life Sciences sectors.
            </p>
          </div>

          <div className="flex flex-wrap gap-4 pt-3">
            <button
              onClick={handleScrollToProjects}
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary-container text-on-primary font-sans font-bold text-[12px] uppercase tracking-wider px-6 py-3 rounded hover:shadow-md transition-all duration-200 active:scale-95"
            >
              View Work
              <ArrowRight size={14} />
            </button>
            <button
              onClick={handleScrollToContact}
              className="inline-flex items-center gap-2 border border-secondary text-secondary hover:bg-secondary hover:text-on-secondary font-sans font-bold text-[12px] uppercase tracking-wider px-6 py-3 rounded transition-all duration-200 active:scale-95"
            >
              Contact Me
              <MessageSquare size={14} />
            </button>
          </div>
        </div>

        {/* Portfolio Portrait image */}
        <div className="relative flex justify-center md:justify-end pointer-events-auto lg:col-span-5">
          <div className="absolute inset-0 bg-primary-fixed-dim/5 rounded-full blur-3xl transform -translate-y-6 translate-x-6 z-0"></div>
          
          <div className="relative z-10 w-full max-w-[280px] sm:max-w-[320px] rounded-2xl overflow-hidden shadow-xl border border-outline-variant/60 bg-white p-2.5 transition-transform duration-500 hover:scale-[1.015]">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCdq_0P-VBLq1iHZcbM9zGRo2w3d_kZ-XYCUlgEvmu8xOBK3MHlPnOBiJxMb6ZUgnJEiIoLSxOL4xV3A4y8f5kZmGrJ2BfcOetusDjN3YDo-996yFTJfwBeO8g-uSBmo_gp926otyC1uDtuBAKXvlR3K2-V3ByywF3wgSHZJMi4hhSNQX3zt6UBXLqDnR6UunhHC0LSjBAs1s0OLLUQ2YHIPB6cF4dhj2q_PZqp-IpAJ89mNavIwBkdvdhp-p7gdkTiZDibVShN8Lqf"
              alt="Atharav Arun Muley Professional Headshot"
              referrerPolicy="no-referrer"
              className="w-full h-auto aspect-[4/5] object-cover rounded-xl filter contrast-[1.02]"
            />
          </div>
        </div>

      </div>
    </section>
  );
}
