import { db } from "../database";
import { stokModel } from "../models/stokModel";
import type { BarangMasukInput, PenjualanInput } from "../types";

export const stokController = {
  getAll: async () => {
    return await stokModel.findAll();
  },

  getByBarangId: async (id: number) => {
    const stok = await stokModel.findByBarangId(id);
    if (!stok) {
      throw new Error("Stok tidak ditemukan");
    }
    return stok;
  },

  barangMasuk: async (data: BarangMasukInput) => {
    const connection = await db.getConnection();
    try {
      await connection.beginTransaction();

      if (!data.barang_id || !data.jumlah || !data.harga) {
        throw new Error("Barang ID, jumlah, dan harga wajib diisi");
      }

      if (data.jumlah <= 0) {
        throw new Error("Jumlah harus lebih dari 0");
      }

      const barang = await stokModel.getBarangById(data.barang_id);
      if (!barang) {
        throw new Error("Barang tidak ditemukan");
      }

      const total = data.jumlah * data.harga;

      await stokModel.createTransaksi({
        barang_id: data.barang_id,
        jenis: "masuk",
        jumlah: data.jumlah,
        harga: data.harga,
        total,
        keterangan: data.keterangan,
      });

      await stokModel.updateJumlah(data.barang_id, data.jumlah);

      await connection.commit();

      const updatedStok = await stokModel.findByBarangId(data.barang_id);
      if (!updatedStok) {
        throw new Error("Gagal mengambil stok setelah update");
      }
      return updatedStok;
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  },

  penjualan: async (data: PenjualanInput) => {
    const connection = await db.getConnection();
    try {
      await connection.beginTransaction();

      if (!data.barang_id || !data.jumlah) {
        throw new Error("Barang ID dan jumlah wajib diisi");
      }

      if (data.jumlah <= 0) {
        throw new Error("Jumlah harus lebih dari 0");
      }

      const barang = await stokModel.getBarangById(data.barang_id);
      if (!barang) {
        throw new Error("Barang tidak ditemukan");
      }

      const stok = await stokModel.getStokByBarangId(data.barang_id);
      if (!stok || stok.jumlah < data.jumlah) {
        throw new Error("Stok tidak mencukupi");
      }

      const harga = barang.harga_jual;
      const total = data.jumlah * harga;

      await stokModel.createTransaksi({
        barang_id: data.barang_id,
        jenis: "keluar",
        jumlah: data.jumlah,
        harga,
        total,
        keterangan: data.keterangan,
      });

      await stokModel.updateJumlah(data.barang_id, -data.jumlah);

      await connection.commit();

      const updatedStok = await stokModel.findByBarangId(data.barang_id);
      if (!updatedStok) {
        throw new Error("Gagal mengambil stok setelah update");
      }
      return updatedStok;
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  },

  getRiwayat: async (barangId: number) => {
    return await stokModel.getRiwayatByBarangId(barangId);
  },
};
