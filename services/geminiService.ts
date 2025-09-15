import { GoogleGenAI } from "@google/genai";
import { SUPPORTED_LANGUAGES } from "../constants";

if (!process.env.API_KEY) {
  throw new Error("GEMINI_API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const fileToGenerativePart = async (file: File) => {
  const base64EncodedDataPromise = new Promise<string>((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => {
        if (typeof reader.result === 'string') {
            resolve(reader.result.split(',')[1]);
        }
    };
    reader.readAsDataURL(file);
  });
  return {
    inlineData: {
      data: await base64EncodedDataPromise,
      mimeType: file.type,
    },
  };
};

const constructPrompt = (languageId: string): string => {
  const languageName = SUPPORTED_LANGUAGES.find(l => l.id === languageId)?.name || 'English';
  const languageInstruction = `The document contains text in ${languageName}. Please prioritize transcription for this language.`;

  return `You are an expert OCR agent specializing in English and Khmer. Your task is to accurately transcribe the text from the provided document (image or PDF).

${languageInstruction}

Key Instructions:
1.  Preserve the original formatting, including paragraphs, line breaks, and spacing, as accurately as possible.
2.  Handle mixed-language content (English/Khmer) gracefully.
3.  Output ONLY the transcribed text. Do not add any extra comments, headers, explanations, or introductory phrases like "Here is the transcription:".`;
};

export const transcribeDocument = async (
  file: File,
  languageId: string
): Promise<string> => {
  try {
    const prompt = constructPrompt(languageId);
    const imagePart = await fileToGenerativePart(file);

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: { parts: [imagePart, { text: prompt }] },
    });

    return response.text;
  } catch (error) {
    console.error("Error during transcription:", error);
    if (error instanceof Error) {
        return `Error: Transcription failed. ${error.message}`;
    }
    return "An unknown error occurred during transcription.";
  }
};