/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  duration: string;
  bullets: string[];
  location: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  category: "Clinical Data" | "Pharmacovigilance" | "Medical Writing" | "Research";
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: string;
  credentialId?: string;
  skills?: string[];
  verificationBadge?: string;
}

export interface SkillCategory {
  id: string;
  category: string;
  items: string[];
}

export interface ChatMessage {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: string;
  isStreaming?: boolean;
  sources?: { title: string; uri: string }[];
}
