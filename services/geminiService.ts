import { GoogleGenAI } from "@google/genai";

export const generateProfessionalBio = async (
  name: string,
  interests: string[],
  vibe: string
): Promise<string> => {
  // Use process.env.API_KEY directly when initializing the client.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  try {
    const prompt = `
      You are a sophisticated copywriter for an exclusive, high-end men's community called "KAIROS".
      Write a short, punchy, and charismatic 3rd-person bio (max 60 words) for a new member.
      
      Name: ${name}
      Interests: ${interests.join(", ")}
      Personal Vibe/Keywords: ${vibe}
      
      Tone: Minimalist, sophisticated, powerful, authentic. Avoid clichés.
      Do not use hashtags.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });

    return response.text?.trim() || "Could not generate bio.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error generating bio. Please try again.";
  }
};