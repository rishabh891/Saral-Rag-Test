import "dotenv/config";
import { PeriskopeApi } from "@periskope/periskope-client";
import { runTask } from "./task-runner.js";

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
      !data?.data?.from_me
    ) {
      await runTask(data);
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
