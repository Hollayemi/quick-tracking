import { Router } from "express";
import type { Request, Response } from "express";
import { pharmacyDataSchema } from "../utils/validators";
import { submitPharmacyData } from "../services/pharmacyService";

const router = Router();

// GET /pharmacy
router.get("/", (req, res) => {
  res.json({ message: "Pharmacy route works!" });
});

/**
 * POST /submit-pharmacy
 * Receives pharmacy data from online and responds with a success message.
 */
router.post("/submit-pharmacy", async (req: Request, res: Response) => {
  console.log("RAW BODY:", req.body);
  
  const parseResult = pharmacyDataSchema.safeParse(req.body);

  if (!parseResult.success) {
    return res.status(400).json({
      success: false,
      errors: parseResult.error.issues,
    });
  }

  const pharmacyData = parseResult.data;
  console.log("Validated Data:", pharmacyData);

  try {
    await submitPharmacyData(pharmacyData);
    
    res.status(200).json({
      success: true,
      message: "Pharmacy data submitted successfully."
    });
  } catch (error) {
    console.error("Error submitting pharmacy data:", error);
    res.status(500).json({
      success: false,
      message: "Failed to submit pharmacy data."
    });
  }
});

export default router;