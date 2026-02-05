import "dotenv/config";
import express from "express";
import pharmacyRouter from "./routes/pharmacy";
import { errorHandler } from "./utils/errorHandler";

const app = express();
const PORT = process.env.PORT || 3000;

// ⚡ Middleware to parse JSON bodies
app.use(express.json());

// ⚡ Register pharmacy routes
app.use("/pharmacy", pharmacyRouter);

app.use(errorHandler);

app.get("/", (req, res) => {
  res.send("Hello, Pharmacy API!");
});

// Start server
app.listen(PORT, () => {
  console.log(`Pharmacy API Server is running on http://localhost:${PORT}`);
});

console.log('Pharmacy API starting...');