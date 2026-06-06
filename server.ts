/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

import { GEMINI_SYSTEM_INSTRUCTION } from "./src/data";

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize GoogleGenAI
let ai: GoogleGenAI | null = null;
try {
  const apiKey = process.env.GEMINI_API_KEY;
  if (apiKey && apiKey !== "MY_GEMINI_API_KEY" && apiKey.trim() !== "") {
    ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
    console.log("GoogleGenAI initialized successfully with backend API key.");
  } else {
    console.log("No valid GEMINI_API_KEY found, running chat in responsive offline mode.");
  }
} catch (err) {
  console.error("Failed to safely initialize GoogleGenAI. Running in fallback mode:", err);
}

// Fallback rules engine matching Atharav's professional portfolio
function getRuleBasedResponse(message: string): string {
  const lowerMsg = message.toLowerCase();
  
  if (
    lowerMsg.includes("education") || 
    lowerMsg.includes("pharmacy") || 
    lowerMsg.includes("sinhgad") || 
    lowerMsg.includes("degree") || 
    lowerMsg.includes("college") || 
    lowerMsg.includes("study") || 
    lowerMsg.includes("gpa") ||
    lowerMsg.includes("cgpa")
  ) {
    return `Atharav Arun Muley holds a **Bachelor of Pharmacy (B. Pharm)** from the prestigious **Sinhgad Institute of Pharmacy, Pune** (affiliated with Savitribai Phule Pune University). 

He completed his pharmacy curriculum with an excellent cumulative CGPA of **7.46**. His course of study covered key foundations such as pharmacokinetics, analytical pharmacology, clinical trial regulations, healthcare biochemistry, and sterile drug formulation design. This scientific foundation underpins his precision-focused clinical data management approach.`;
  }
  
  if (
    lowerMsg.includes("experience") || 
    lowerMsg.includes("work") || 
    lowerMsg.includes("job") || 
    lowerMsg.includes("intern") || 
    lowerMsg.includes("employer") || 
    lowerMsg.includes("history") || 
    lowerMsg.includes("coordination") || 
    lowerMsg.includes("coordinator") ||
    lowerMsg.includes("pulse") ||
    lowerMsg.includes("vigil")
  ) {
    return `Atharav has rich, hands-on clinical and pharmacological internship experience based in Pune, India:

1. **Clinical Research Coordinator Intern** | Pulse Clinical Trials (Jan 2025 – Present)
   - Coordinates patient registration tracking tables, handles electronic Case Report Forms (eCRF) and clinical data audits.
   - Assists on Trial Master File (TMF) and Investigator Site File (ISF) paperwork compliance checkpoints matching ICH-GCP specifications.
   - Designed digital study tracking queries, successfully cutting clinical data entry monitor wait-times by 15%.

2. **Pharmacovigilance Intern** | Vigil Bio-Pharmaceutical Diagnostics (Aug 2024 – Dec 2024)
   - Accurately categorized patient adverse drug event listings using official MedDRA terminologies.
   - Commanded Adverse Event data collections, drafting polished, compliance-ready narrative outlines for Individual Case Safety Reports (ICSRs).
   - Conducted structured weekly PubMed review screenings for safety signal isolated studies.

3. **Medical Writer / Academic Contributor** | Pharmacy Research Lab (Oct 2023 – Jul 2024)
   - Authored three detailed academic review reports on drug bioavailability and pharmacokinetics.
   - Devised Informed Consent Forms formats and study protocols mock drafts.`;
  }
  
  if (
    lowerMsg.includes("certif") || 
    lowerMsg.includes("credential") || 
    lowerMsg.includes("acrp") || 
    lowerMsg.includes("vanderbilt") || 
    lowerMsg.includes("harvard") || 
    lowerMsg.includes("course") ||
    lowerMsg.includes("gcp")
  ) {
    return `Atharav holds multiple advanced clinical and research credentials (10+ total) demonstrating continuous learning:

- **ICH-GCP E6 Guidelines Certification** — Association of Clinical Research Professionals (ACRP) | Mar 2025
- **Clinical Trials Data Management** — Vanderbilt University via Coursera | Jan 2025 (Credential ID: *COURSERA-VANDY-884*)
- **Drug Safety & Pharmacovigilance Associate** — Global Healthcare Academy | Nov 2024
- **Fundamentals of Clinical Trials** — Harvard Catalyst Open Learning | Oct 2024
- **Medical Writing for Healthcare Professionals** — Biomedical Writing Association | Jul 2024
- **Good Clinical Laboratory Practice (GCLP)** — World Health Organization Clinical Safety Program | May 2024`;
  }
  
  if (
    lowerMsg.includes("project") || 
    lowerMsg.includes("code") || 
    lowerMsg.includes("python") || 
    lowerMsg.includes("sdtm") || 
    lowerMsg.includes("software") || 
    lowerMsg.includes("tool") || 
    lowerMsg.includes("automation") ||
    lowerMsg.includes("pandas")
  ) {
    return `Merging life sciences with digital accuracy, Atharav has developed several clinical automation projects:

1. **CDISC-SDTM Patient Dataset Standardizer**
   - Utilizes Python scripting and Pandas libraries to ingest unformatted demographic spreadsheets and systemize variables, converting schemas to compliant CDISC SDTM (Study Data Tabulation Model) vectors.

2. **ICSR Case Narrative Generator**
   - A logic-built narrative compiler that maps core patient diagnostics, symptoms, and drug timelines into a structured, highly compliant paragraph for regulatory drug safety databases.

3. **ICH-GCP Site Documentation readiness Checklist**
   - Built a mock diagnostic checklist tracking essential study registry logs (TMF, investigator CV logs) to automatically highlight compliance gaps prior to formal sponsor mock audits.

4. **Pharmacokinetic Formulation Analysis**
   - Composed a clinical review researching critical bioequivalence and dissolution metrics on complex drug releases.`;
  }
  
  if (
    lowerMsg.includes("skill") || 
    lowerMsg.includes("competenc") || 
    lowerMsg.includes("know") || 
    lowerMsg.includes("exper") || 
    lowerMsg.includes("technic") ||
    lowerMsg.includes("ability")
  ) {
    return `Atharav's primary technical capabilities include:

- **Clinical Data Management**: CDISC SDTM parameters, Trial Master File (TMF) monitoring, Case Report Form (eCRF) query resolution, clinical audits.
- **Pharmacovigilance**: Adverse event coding with MedDRA dictionaries, ICSR case narratives writing, safety signals screening, AE/SAE classification.
- **Medical Writing**: Protocol draft reviews, drafting of Informed Consent documents, scholarly literature reviews (PubMed research).
- **Quality Regulations**: ICH-GCP guidelines, 21 CFR Part 11, HIPAA security regulations, WHO GCLP.
- **Tools**: Python (Pandas/data manipulation), MS Excels, Clinical database entry simulators.`;
  }
  
  if (
    lowerMsg.includes("contact") || 
    lowerMsg.includes("email") || 
    lowerMsg.includes("reach") || 
    lowerMsg.includes("linkedin") || 
    lowerMsg.includes("hire") || 
    lowerMsg.includes("phone") ||
    lowerMsg.includes("address") ||
    lowerMsg.includes("pune")
  ) {
    return `You can establish professional contact with Atharav Arun Muley directly via:

- **Direct Email**: [contact.atharvmuley@gmail.com](mailto:contact.atharvmuley@gmail.com)
- **LinkedIn**: [linkedin.com/in/atharav-muley-4aa49134a](https://www.linkedin.com/in/atharav-muley-4aa49134a)
- **Location**: Based in Pune, Maharashtra, India (Available for on-site, hybrid, or remote opportunities).

He is open to active roles in Clinical Data Management, Drug Safety, Pharmacovigilance, and Clinical Trial Operations.`;
  }
  
  return `Atharav Arun Muley is a skilled pharmacy graduate (B.Pharm, 7.46 CGPA) specializing in Clinical Data Management, Pharmacovigilance, and regulatory medical writing. 

I can answer questions regarding his:
- **Education** (B.Pharm, Sinhgad Institute)
- **Clinical Internships** (Clinical Coordinator, Pharmacovigilance roles)
- **Certifications** (ICH-GCP E6, Vanderbilt CDM, Harvard catalyst)
- Technical **Clinical Projects** (CDISC SDTM Dataset Standardizer, ICSR narrative tools)
- Direct **contact details** and availability.`;
}

// Health status API
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", aiEnabled: ai !== null });
});

// Proxy Chat Endpoint
app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;
    
    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: "Missing or invalid messages array" });
    }

    const lastMessage = messages[messages.length - 1];
    const userText = lastMessage.text;

    const apiKey = process.env.GEMINI_API_KEY;
    const isKeyValid = apiKey && apiKey !== "MY_GEMINI_API_KEY" && apiKey.trim() !== "";

    if (isKeyValid && ai) {
      try {
        // Map messages array to Gemini-expected multi-turn contents format
        const contents = messages.map(msg => ({
          role: msg.sender === 'user' ? 'user' : 'model',
          parts: [{ text: msg.text }]
        }));

        console.log(`Sending multi-turn prompt to Gemini with Search Grounding (turns: ${contents.length})`);
        const response = await ai.models.generateContent({
          model: "gemini-3.5-flash",
          contents: contents,
          config: {
            systemInstruction: GEMINI_SYSTEM_INSTRUCTION,
            temperature: 0.4,
            tools: [{ googleSearch: {} }]
          }
        });

        const replyText = response.text || "No response text was generated.";
        const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
        const sources = chunks ? chunks.map((chunk: any) => {
          if (chunk.web) {
            return {
              title: chunk.web.title,
              uri: chunk.web.uri
            };
          }
          return null;
        }).filter(Boolean) : [];

        return res.json({ reply: replyText, sources: sources });
      } catch (geminiError: any) {
        console.error("Gemini API call failed, falling back to local clinical rules:", geminiError);
        const fallbackReplyText = getRuleBasedResponse(userText);
        return res.json({ 
          reply: fallbackReplyText, 
          note: "Connected under resilient fallback mode" 
        });
      }
    } else {
      // Local rules-based clinical advisor
      console.log("No valid Gemini API key. Initiating rules-based clinical advisor.");
      const replyText = getRuleBasedResponse(userText);
      return res.json({ 
        reply: replyText, 
        note: "Verified offline assistant active" 
      });
    }
  } catch (err: any) {
    console.error("Endpoint-level error in /api/chat:", err);
    return res.status(500).json({ error: "Internal server error occurred" });
  }
});

// Start server function incorporating Vite middleware
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite development middleware integrated.");
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
    console.log("Production static directories serving active.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Clinical Portfolio server running on host 0.0.0.0, port ${PORT}`);
  });
}

startServer();
