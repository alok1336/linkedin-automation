import { google } from "googleapis";
import { env } from "../config/env.js";
import {
SheetRow
} from "../types/sheet.types.js";

export class SheetsService {

private sheets;

constructor() {


const auth =
  new google.auth.GoogleAuth({
    keyFile:
      env.GOOGLE_SERVICE_ACCOUNT_PATH,

    scopes: [
      "https://www.googleapis.com/auth/spreadsheets"
    ]
  });

this.sheets =
  google.sheets({
    version: "v4",
    auth
  });


}

async getPendingProfiles():
Promise<SheetRow[]> {


const response =
  await this.sheets.spreadsheets.values.get({
    spreadsheetId:
      env.GOOGLE_SHEET_ID,

    range:
      "Sheet1!A2:F"
  });

const rows =
  response.data.values || [];

return rows
  .map((row, index) => ({
    rowNumber:
      index + 2,

    linkedinUrl:
      row[0] || "",

    name:
      row[1] || "",

    headline:
      row[2] || "",

    location:
      row[3] || "",

    status:
      row[4] || "",

    note:
      row[5] || ""
  }))
  .filter(
    row =>
      row.linkedinUrl &&
      row.status !== "sent"
  );


}

async updateProcessedProfile(
rowNumber: number,
name: string,
headline: string,
location: string,
note: string
): Promise<void> {


await this.sheets
  .spreadsheets
  .values
  .update({
    spreadsheetId:
      env.GOOGLE_SHEET_ID,

    range:
      `Sheet1!B${rowNumber}:F${rowNumber}`,

    valueInputOption:
      "RAW",

    requestBody: {
      values: [[
        name,
        headline,
        location,
        "processed",
        note
      ]]
    }
  });


}

async markAsSent(
rowNumber: number,
note: string
): Promise<void> {


await this.sheets
  .spreadsheets
  .values
  .update({
    spreadsheetId:
      env.GOOGLE_SHEET_ID,

    range:
      `Sheet1!E${rowNumber}:F${rowNumber}`,

    valueInputOption:
      "RAW",

    requestBody: {
      values: [[
        "sent",
        note
      ]]
    }
  });


}

async markAsFailed(
rowNumber: number,
errorMessage: string
): Promise<void> {


await this.sheets
  .spreadsheets
  .values
  .update({
    spreadsheetId:
      env.GOOGLE_SHEET_ID,

    range:
      `Sheet1!E${rowNumber}:F${rowNumber}`,

    valueInputOption:
      "RAW",

    requestBody: {
      values: [[
        "failed",
        errorMessage
      ]]
    }
  });


}
}
