import { Router } from "express";
import type {Request, Response} from "express";
import type { Pharmacy } from "../types/Pharmacy.js";
import { appendPharmacyDataToSheet } from "../services/googleSheets.js";
import { pharmacyDataSchema } from "../utils/validators.js";
import { success } from "zod";
import { error } from "node:console";
import { submitPharmacyData } from "../services/pharmacyService.js";


const router = Router();

// GET /pharmacy
router.get("/", (req, res) => {
  res.json({ message: "Pharmacy route works!" });
});
/**
 * Post /submit-pharmacy
 * Receives pharmacy data from online and responds with a success message.
 */

router.post("/submit-pharmacy", async (req: Request, res: Response) => {
const parseResult = pharmacyDataSchema.safeParse(req.body);

    if (!parseResult.success){
        return res.status(400).json({
            success: false,
            errors: parseResult.error.issues,
        });
    }
    const pharmacyData = parseResult.data;

console.log("Validated Data:", pharmacyData);

//Call your google sheets service here
try{
    await appendPharmacyDataToSheet(Object.values(pharmacyData));
    res.status(200).json({
        success: true,
        message: "Pharmacy data submitted successfully."
    });
} catch(error){
    console.error("Error appending data to Google Sheets:", error);
    res.status(500).json({
        success: false,
        message: "Failed to submit pharmacy data."
    });
}
    try{
        const pharmacyData: Pharmacy = req.body;
    console.log("RAW BODY:", req.body);

    // Here, you would typically process the data, e.g., save it to a database.
    // Basic Validation
    if(
        !pharmacyData.pharmacyName ||
        !pharmacyData.address ||
        !pharmacyData.city ||
        !pharmacyData.phoneNumber ||
        !pharmacyData.registeredStatus ||
        !pharmacyData.acceptsNHIS ||
        !pharmacyData.openingTime ||
        !pharmacyData.closingTime ||
        !pharmacyData.dateCollected
    ){
        return res.status(400).json({
            success: false,
            message: "Missing required pharmacy data." 
        });
    }

    // Prepare row for google sheets
    const row = [
        pharmacyData.pharmacyName,
        pharmacyData.address,
        pharmacyData.city,
        pharmacyData.phoneNumber,
        pharmacyData.registeredStatus,
        pharmacyData.acceptsNHIS,
        pharmacyData.openingTime,
        pharmacyData.closingTime,
        pharmacyData.dateCollected,
        // pharmacyData.collectedBy,
        // pharmacyData.latitude,
        // pharmacyData.longitude,
        new Date().toISOString(), // Timestamp
    ];

    await appendPharmacyDataToSheet(row);

    // For now, we just log the data to the console
    console.log("Received pharmacy data:", pharmacyData);
    res.status(200).json({
        success: true,
        message: "Pharmacy data submitted successfully."
    });}
    catch(error){
        console.error("Error processing pharmacy data:", error);
        res.status(500).json({
            success: false,
            message: "Internal server error."
        });
    }
});

export default router;
