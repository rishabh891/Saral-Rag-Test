import { getEmbedding } from "./gemini.js";
import { getSheetData } from "./sheet.js";
import { setVectors, isVectorStoreReady } from "./vectorStore.js";

export async function initEmbeddings() {
  if (isVectorStoreReady()) {
    return;
  }

  console.log("Fetching Google Sheet...");
  const rows = await getSheetData(process.env.GOOGLE_SHEET_ID!, "A1:Z60");

  console.log("Generating embeddings...");
  const docs = await Promise.all(
    rows.map(async (row, idx) => {
      const text = JSON.stringify(row.metadata);
      const embedding = await getEmbedding(text);

      return {
        id: idx,
        text,
        embedding: embedding,
      };
    })
  );

  setVectors(docs);

  console.log(`✅ ${docs.length} embeddings ready`);
}
