import { searchSimilarDocs } from "./helper/cosine.js";
import { getAnswer, getEmbedding } from "./helper/gemini.js";
import { events, sendMessage } from "./periskope.js";

events.on("message", async (data) => {
  const text = data?.data?.body || "";
  const messageId = data?.data?.message_id;

  if (text) {
    console.log("Question : ", text);
    const embedding = await getEmbedding(text);

    if (!embedding) return;
    const docs = searchSimilarDocs(embedding, 3);
    const context = docs.map((d) => d.text).join("\n");

    const answer = await getAnswer({ context, question: text });

    if (answer) {
      await sendMessage(answer, messageId);
    }
    console.log("Answer : ", answer);
  }
});
