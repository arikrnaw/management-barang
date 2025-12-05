import "dotenv/config";
import express from "express";
import cors from "cors";
import { initDatabase } from "./database";
import barangRoutes from "./routes/barang";
import stokRoutes from "./routes/stok";
import dashboardRoutes from "./routes/dashboard";

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

const startServer = async () => {
  try {
    await initDatabase();
    console.log("Database connected successfully");

    app.use("/api/barang", barangRoutes);
    app.use("/api/stok", stokRoutes);
    app.use("/api/dashboard", dashboardRoutes);

    app.get("/api/health", (req, res) => {
      res.json({ status: "ok" });
    });

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};

startServer();
