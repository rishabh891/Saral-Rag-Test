import { searchSimilarDocs } from "./helper/cosine.js";
import { getAnswer, getEmbedding } from "./helper/gemini.js";
import { sendMessage } from "./periskope.js";

import { isVectorStoreReady } from "./helper/vectorStore.js";

export const runTask = async (data: any) => {
  const text = data?.data?.body || "";
  const messageId = data?.data?.message_id;

  if (!text) return;

  if (!isVectorStoreReady()) {
    console.warn("Vector store not ready yet. Skipping message.");
    return;
  }

  console.log("Question : ", text);

  try {
    const embedding = await getEmbedding(text);
    if (!embedding) {
      console.error("Failed to generate embedding");
      return;
    }

    const docs = searchSimilarDocs(embedding, 3);
    const context = docs.map((d) => d.text).join("\n");

    const answer = await getAnswer({ context, question: text });

    if (answer) {
      await sendMessage(answer, messageId);
      console.log("Answer : ", answer);
    }
  } catch (error) {
    console.error("Error processing message:", error);
  }
};
