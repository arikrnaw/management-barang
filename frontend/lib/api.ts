const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api";

type Barang = {
  id: number;
  nama: string;
  kode: string;
  satuan: string;
  harga_beli: number;
  harga_jual: number;
  created_at: string;
  updated_at: string;
};

type Stok = {
  id: number;
  barang_id: number;
  jumlah: number;
  updated_at: string;
  nama?: string;
  kode?: string;
  satuan?: string;
  harga_jual?: number;
};

type Transaksi = {
  id: number;
  barang_id: number;
  jenis: "masuk" | "keluar";
  jumlah: number;
  harga: number;
  total: number;
  keterangan?: string;
  created_at: string;
  barang_nama?: string;
  barang_kode?: string;
};

type CreateBarangInput = {
  nama: string;
  kode: string;
  satuan: string;
  harga_beli: number;
  harga_jual: number;
};

type UpdateBarangInput = {
  nama?: string;
  kode?: string;
  satuan?: string;
  harga_beli?: number;
  harga_jual?: number;
};

type BarangMasukInput = {
  barang_id: number;
  jumlah: number;
  harga: number;
  keterangan?: string;
};

type PenjualanInput = {
  barang_id: number;
  jumlah: number;
  keterangan?: string;
};

type DashboardHarian = {
  tanggal: string;
  pendapatan: number;
  transaksi: number;
};

type DashboardBulanan = Array<{
  tanggal: string;
  stok_masuk: number;
  stok_keluar: number;
  pendapatan: number;
}>;

type RingkasanDashboard = {
  totalBarang: number;
  totalStok: number;
  pendapatanHariIni: number;
  transaksiHariIni: number;
};

export const api = {
  barang: {
    getAll: async (): Promise<Barang[]> => {
      const res = await fetch(`${API_URL}/barang`);
      if (!res.ok) throw new Error("Gagal mengambil data barang");
      return res.json();
    },
    getById: async (id: number): Promise<Barang> => {
      const res = await fetch(`${API_URL}/barang/${id}`);
      if (!res.ok) throw new Error("Gagal mengambil data barang");
      return res.json();
    },
    create: async (data: CreateBarangInput): Promise<Barang> => {
      const res = await fetch(`${API_URL}/barang`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.error || "Gagal menambah barang");
      }
      return res.json();
    },
    update: async (id: number, data: UpdateBarangInput): Promise<Barang> => {
      const res = await fetch(`${API_URL}/barang/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.error || "Gagal mengupdate barang");
      }
      return res.json();
    },
    delete: async (id: number): Promise<void> => {
      const res = await fetch(`${API_URL}/barang/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Gagal menghapus barang");
    },
  },
  stok: {
    getAll: async (): Promise<Stok[]> => {
      const res = await fetch(`${API_URL}/stok`);
      if (!res.ok) throw new Error("Gagal mengambil data stok");
      return res.json();
    },
    getByBarangId: async (id: number): Promise<Stok> => {
      const res = await fetch(`${API_URL}/stok/barang/${id}`);
      if (!res.ok) throw new Error("Gagal mengambil data stok");
      return res.json();
    },
    barangMasuk: async (data: BarangMasukInput): Promise<Stok> => {
      const res = await fetch(`${API_URL}/stok/masuk`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.error || "Gagal menambah stok masuk");
      }
      return res.json();
    },
    penjualan: async (data: PenjualanInput): Promise<Stok> => {
      const res = await fetch(`${API_URL}/stok/penjualan`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.error || "Gagal melakukan penjualan");
      }
      return res.json();
    },
    getRiwayat: async (barangId: number): Promise<Transaksi[]> => {
      const res = await fetch(`${API_URL}/stok/riwayat/${barangId}`);
      if (!res.ok) throw new Error("Gagal mengambil riwayat stok");
      return res.json();
    },
  },
  dashboard: {
    getHarian: async (tanggal?: string): Promise<DashboardHarian> => {
      const url = tanggal
        ? `${API_URL}/dashboard/harian?tanggal=${tanggal}`
        : `${API_URL}/dashboard/harian`;
      const res = await fetch(url);
      if (!res.ok) throw new Error("Gagal mengambil data dashboard harian");
      return res.json();
    },
    getBulanan: async (): Promise<DashboardBulanan> => {
      const res = await fetch(`${API_URL}/dashboard/bulanan`);
      if (!res.ok) throw new Error("Gagal mengambil data dashboard bulanan");
      return res.json();
    },
    getRingkasan: async (): Promise<RingkasanDashboard> => {
      const res = await fetch(`${API_URL}/dashboard/ringkasan`);
      if (!res.ok) throw new Error("Gagal mengambil ringkasan dashboard");
      return res.json();
    },
  },
};
