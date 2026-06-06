/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Bot, BrainCircuit, ArrowUpRight } from "lucide-react";
import { ChatMessage } from "../types";

export default function AIChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "init-1",
      sender: "bot",
      text: "Hi there! I'm Atharav's virtual Clinical Assistant. I can answers details about his B.Pharm degree, pharmacovigilance reports, clinical databases, certifications, and project work. How can I help you today?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Quick reply prompt cards
  const quickReplies = [
    { label: "Vanderbilt & GCP Certs", query: "What GCP and Vanderbilt certifications does he hold?" },
    { label: "CDISC-SDTM Project", query: "Tell me about his CDISC-SDTM Patient Dataset Standardizer project" },
    { label: "Education & CGPA", query: "What are his education details and Savitribai Phule Pune University CGPA?" },
    { label: "Contact information", query: "How can I contact Atharav or get his email?" }
  ];

  // Auto-scroll logic
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const parseMessageText = (text: string) => {
    // Simple light parser for markdown bold ** and items - / *
    const lines = text.split("\n");
    return lines.map((line, idx) => {
      let isItem = false;
      let cleanLine = line.trim();

      if (cleanLine.startsWith("- ") || cleanLine.startsWith("* ") || (cleanLine.match(/^\d+\.\s/) !== null)) {
        isItem = true;
        cleanLine = cleanLine.replace(/^(-\s|\*\s|\d+\.\s)/, "");
      }

      // Regex replace bold markers **text** with JSX React node array
      const parts = cleanLine.split(/\*\*([\s\S]*?)\*\*/g);
      const renderedText = parts.map((part, i) => {
        if (i % 2 === 1) {
          return <strong key={i} className="font-sans font-bold text-primary">{part}</strong>;
        }
        return part;
      });

      if (isItem) {
        return (
          <li key={idx} className="list-disc ml-4 text-[13px] leading-relaxed text-on-surface-variant my-1">
            {renderedText}
          </li>
        );
      }

      if (cleanLine === "") {
        return <div key={idx} className="h-2" />;
      }

      return (
        <p key={idx} className="text-[13px] leading-relaxed text-on-surface-variant my-1.5 font-sans">
          {renderedText}
        </p>
      );
    });
  };

  const handleSend = async (queryText: string) => {
    if (!queryText.trim()) return;

    // Add user message
    const userMsg: ChatMessage = {
      id: `m-usr-${Date.now()}`,
      sender: "user",
      text: queryText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText("");
    setIsTyping(true);

    try {
      // Assemble dialogue history
      const prevConversation = [...messages, userMsg].map((m) => ({
        sender: m.sender,
        text: m.text
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: prevConversation })
      });

      if (!res.ok) {
        throw new Error("Proxy connection issues.");
      }

      const data = await res.json();
      setIsTyping(false);

      setMessages((prev) => [
        ...prev,
        {
          id: `m-bot-${Date.now()}`,
          sender: "bot",
          text: data.reply || "No response received.",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          sources: data.sources
        }
      ]);

    } catch (err) {
      console.error("Local fallback initiated", err);
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: `m-bot-${Date.now()}`,
          sender: "bot",
          text: "I experienced a minor latency connection issue, but here are his core facts: Atharav completed his B.Pharm from Sinhgad Institute Pune, earning a 7.46 CGPA. He holds ACRP ICH-GCP guidelines training, and Vanderbilt University Clinical Trials Data credentials. You can reach him directly via contact.atharvmuley@gmail.com.",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSend(inputText);
  };

  return (
    <>
      {/* Floating circular chat button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-[45] w-14 h-14 bg-primary hover:bg-primary-container text-on-primary rounded-full shadow-lg flex items-center justify-center transition-all duration-300 transform active:scale-90 group focus:outline-none"
        aria-label="Ask Atharav's AI Assistant"
      >
        <div className="absolute inset-0 rounded-full border-2 border-secondary animate-ping opacity-25 group-hover:block hidden pointer-events-none"></div>
        {isOpen ? (
          <X className="transition-transform rotate-90 duration-300" size={24} />
        ) : (
          <BrainCircuit className="transition-transform group-hover:scale-110 duration-200" size={24} />
        )}
      </button>

      {/* Floating Chat Panel Box */}
      <div
        className={`fixed bottom-24 right-6 w-[360px] max-w-[calc(100vw-48px)] h-[520px] bg-white rounded-xl shadow-2xl border border-outline-variant z-[45] flex flex-col overflow-hidden transition-all duration-300 origin-bottom-right ${
          isOpen
            ? "opacity-100 scale-100 translate-y-0"
            : "opacity-0 scale-75 translate-y-12 pointer-events-none"
        }`}
      >
        {/* Chat Header */}
        <div className="bg-primary text-on-primary px-5 py-4 flex items-center justify-between border-b border-white/10 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-secondary-container relative">
              <Bot size={22} className="text-secondary" />
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-[#0D9488] border-2 border-primary rounded-full"></span>
            </div>
            <div>
              <h3 className="font-sans font-extrabold text-sm tracking-wide leading-tight flex items-center gap-1.5 flex-wrap">
                Clinical Advisor AI
                <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/25 text-[8px] font-sans font-bold uppercase tracking-wider">
                  Live Search Connected
                </span>
              </h3>
              <p className="font-sans text-[10px] text-on-primary/75 tracking-wider uppercase">
                Grounded Clinical Knowledge Agent
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="text-on-primary/80 hover:text-on-primary p-1 rounded-full hover:bg-white/10 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Message Lists */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-surface relative">
          
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col gap-1 max-w-[85%] ${
                msg.sender === "user" ? "ml-auto items-end" : "mr-auto items-start animate-fade-in"
              }`}
            >
              {/* Actual text bubble */}
              <div
                className={`px-4 py-3 rounded-xl text-sm ${
                  msg.sender === "user"
                    ? "bg-primary text-on-primary rounded-tr-none shadow-sm"
                    : "bg-white border border-outline-variant/50 text-on-surface rounded-tl-none shadow-[0_2px_8px_rgba(0,0,0,0.03)]"
                }`}
              >
                {msg.sender === "user" ? (
                  <p className="font-sans text-[13px] leading-relaxed select-text">{msg.text}</p>
                ) : (
                  <>
                    <div className="select-text whitespace-pre-wrap">{parseMessageText(msg.text)}</div>
                    {msg.sender === "bot" && msg.sources && msg.sources.length > 0 && (
                      <div className="mt-3 pt-2.5 border-t border-dashed border-slate-200 w-full space-y-1.5">
                        <div className="flex items-center gap-1.5 text-[9px] text-[#0d9488] font-sans font-bold uppercase tracking-wider">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          <span>Google Search Grounding Sources</span>
                        </div>
                        <div className="flex flex-col gap-1 w-full max-h-24 overflow-y-auto">
                          {msg.sources.map((src, sIdx) => (
                            <a
                              key={sIdx}
                              href={src.uri}
                              target="_blank"
                              rel="noreferrer"
                              className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded bg-slate-50/70 border border-slate-100 hover:border-secondary/50 hover:bg-teal-50/30 text-[10px] text-[#00658d] transition-all duration-200"
                            >
                              <span className="font-sans font-semibold truncate max-w-[215px]">
                                {src.title || "Verified Source"}
                              </span>
                              <ArrowUpRight size={10} className="shrink-0 text-slate-400" />
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
              
              {/* Optional timestamps */}
              <span className="text-[9px] text-outline px-1 tracking-wider font-semibold">
                {msg.timestamp}
              </span>
            </div>
          ))}

          {/* Animated typing indicator block */}
          {isTyping && (
            <div className="flex items-center gap-2 max-w-[80%] mr-auto">
              <div className="bg-white border border-outline-variant/60 px-4 py-3.5 rounded-xl rounded-tl-none flex gap-1.5 items-center shadow-sm">
                <span className="w-2 h-2 rounded-full bg-secondary/80 animate-bounce duration-300" style={{ animationDelay: '0ms' }} />
                <span className="w-2 h-2 rounded-full bg-secondary/80 animate-bounce duration-300" style={{ animationDelay: '150ms' }} />
                <span className="w-2 h-2 rounded-full bg-secondary/80 animate-bounce duration-300" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Pre-configured Quick replies array panel */}
        <div className="px-4 py-2 border-t border-outline-variant/40 flex gap-2 overflow-x-auto bg-white whitespace-nowrap shrink-0 scrollbar-none">
          {quickReplies.map((qr) => (
            <button
              key={qr.label}
              onClick={() => handleSend(qr.query)}
              className="inline-flex items-center gap-1 font-sans font-semibold text-[10px] text-secondary bg-surface-container border border-outline-variant/60 px-2.5 py-1 rounded-full hover:bg-secondary hover:text-on-secondary transition-all"
            >
              <span>{qr.label}</span>
              <ArrowUpRight size={10} className="text-outline shrink-0" />
            </button>
          ))}
        </div>

        {/* User Input controls */}
        <div className="p-3 bg-white border-t border-outline-variant/55 shrink-0">
          <form onSubmit={handleSubmit} className="flex gap-2 items-center">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Query his experience, certs or values..."
              className="flex-1 bg-surface-container border border-outline-variant/50 text-on-surface text-xs rounded-full px-4 py-3 focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-all"
            />
            <button
              type="submit"
              disabled={!inputText.trim()}
              className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center hover:bg-primary-container transition-all cursor-pointer focus:outline-none active:scale-95 disabled:opacity-40 shrink-0"
            >
              <Send size={15} className="ml-0.5" />
            </button>
          </form>
        </div>

      </div>
    </>
  );
}
