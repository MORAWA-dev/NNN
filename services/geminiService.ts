
import { GoogleGenAI, Modality, Type } from "@google/genai";
import { NewsBriefing, NewsItem } from "../types";

const API_KEY = process.env.API_KEY || '';

export const fetchNicheNews = async (topic: string): Promise<NewsBriefing> => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });

  // Step 1: Search for the most obscure/recent hobby discussions
  const searchResponse = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: `Find the 5 most interesting, specific, and recent discussions or updates from forums or community sites about "${topic}". Focus on technical details, internal drama, or obscure breakthroughs.`,
    config: {
      tools: [{ googleSearch: {} }],
    },
  });

  const groundingChunks = searchResponse.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
  const sources: NewsItem[] = groundingChunks
    .filter((chunk: any) => chunk.web)
    .map((chunk: any) => ({
      title: chunk.web.title,
      url: chunk.web.uri,
      source: new URL(chunk.web.uri).hostname,
    }));

  const rawData = searchResponse.text;

  // Step 2: Write the dramatic script
  const scriptResponse = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `You are a world-class, extremely dramatic news anchor for "The Niche News Network (NNN)". 
    Transform the following raw community data into a 45-second "Breaking News" morning briefing script.
    
    Data: ${rawData}
    
    Rules:
    - Treat tiny hobbyist details (like a specific lubricant for switches or a type of basket weave) as if they are matters of global security.
    - Use phrases like "Developing situation," "Sources on the ground report," and "Shockwaves through the community."
    - End with a catchy sign-off: "I'm [Name], and this is NNN. Keeping you in the loop, even when the loop is very, very small."
    - Output ONLY the script text.`,
    config: {
      temperature: 0.9,
    }
  });

  const script = scriptResponse.text || "Connection lost to the field reporters...";
  const headline = `BREAKING: ${topic.toUpperCase()} CRISIS UNFOLDS`;

  // Step 3: Text-to-Speech
  const ttsResponse = await ai.models.generateContent({
    model: "gemini-2.5-flash-preview-tts",
    contents: [{ parts: [{ text: `Read this with professional news anchor urgency: ${script}` }] }],
    config: {
      responseModalities: [Modality.AUDIO],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName: 'Puck' }, // Puck has a solid anchor vibe
        },
      },
    },
  });

  const audioBase64 = ttsResponse.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;

  return {
    headline,
    script,
    sources,
    audioBase64,
  };
};

// Audio Utilities
export const decodeBase64 = (base64: string): Uint8Array => {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
};

export const decodeAudioData = async (
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> => {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
};
