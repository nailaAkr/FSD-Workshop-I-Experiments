
import "dotenv/config";
import express from "express";
import connectDB from "./config/db.js";
import employeeRoutes from "./routes/employees.routes.js";

const app = express();

app.use(express.json());

connectDB();

app.use("/api/v1/employees", employeeRoutes);

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
