import "dotenv/config";
import { initEmbeddings } from "./helper/initEmbeddings.js";
import { connect } from "./periskope.js";

async function startup() {
  console.log("🚀 Starting Bot...");
  try {
    await initEmbeddings();
    console.log("✅ Embeddings initialized");

    connect();
    console.log("✅ Bot is online and listening");
  } catch (error) {
    console.error("❌ Failed to start bot:", error);
    process.exit(1);
  }
}

startup();
