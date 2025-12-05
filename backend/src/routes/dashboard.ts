import express from "express";
import { dashboardController } from "../controllers/dashboardController";

const router = express.Router();

router.get("/harian", async (req, res) => {
  try {
    const { tanggal } = req.query;
    const result = await dashboardController.getHarian(
      tanggal as string | undefined
    );
    res.json(result);
  } catch (error: any) {
    res.status(500).json({
      error: error.message || "Gagal mengambil data dashboard harian",
    });
  }
});

router.get("/bulanan", async (req, res) => {
  try {
    const result = await dashboardController.getBulanan();
    res.json(result);
  } catch (error: any) {
    res.status(500).json({
      error: error.message || "Gagal mengambil data dashboard bulanan",
    });
  }
});

router.get("/ringkasan", async (req, res) => {
  try {
    const result = await dashboardController.getRingkasan();
    res.json(result);
  } catch (error: any) {
    res
      .status(500)
      .json({ error: error.message || "Gagal mengambil ringkasan dashboard" });
  }
});

export default router;
