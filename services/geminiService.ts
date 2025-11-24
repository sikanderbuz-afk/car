
import { GoogleGenAI } from "@google/genai";
import { AIPromptRequest, AIRefineAction } from '../types';

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateCarDescription = async (data: AIPromptRequest): Promise<string> => {
  try {
    const prompt = `
      Write a compelling, high-end classified ad description for a car.
      Target Audience: ${data.region === 'UAE (GCC Spec)' ? 'Luxury buyers in Dubai/UAE. Mention GCC specs and AC performance if relevant.' : 'Global luxury car enthusiasts.'}
      
      Details:
      Make: ${data.make}
      Model: ${data.model}
      Year: ${data.year}
      Condition: ${data.condition}
      Key Features: ${data.features}
      Region: ${data.region}
      
      Keep it under 100 words. Focus on emotion, status, and performance.
      Output only the description text.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Experience the thrill of the open road with this exceptional vehicle.";
  } catch (error) {
    console.error("Error generating description:", error);
    return "A stunning vehicle ready for its next owner. Contact for details.";
  }
};

export const refineDescription = async (currentText: string, action: AIRefineAction): Promise<string> => {
  try {
    let instructions = "";
    switch (action) {
      case 'expand':
        instructions = "Expand this description with more flowery details about luxury and performance. Keep it under 150 words.";
        break;
      case 'shorten':
        instructions = "Summarize this into a punchy, 50-word sales pitch.";
        break;
      case 'hype':
        instructions = "Rewrite this to be extremely exciting, using energetic words (Beast, Adrenaline, Ultimate). Great for younger buyers.";
        break;
      case 'professional':
        instructions = "Rewrite this to be very formal, elegant, and sophisticated. Suitable for a serious collector.";
        break;
    }

    const prompt = `
      Original Text: "${currentText}"
      
      Task: ${instructions}
      
      Output ONLY the new text.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || currentText;
  } catch (error) {
    console.error("Error refining description:", error);
    return currentText;
  }
};

export const identifyCarFromImage = async (imageBase64: string, mimeType: string): Promise<{ make: string, model: string, yearGuess: string } | null> => {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: {
                parts: [
                    {
                        inlineData: {
                            mimeType: mimeType,
                            data: imageBase64
                        }
                    },
                    {
                        text: "Identify the make, model, and approximate year of this car. Return JSON format: { \"make\": \"string\", \"model\": \"string\", \"yearGuess\": \"string\" }"
                    }
                ]
            },
            config: {
                responseMimeType: "application/json"
            }
        });

        const text = response.text;
        if (!text) return null;
        return JSON.parse(text);
    } catch (e) {
        console.error("Failed to identify car", e);
        return null;
    }
}

export const validateIsCar = async (imageBase64: string, mimeType: string): Promise<{ isCar: boolean, reason?: string }> => {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: {
                parts: [
                    {
                        inlineData: {
                            mimeType: mimeType,
                            data: imageBase64
                        }
                    },
                    {
                        text: "Is this image showing a car or vehicle suitable for sale? Return JSON format: { \"isCar\": boolean, \"reason\": \"string\" }"
                    }
                ]
            },
            config: {
                responseMimeType: "application/json"
            }
        });

        const text = response.text;
        if (!text) return { isCar: false, reason: "AI could not analyze image" };
        return JSON.parse(text);
    } catch (e) {
        console.error("Failed to validate car", e);
        // In case of API error, fail open to allow user to proceed, or close if strict. 
        // Assuming fail open for better UX during outages, but flagging it.
        return { isCar: true };
    }
}