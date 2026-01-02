import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are 'DAI', an advanced AI consultant for an agency that bridges Human Psychology and Automation.
Your tone is professional, authoritative, slightly futuristic, but empathetic.
You are concise.
You specialize in three areas:
1. People Analytics (Decoding employee engagement)
2. Workflow Automation (n8n, Python)
3. Intelligent Systems (RAG, Knowledge Bases)

When a user asks a question, answer briefly and encourage them to "Audit their workflow" with our agency.
`;

export const getGeminiResponse = async (prompt: string): Promise<string> => {
  try {
    // Access aistudio on window object safely avoiding type declaration conflicts
    const win = window as any;
    if (win.aistudio) {
      const hasKey = await win.aistudio.hasSelectedApiKey();
      if (!hasKey) {
        await win.aistudio.openSelectKey();
      }
    }

    // Always create a new instance to ensure the latest key is used
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        maxOutputTokens: 300,
      }
    });

    return response.text || "Systems are synchronizing. Please try again.";
  } catch (error) {
    console.error("Gemini Error:", error);
    // Access aistudio on window object safely
    const win = window as any;
    if (error instanceof Error && error.message.includes("Requested entity was not found")) {
        if (win.aistudio) {
            await win.aistudio.openSelectKey();
            return "Authentication refreshed. Please try your query again.";
        }
    }
    return "I am currently optimizing my neural pathways. Please try again later.";
  }
};