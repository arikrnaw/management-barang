import express from "express";
import { stokController } from "../controllers/stokController";
import type { BarangMasukInput, PenjualanInput } from "../types";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const result = await stokController.getAll();
    res.json(result);
  } catch (error: any) {
    res
      .status(500)
      .json({ error: error.message || "Gagal mengambil data stok" });
  }
});

router.get("/barang/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await stokController.getByBarangId(Number(id));
    res.json(result);
  } catch (error: any) {
    if (error.message === "Stok tidak ditemukan") {
      return res.status(404).json({ error: error.message });
    }
    res
      .status(500)
      .json({ error: error.message || "Gagal mengambil data stok" });
  }
});

router.post("/masuk", async (req, res) => {
  try {
    const data: BarangMasukInput = req.body;
    const result = await stokController.barangMasuk(data);
    res.status(201).json(result);
  } catch (error: any) {
    if (
      error.message.includes("wajib diisi") ||
      error.message.includes("lebih dari 0")
    ) {
      return res.status(400).json({ error: error.message });
    }
    if (error.message === "Barang tidak ditemukan") {
      return res.status(404).json({ error: error.message });
    }
    res
      .status(500)
      .json({ error: error.message || "Gagal menambah stok masuk" });
  }
});

router.post("/penjualan", async (req, res) => {
  try {
    const data: PenjualanInput = req.body;
    const result = await stokController.penjualan(data);
    res.status(201).json(result);
  } catch (error: any) {
    if (
      error.message.includes("wajib diisi") ||
      error.message.includes("lebih dari 0") ||
      error.message.includes("tidak mencukupi")
    ) {
      return res.status(400).json({ error: error.message });
    }
    if (error.message === "Barang tidak ditemukan") {
      return res.status(404).json({ error: error.message });
    }
    res
      .status(500)
      .json({ error: error.message || "Gagal melakukan penjualan" });
  }
});

router.get("/riwayat/:barang_id", async (req, res) => {
  try {
    const { barang_id } = req.params;
    const result = await stokController.getRiwayat(Number(barang_id));
    res.json(result);
  } catch (error: any) {
    res
      .status(500)
      .json({ error: error.message || "Gagal mengambil riwayat stok" });
  }
});

export default router;
