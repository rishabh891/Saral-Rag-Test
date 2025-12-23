import { Hono } from "hono";
import "dotenv/config";
import { serve } from "@hono/node-server";
import { createNodeWebSocket } from "@hono/node-ws";
import { events } from "./periskope.js";
import { getSheetData } from "./helper/sheet.js";
import { getEmbedding } from "./helper/gemini.js";
import { initEmbeddings } from "./helper/initEmbeddings.js";

export const app = new Hono();
const { injectWebSocket, upgradeWebSocket } = createNodeWebSocket({ app });

// app.get("/", async (c) => {
//   const data = await getSheetData(process.env.GOOGLE_SHEET_ID!, "A1:Z60");
//   return c.json(data);
// });

app.get(
  "/ws",
  upgradeWebSocket(async () => {
    let listener: ((data: any) => void) | null = null;

    await initEmbeddings();
    return {
      onOpen(_, ws) {
        console.log("🔌 WS client connected");

        listener = (data) => {
          ws.send(JSON.stringify(data));
        };

        events.on("message", listener);
      },

      onClose() {
        console.log("🔌 WS client disconnected");
        if (listener) {
          events.off("message", listener);
        }
      },
    };
  })
);

export function startServer() {
  const server = serve({ fetch: app.fetch, port: 3000 }, (info) => {
    console.log(`🚀 WS Server running on :${info.port}`);
  });

  injectWebSocket(server);
}
