
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { Memory, InsightCard, MemoryType } from "../types";
import { SYSTEM_INSTRUCTION } from "../constants";

export const generateInsights = async (memories: Memory[]): Promise<InsightCard[]> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });
  
  // Format memories for context
  const parts = memories.map(m => {
    if (m.type === MemoryType.IMAGE || m.type === MemoryType.AUDIO) {
      return {
        inlineData: {
          mimeType: m.mimeType,
          data: m.content
        }
      };
    }
    return { text: `[Document: ${m.fileName}]\n${m.content}` };
  });

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: {
      parts: [
        ...parts,
        { text: "Analyze these life events and generate 3 to 5 'Life Insight Cards' in JSON format. Each card should have: title, category (Mental Health, Productivity, Learning, Social, General), description (detailed insight), and importance (low, medium, high)." }
      ]
    },
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            category: { type: Type.STRING },
            description: { type: Type.STRING },
            importance: { type: Type.STRING }
          },
          required: ["title", "category", "description", "importance"]
        }
      }
    }
  });

  try {
    const rawText = response.text || "[]";
    const insights = JSON.parse(rawText);
    return insights.map((ins: any, idx: number) => ({
      ...ins,
      id: `insight-${idx}`
    }));
  } catch (error) {
    console.error("Failed to parse insights", error);
    return [];
  }
};

export const chatWithLife = async (query: string, memories: Memory[], history: any[]): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });
  
  const contextParts = memories.map(m => {
    if (m.type === MemoryType.IMAGE || m.type === MemoryType.AUDIO) {
      return {
        inlineData: {
          mimeType: m.mimeType,
          data: m.content
        }
      };
    }
    return { text: `[Memory: ${m.fileName}]\n${m.content}` };
  });

  const chat = ai.chats.create({
    model: 'gemini-3-pro-preview',
    config: {
      systemInstruction: SYSTEM_INSTRUCTION + "\n\nCONTEXT FROM MEMORIES:\n" + contextParts.map(p => 'text' in p ? p.text : '[Media Content]').join('\n'),
    }
  });

  const result = await chat.sendMessage({ message: query });
  return result.text || "I'm sorry, I couldn't process that.";
};
