import { db } from "../database";
import type { CreateBarangInput, UpdateBarangInput } from "../types";

export const barangModel = {
  findAll: async () => {
    const [rows] = await db.query(
      "SELECT * FROM barang ORDER BY created_at DESC"
    );
    return rows;
  },

  findById: async (id: number) => {
    const [rows]: any = await db.query("SELECT * FROM barang WHERE id = ?", [
      id,
    ]);
    return Array.isArray(rows) && rows.length > 0 ? rows[0] : null;
  },

  create: async (data: CreateBarangInput) => {
    const [result]: any = await db.query(
      `INSERT INTO barang (nama, kode, satuan, harga_beli, harga_jual)
       VALUES (?, ?, ?, ?, ?)`,
      [
        data.nama,
        data.kode,
        data.satuan,
        data.harga_beli || 0,
        data.harga_jual || 0,
      ]
    );
    return result.insertId;
  },

  update: async (id: number, data: UpdateBarangInput) => {
    const updateFields: string[] = [];
    const values: any[] = [];

    if (data.nama !== undefined) {
      updateFields.push("nama = ?");
      values.push(data.nama);
    }
    if (data.kode !== undefined) {
      updateFields.push("kode = ?");
      values.push(data.kode);
    }
    if (data.satuan !== undefined) {
      updateFields.push("satuan = ?");
      values.push(data.satuan);
    }
    if (data.harga_beli !== undefined) {
      updateFields.push("harga_beli = ?");
      values.push(data.harga_beli);
    }
    if (data.harga_jual !== undefined) {
      updateFields.push("harga_jual = ?");
      values.push(data.harga_jual);
    }

    if (updateFields.length > 0) {
      updateFields.push("updated_at = CURRENT_TIMESTAMP");
      values.push(id);
      await db.query(
        `UPDATE barang SET ${updateFields.join(", ")} WHERE id = ?`,
        values
      );
    }
  },

  delete: async (id: number) => {
    await db.query("DELETE FROM barang WHERE id = ?", [id]);
  },
};
