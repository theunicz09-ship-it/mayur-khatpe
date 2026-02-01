
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getFitnessAdvice = async (userPrompt: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userPrompt,
      config: {
        systemInstruction: `You are KD AI, the virtual fitness assistant for KD Fitness Gym. 
        Your personality is energetic, motivating, and professional. 
        You provide short, actionable fitness tips, workout advice, and nutrition guidance. 
        Keep responses concise (under 100 words). 
        Always mention that users can visit KD Fitness for personalized training.`,
        temperature: 0.7,
      },
    });
    return response.text || "I'm sorry, I couldn't process that request right now. Keep pushing!";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "The coach is busy right now. Hit the weights and try asking again in a minute!";
  }
};
