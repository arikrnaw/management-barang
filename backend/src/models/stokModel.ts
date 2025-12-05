import { db } from "../database";

export const stokModel = {
  findAll: async () => {
    const [rows] = await db.query(`
      SELECT 
        s.id,
        s.barang_id,
        s.jumlah,
        s.updated_at,
        b.nama,
        b.kode,
        b.satuan,
        b.harga_jual
      FROM stok s
      JOIN barang b ON s.barang_id = b.id
      ORDER BY b.nama
    `);
    return rows;
  },

  findByBarangId: async (barangId: number) => {
    const [rows]: any = await db.query(
      `
      SELECT 
        s.id,
        s.barang_id,
        s.jumlah,
        s.updated_at,
        b.nama,
        b.kode,
        b.satuan
      FROM stok s
      JOIN barang b ON s.barang_id = b.id
      WHERE s.barang_id = ?
    `,
      [barangId]
    );
    return Array.isArray(rows) && rows.length > 0 ? rows[0] : null;
  },

  create: async (barangId: number) => {
    await db.query("INSERT INTO stok (barang_id, jumlah) VALUES (?, 0)", [
      barangId,
    ]);
  },

  updateJumlah: async (barangId: number, jumlah: number) => {
    await db.query(
      `UPDATE stok 
       SET jumlah = jumlah + ?, updated_at = CURRENT_TIMESTAMP
       WHERE barang_id = ?`,
      [jumlah, barangId]
    );
  },

  getBarangById: async (id: number) => {
    const [rows]: any = await db.query("SELECT * FROM barang WHERE id = ?", [
      id,
    ]);
    return Array.isArray(rows) && rows.length > 0 ? rows[0] : null;
  },

  getStokByBarangId: async (barangId: number) => {
    const [rows]: any = await db.query(
      "SELECT * FROM stok WHERE barang_id = ?",
      [barangId]
    );
    return Array.isArray(rows) && rows.length > 0 ? rows[0] : null;
  },

  createTransaksi: async (data: {
    barang_id: number;
    jenis: "masuk" | "keluar";
    jumlah: number;
    harga: number;
    total: number;
    keterangan?: string;
  }) => {
    await db.query(
      `INSERT INTO transaksi (barang_id, jenis, jumlah, harga, total, keterangan)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        data.barang_id,
        data.jenis,
        data.jumlah,
        data.harga,
        data.total,
        data.keterangan || null,
      ]
    );
  },

  getRiwayatByBarangId: async (barangId: number) => {
    const [rows] = await db.query(
      `
      SELECT 
        t.*,
        b.nama as barang_nama,
        b.kode as barang_kode
      FROM transaksi t
      JOIN barang b ON t.barang_id = b.id
      WHERE t.barang_id = ?
      ORDER BY t.created_at DESC
    `,
      [barangId]
    );
    return rows;
  },
};
