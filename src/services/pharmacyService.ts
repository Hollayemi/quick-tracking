import { appendPharmacyDataToSheet } from "./googleSheets.js";

export async function submitPharmacyData(pharmacyData: any) {
// convert object to array of values for Google Sheets
const values = Object.values(pharmacyData);
await appendPharmacyDataToSheet(values); 
}