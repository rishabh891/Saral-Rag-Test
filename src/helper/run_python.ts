import { spawn } from "child_process";
import path from "path";

export function runPythonAgent(question: string): Promise<any> {
  return new Promise((resolve, reject) => {
    const pythonPath = path.resolve(
      process.platform === "win32"
        ? ".venv/Scripts/python.exe"
        : ".venv/bin/python"
    );

    const scriptPath = path.resolve("python/csv_agent.py");

    const py = spawn(pythonPath, [scriptPath, question], {
      cwd: process.cwd(),
    });

    let stdout = "";
    let stderr = "";

    py.stdout.on("data", (data) => {
      stdout += data.toString();
    });

    py.stderr.on("data", (data) => {
      stderr += data.toString();
    });

    py.on("close", (code) => {
      if (code !== 0) {
        return reject(stderr || "Python process failed");
      }

      try {
        resolve(JSON.parse(stdout));
      } catch {
        reject("Invalid JSON from Python:\n" + stdout);
      }
    });
  });
}
