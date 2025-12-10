import { GoogleGenAI, Type } from "@google/genai";

// Ensure API key is available in environment
const apiKey = process.env.API_KEY || '';

// Initialize Gemini Client
// IMPORTANT: We create the instance inside functions if we need to handle dynamic keys, 
// but for this demo using env var is standard.
const ai = new GoogleGenAI({ apiKey });

// 1. Search Grounding (Live CDL Data)
export const searchCDLInfo = async (query: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `You are a CDL (Call of Duty League) expert. Answer the following query using the latest data found online: ${query}`,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });
    
    return {
      text: response.text,
      groundingChunks: response.candidates?.[0]?.groundingMetadata?.groundingChunks || []
    };
  } catch (error) {
    console.error("Error searching CDL info:", error);
    throw error;
  }
};

// 2. Tactical Thinking Mode (Deep Strategy)
export const getTacticalStrategy = async (scenario: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: `You are a professional Call of Duty coach. Provide a highly detailed, step-by-step strategic breakdown for this scenario: ${scenario}. Consider spawn logic, timing, and weapon meta.`,
      config: {
        thinkingConfig: { thinkingBudget: 32768 }, // Max budget for deep reasoning
      },
    });
    return response.text;
  } catch (error) {
    console.error("Error generating strategy:", error);
    throw error;
  }
};

// 3. Image Analysis (Map/Loadout Screenshots)
export const analyzeScreenshot = async (base64Image: string, prompt: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview", // Multimodal pro model
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: "image/png",
              data: base64Image
            }
          },
          { text: prompt || "Analyze this CDL gameplay screenshot. Identify positioning, minimap control, and potential flank routes." }
        ]
      }
    });
    return response.text;
  } catch (error) {
    console.error("Error analyzing image:", error);
    throw error;
  }
};

// 4. Video Analysis (Gameplay Clips)
// Note: In a real production app, we would upload the video to File API. 
// For this demo, we assume short clips passed as base64 (very limited size) or user describes it, 
// but sticking to prompt requirements for video understanding code structure.
export const analyzeGameplayClip = async (base64Video: string, mimeType: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: mimeType, // e.g., 'video/mp4'
              data: base64Video
            }
          },
          { text: "Analyze this gameplay clip. Focus on the player's centering, movement, and decision making during engagements. Provide coaching feedback." }
        ]
      }
    });
    return response.text;
  } catch (error) {
    console.error("Error analyzing video:", error);
    throw error;
  }
};
