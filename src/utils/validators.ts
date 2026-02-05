import {z} from "zod";

//Define schema for validating pharmacy data

export const pharmacyDataSchema = z.object({
  pharmacyName: z.string().min(1),
  address: z.string().min(1),
  city: z.string().min(1),
  phoneNumber: z.string().min(1),
  registeredStatus: z.string().min(1),
  acceptsNHIS: z.boolean(),
  openingTime: z.string().min(1),
  closingTime: z.string().min(1),
  dateCollected: z.string().min(1),
});