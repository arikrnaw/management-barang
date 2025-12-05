import { db } from "../database";

export const dashboardModel = {
  getHarian: async (tanggal: string) => {
    const [rows]: any = await db.query(
      `
      SELECT 
        DATE(created_at) as tanggal,
        COALESCE(SUM(CASE WHEN jenis = 'keluar' THEN total ELSE 0 END), 0) as pendapatan,
        COUNT(*) as transaksi
      FROM transaksi
      WHERE DATE(created_at) = ?
      GROUP BY DATE(created_at)
    `,
      [tanggal]
    );
    if (Array.isArray(rows) && rows.length > 0) {
      return {
        tanggal: rows[0].tanggal,
        pendapatan: Number(rows[0].pendapatan) || 0,
        transaksi: Number(rows[0].transaksi) || 0,
      };
    }
    return null;
  },

  getBulanan: async () => {
    const [rows]: any = await db.query(
      `
      SELECT 
        DATE(created_at) as tanggal,
        COALESCE(SUM(CASE WHEN jenis = 'masuk' THEN jumlah ELSE 0 END), 0) as stok_masuk,
        COALESCE(SUM(CASE WHEN jenis = 'keluar' THEN jumlah ELSE 0 END), 0) as stok_keluar,
        COALESCE(SUM(CASE WHEN jenis = 'keluar' THEN total ELSE 0 END), 0) as pendapatan
      FROM transaksi
      WHERE created_at >= DATE_SUB(NOW(), INTERVAL 30 DAY)
      GROUP BY DATE(created_at)
      ORDER BY tanggal ASC
    `
    );
    // Ensure all numeric values are numbers, not strings
    return Array.isArray(rows)
      ? rows.map((row: any) => ({
          tanggal: row.tanggal,
          stok_masuk: Number(row.stok_masuk) || 0,
          stok_keluar: Number(row.stok_keluar) || 0,
          pendapatan: Number(row.pendapatan) || 0,
        }))
      : [];
  },

  getTotalBarang: async () => {
    const [rows]: any = await db.query("SELECT COUNT(*) as total FROM barang");
    return Array.isArray(rows) && rows.length > 0 ? rows[0].total || 0 : 0;
  },

  getTotalStok: async () => {
    const [rows]: any = await db.query("SELECT SUM(jumlah) as total FROM stok");
    return Array.isArray(rows) && rows.length > 0 ? rows[0].total || 0 : 0;
  },

  getPendapatanHariIni: async (tanggal?: string) => {
    const query = tanggal
      ? `
      SELECT COALESCE(SUM(total), 0) as total 
      FROM transaksi 
      WHERE jenis = 'keluar' AND DATE(created_at) = ?
    `
      : `
      SELECT COALESCE(SUM(total), 0) as total 
      FROM transaksi 
      WHERE jenis = 'keluar' AND DATE(created_at) = CURDATE()
    `;
    const params = tanggal ? [tanggal] : [];
    const [rows]: any = await db.query(query, params);
    return Array.isArray(rows) && rows.length > 0
      ? Number(rows[0].total) || 0
      : 0;
  },

  getTransaksiHariIni: async (tanggal?: string) => {
    const query = tanggal
      ? `
      SELECT COUNT(*) as total 
      FROM transaksi 
      WHERE DATE(created_at) = ?
    `
      : `
      SELECT COUNT(*) as total 
      FROM transaksi 
      WHERE DATE(created_at) = CURDATE()
    `;
    const params = tanggal ? [tanggal] : [];
    const [rows]: any = await db.query(query, params);
    return Array.isArray(rows) && rows.length > 0
      ? Number(rows[0].total) || 0
      : 0;
  },
};
