import { z } from "zod";

// Define schema for validating pharmacy data
export const pharmacyDataSchema = z.object({
  pharmacyName: z.string().min(1, "Pharmacy name is required"),
  address: z.string().min(1, "Address is required"),
  city: z.string().min(1, "City is required"),
  phoneNumber: z.string().min(1, "Phone number is required"),
  registeredStatus: z.enum(["Registered", "Unregistered", "Unknown"]),
  acceptsNHIS: z.enum(["Yes", "No", "Confirm"]),
  openingTime: z.string().min(1, "Opening time is required"),
  closingTime: z.string().min(1, "Closing time is required"),
  dateCollected: z.string().min(1, "Date collected is required"),
  // Optional location fields
  latitude: z.number().optional(),
  longitude: z.number().optional(),
  collectedBy: z.string().optional(),
});

export type PharmacyData = z.infer<typeof pharmacyDataSchema>;