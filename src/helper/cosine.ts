import type { ContentEmbedding } from "@google/genai";
import { getVectors } from "./vectorStore.js";

function cosineSimilarity(a: number[], b: number[]) {
  let dot = 0;
  let normA = 0;
  let normB = 0;

  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }

  return dot / (Math.sqrt(normA) * Math.sqrt(normB));
}

export function searchSimilarDocs(
  queryEmbedding: ContentEmbedding[],
  topK = 3
) {
  const queryVector = queryEmbedding?.[0]?.values;
  if (!queryVector) return [];

  const vectors = getVectors();

  const scored = vectors
    .map((doc) => {
      const docVector = doc.embedding?.[0]?.values;
      if (!docVector) return null;

      return {
        doc,
        score: cosineSimilarity(queryVector, docVector),
      };
    })
    .filter(Boolean)
    .sort((a, b) => b!.score - a!.score)
    .slice(0, topK);

  return scored.map((s) => s!.doc);
}
