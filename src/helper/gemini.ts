import { GoogleGenAI } from "@google/genai";
import "dotenv/config";
const ai = new GoogleGenAI({ apiKey: process.env.GOOGLE_GEMINI_API_KEY });

export async function getEmbedding(text: string) {
  const response = await ai.models.embedContent({
    model: "gemini-embedding-001",
    contents: text,
  });

  return response.embeddings;
}

export async function getAnswer({
  context,
  question,
}: {
  context: string;
  question: string;
}) {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: `Context : ${context} \n Question : ${question}`,
    config: {
      systemInstruction:
        "You are a helpful assistant. You are given a context and a question. Answer the question based on the context. be very short and to the point while answering.",
    },
  });

  return response.text;
}
