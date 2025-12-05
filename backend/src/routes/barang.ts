import express from "express";
import { barangController } from "../controllers/barangController";
import type { CreateBarangInput, UpdateBarangInput } from "../types";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const result = await barangController.getAll();
    res.json(result);
  } catch (error: any) {
    res
      .status(500)
      .json({ error: error.message || "Gagal mengambil data barang" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await barangController.getById(Number(id));
    res.json(result);
  } catch (error: any) {
    if (error.message === "Barang tidak ditemukan") {
      return res.status(404).json({ error: error.message });
    }
    res
      .status(500)
      .json({ error: error.message || "Gagal mengambil data barang" });
  }
});

router.post("/", async (req, res) => {
  try {
    const data: CreateBarangInput = req.body;
    const result = await barangController.create(data);
    res.status(201).json(result);
  } catch (error: any) {
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(400).json({ error: "Kode barang sudah ada" });
    }
    if (error.message.includes("wajib diisi")) {
      return res.status(400).json({ error: error.message });
    }
    res.status(500).json({ error: error.message || "Gagal menambah barang" });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const data: UpdateBarangInput = req.body;
    const result = await barangController.update(Number(id), data);
    res.json(result);
  } catch (error: any) {
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(400).json({ error: "Kode barang sudah ada" });
    }
    if (error.message === "Barang tidak ditemukan") {
      return res.status(404).json({ error: error.message });
    }
    res.status(500).json({ error: error.message || "Gagal mengupdate barang" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await barangController.delete(Number(id));
    res.json(result);
  } catch (error: any) {
    if (error.message === "Barang tidak ditemukan") {
      return res.status(404).json({ error: error.message });
    }
    res.status(500).json({ error: error.message || "Gagal menghapus barang" });
  }
});

export default router;
