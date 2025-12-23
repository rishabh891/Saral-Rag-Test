import type { ContentEmbedding } from "@google/genai";

export type VectorDoc = {
  id: number;
  text: string;
  embedding: ContentEmbedding[] | undefined;
};

let vectorStore: VectorDoc[] = [];
let isInitialized = false;

export function setVectors(docs: VectorDoc[]) {
  vectorStore = docs;
  isInitialized = true;
}

export function getVectors() {
  return vectorStore;
}

export function isVectorStoreReady() {
  return isInitialized;
}
