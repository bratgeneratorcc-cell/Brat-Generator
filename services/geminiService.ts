import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export const generateBratText = async (prompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: "You are a 'brat' style text generator. You generate text that is confident, witty, slightly arrogant, and fashionable, often using modern slang. Your responses are concise and impactful.",
      }
    });
    return response.text;
  } catch (error) {
    console.error("Error generating brat text:", error);
    return "Oops! Couldn't generate the text. Please try again.";
  }
};

export const generateBratLyrics = async (topic: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Write brat-style lyrics about: ${topic}`,
      config: {
        systemInstruction: "You are a 'brat' style lyric generator. Write lyrics in the style of a modern pop 'brat' anthem. The lyrics should be about confidence, partying, and being unapologetically yourself. Structure it with verses and a chorus. Keep the total length under 200 words.",
      }
    });
    return response.text;
  } catch (error) {
    console.error("Error generating brat lyrics:", error);
    return "Oops! The muse is sleeping. Please try again.";
  }
};


export const generateImage = async (prompt: string, aspectRatio: '1:1' | '16:9' = '1:1'): Promise<string> => {
  try {
    const response = await ai.models.generateImages({
      model: 'imagen-4.0-generate-001',
      prompt: prompt,
      config: {
        numberOfImages: 1,
        outputMimeType: 'image/jpeg',
        aspectRatio: aspectRatio,
      },
    });

    const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
    return `data:image/jpeg;base64,${base64ImageBytes}`;
  } catch (error) {
    console.error("Error generating image:", error);
    throw new Error("Failed to generate image. The creative bots might be busy.");
  }
};
