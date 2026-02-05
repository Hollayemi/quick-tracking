import { appendPharmacyDataToSheet } from "./googleSheets";
import type { PharmacyData } from "../utils/validators";

export async function submitPharmacyData(pharmacyData: PharmacyData) {
  // Convert object to array of values for Google Sheets
  // Maintain order that matches your sheet columns
  const values = [
    pharmacyData.pharmacyName,
    pharmacyData.address,
    pharmacyData.city,
    pharmacyData.phoneNumber,
    pharmacyData.registeredStatus,
    pharmacyData.acceptsNHIS,
    pharmacyData.openingTime,
    pharmacyData.closingTime,
    pharmacyData.dateCollected,
    pharmacyData.collectedBy || "",
    pharmacyData.latitude?.toString() || "",
    pharmacyData.longitude?.toString() || "",
    new Date().toISOString(), // Timestamp
  ];
  
  await appendPharmacyDataToSheet(values);
}