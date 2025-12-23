import "dotenv/config";
import "./task-runner.js"; // side-effect listener
import "./periskope.js"; // ensure socket connects
import { startServer } from "./server.js";

startServer();
