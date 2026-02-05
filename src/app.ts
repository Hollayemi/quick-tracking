import express from "express";
import pharmacyRoute from "./routes/pharmacy.js";

const app = express();

// Allows JSON input
app.use(express.json());

// Pharmacy Routes Registration
app.use("/api/pharmacy", pharmacyRoute);

export default app;