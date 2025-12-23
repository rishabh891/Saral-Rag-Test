import "dotenv/config";
import { PeriskopeApi } from "@periskope/periskope-client";
import { EventEmitter } from "events";

export const events = new EventEmitter();

const client = new PeriskopeApi({
  authToken: process.env.PERISKOPE_API!,
  phone: process.env.PERISCOPE_X_PHONE!,
});

client.connect();

client.on("message.created", (data: any) => {
  if (
    data?.data?.chat_id === process.env.PERISCOPE_TARGET_CHAT_ID! &&
    !data?.data?.from_me
  ) {
    events.emit("message", data);
  }
});

export async function sendMessage(text: string, messageId: string) {
  return client.message.send({
    chat_id: process.env.PERISCOPE_TARGET_CHAT_ID!,
    message: text,
    reply_to: messageId!,
  });
}
