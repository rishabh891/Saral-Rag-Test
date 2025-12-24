import "dotenv/config";
import { PeriskopeApi } from "@periskope/periskope-client";
import { runPythonAgent } from "./helper/run_python.js";

const client = new PeriskopeApi({
  authToken: process.env.PERISKOPE_API!,
  phone: process.env.PERISCOPE_X_PHONE!,
});

export function connect() {
  console.log("Connecting to Periskope...");
  client.connect();

  client.on("message.created", async (data: any) => {
    if (
      data?.data?.chat_id === process.env.PERISCOPE_TARGET_CHAT_ID! &&
      data?.data?.body &&
      !data?.data?.from_me
    ) {
      console.log("Question", data?.data?.body);
      const result = await runPythonAgent(data?.data?.body);

      if (result.answer) {
        console.log("Answer", result.answer);

        await sendMessage(result.answer, data?.data?.message_id);
      }
    }
  });
}

export async function sendMessage(text: string, messageId: string) {
  return client.message.send({
    chat_id: process.env.PERISCOPE_TARGET_CHAT_ID!,
    message: text,
    reply_to: messageId!,
  });
}
