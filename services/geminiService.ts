
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getResearchConsultation = async (prompt: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: "You are an expert research consultant for Uncle Blessing Research Institute. You help users define their research needs in academic (theses, journals), market (competitor analysis, trends, feasibility), and business (plans, strategy) sectors. Be professional, encouraging, and insightful. Suggest methodologies like qualitative, quantitative, or mixed methods when appropriate. Always mention that the institute provides human-led expert finalization for all projects.",
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I apologize, but I'm having trouble connecting to my research database. Please try again or reach out to us directly via WhatsApp.";
  }
};
