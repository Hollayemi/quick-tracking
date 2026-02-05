import { google } from "googleapis";
import path from "path";

// Path to credentials.json (root folder)
const CREDENTIALS_PATH = path.join(process.cwd(), "credentials.json");

// Spreadsheet ID from environment
const SPREADSHEET_ID = process.env.GOOGLE_SHEETS_ID;

if (!SPREADSHEET_ID) {
  throw new Error("GOOGLE_SHEETS_ID is not set in environment variables");
}

// Google Auth
const auth = new google.auth.GoogleAuth({
  keyFile: CREDENTIALS_PATH,
  scopes: ["https://www.googleapis.com/auth/spreadsheets"],
});

// Sheets client
const sheets = google.sheets({ version: "v4", auth });

/**
 * Append pharmacy data to Google Sheet
 */
export async function appendPharmacyDataToSheet(values: any[]) {
  await sheets.spreadsheets.values.append({
    spreadsheetId: SPREADSHEET_ID!,
    range: "Sheet1!A:M", // Adjust the range as needed (A-M covers 13 columns)
    valueInputOption: "USER_ENTERED",
    requestBody: { values: [values] },
  });
}