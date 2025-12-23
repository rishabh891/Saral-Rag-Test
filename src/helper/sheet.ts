// sheets.ts
import { google } from "googleapis";

const auth = new google.auth.GoogleAuth({
  credentials: JSON.parse(process.env.GOOGLE_CREDENTIALS!),
  scopes: ["https://www.googleapis.com/auth/spreadsheets.readonly"],
});

export async function getSheetData(spreadsheetId: string, range: string) {
  const sheets = google.sheets({ version: "v4", auth });

  const res = await sheets.spreadsheets.values.get({ spreadsheetId, range });

  if (!res.data.values) {
    return [];
  }

  const [header, ...data] = res.data.values;

  return data.map((row, i) => {
    const obj: Record<string, string> = {};
    header.forEach((h, idx) => {
      obj[h] = row[idx];
    });

    return {
      id: i,
      text: Object.values(obj).join(" "),
      metadata: obj,
    };
  });
}
