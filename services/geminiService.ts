
import { GoogleGenAI } from "@google/genai";
import { SYSTEM_PROMPT } from "../constants";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async askMentor(question: string, history: { role: 'user' | 'model', text: string }[]) {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [
          ...history.map(h => ({ role: h.role, parts: [{ text: h.text }] })),
          { role: 'user', parts: [{ text: question }] }
        ],
        config: {
          systemInstruction: SYSTEM_PROMPT,
          temperature: 0.7,
        },
      });

      return response.text || "Lo siento, no pude procesar tu consulta. Por favor, contacta a Talentos.";
    } catch (error) {
      console.error("Gemini API Error:", error);
      return "Hubo un error al conectar con el Mentor IA. Por favor, intenta de nuevo más tarde.";
    }
  }
}
