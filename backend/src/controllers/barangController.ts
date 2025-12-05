import { barangModel } from "../models/barangModel";
import { stokModel } from "../models/stokModel";
import type { CreateBarangInput, UpdateBarangInput } from "../types";

export const barangController = {
  getAll: async () => {
    return await barangModel.findAll();
  },

  getById: async (id: number) => {
    const barang = await barangModel.findById(id);
    if (!barang) {
      throw new Error("Barang tidak ditemukan");
    }
    return barang;
  },

  create: async (data: CreateBarangInput) => {
    if (!data.nama || !data.kode || !data.satuan) {
      throw new Error("Nama, kode, dan satuan wajib diisi");
    }

    const insertId = await barangModel.create(data);
    await stokModel.create(insertId);

    const barang = await barangModel.findById(insertId);
    if (!barang) {
      throw new Error("Gagal membuat barang");
    }
    return barang;
  },

  update: async (id: number, data: UpdateBarangInput) => {
    const existing = await barangModel.findById(id);
    if (!existing) {
      throw new Error("Barang tidak ditemukan");
    }

    await barangModel.update(id, data);
    const updated = await barangModel.findById(id);
    if (!updated) {
      throw new Error("Gagal mengupdate barang");
    }
    return updated;
  },

  delete: async (id: number) => {
    const existing = await barangModel.findById(id);
    if (!existing) {
      throw new Error("Barang tidak ditemukan");
    }

    await barangModel.delete(id);
    return { message: "Barang berhasil dihapus" };
  },
};
