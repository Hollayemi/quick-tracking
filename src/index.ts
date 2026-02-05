// import app from "./app";

import "dotenv/config";
import express from "express";
import pharmacyRouter from "./routes/pharmacy.js";

import { errorHandler } from "./utils/errorHandler.js";
// import cors from "cors";

// app.use(cors());

const app = express();
const PORT = process.env.PORT || 3000;


// ⚡ Middleware to parse JSON bodies
app.use(express.json());

// ⚡ Import and use the pharmacy routes
// ⚡ Register pharmacy routes
// app.use("/pharmacy", (await import("./routes/pharmacy.js")).default) ;
app.use("/pharmacy", (pharmacyRouter));

app.use(errorHandler);
// // Test root route
// app.get("/pharmacy", (req, res) => {
//   res.send("Hello, Pharmacy API!");
// });

app.get("/", (req, res) => {
  res.send("Hello, Pharmacy API!");
});

// Start server
app.listen(PORT, () => {
  console.log(`Pharmacy API Server is running on http://localhost:${PORT}`);
    }
);

console.log('Pharmacy API starting...');