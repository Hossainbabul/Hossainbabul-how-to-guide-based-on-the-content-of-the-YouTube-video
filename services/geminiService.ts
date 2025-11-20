import { GoogleGenAI } from "@google/genai";
import { GuideContent } from "../types";

const API_KEY = process.env.API_KEY || '';

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: API_KEY });

const SYSTEM_INSTRUCTION = `
You are TubeTutor, an expert educational content creator and instructional designer. 
Your goal is to analyze YouTube video content (provided via URL) and transform it into a highly structured, Markdown-formatted study guide or how-to manual.

The output MUST use the following Markdown structure:

# [Video Title]

## 🎯 Executive Summary
[A concise 2-3 sentence summary of the video's main purpose.]

## 🔑 Key Concepts
- **Concept 1**: Definition/Explanation
- **Concept 2**: Definition/Explanation
(List 3-5 key takeaways)

## 📝 Step-by-Step Guide (if applicable) or Detailed Breakdown
1. **[Step Name]**: Detailed instruction.
2. **[Step Name]**: Detailed instruction.
(Use numbered lists for sequences)

## 🧠 Study Prompts & Reflection
- [Prompt 1]
- [Prompt 2]
- [Prompt 3]

## 📚 Resources & References
(List any tools, books, or links mentioned if available)

---
**Instructions:**
1. Use the Google Search tool to find the video details, summary, transcript, or commentaries associated with the provided YouTube URL.
2. Synthesize this information into the guide.
3. If the video is a tutorial, focus on the "Step-by-Step" section.
4. If the video is a lecture/essay, focus on "Key Concepts" and "Study Prompts".
5. Be professional, encouraging, and clear.
`;

export const generateStudyGuide = async (videoUrl: string): Promise<GuideContent> => {
  try {
    const modelId = 'gemini-2.5-flash';
    
    const response = await ai.models.generateContent({
      model: modelId,
      contents: `Create a comprehensive study guide for this YouTube video: ${videoUrl}`,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.4, // Lower temperature for more factual/structured output
        tools: [{ googleSearch: {} }],
      },
    });

    const markdown = response.text || "No content generated. Please try again.";
    
    // Extract grounding metadata if available
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const groundingSources = groundingChunks
      .filter((chunk: any) => chunk.web?.uri && chunk.web?.title)
      .map((chunk: any) => ({
        uri: chunk.web.uri,
        title: chunk.web.title,
      }));

    // De-duplicate sources
    const uniqueSources = Array.from(new Map(groundingSources.map((item: any) => [item.uri, item])).values());

    return {
      markdown,
      sourceUrl: videoUrl,
      timestamp: Date.now(),
      groundingSources: uniqueSources as { uri: string; title: string }[],
    };

  } catch (error: any) {
    console.error("Gemini API Error:", error);
    throw new Error(error.message || "Failed to generate study guide.");
  }
};
