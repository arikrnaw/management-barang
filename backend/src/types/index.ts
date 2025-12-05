export type Barang = {
  id: number;
  nama: string;
  kode: string;
  satuan: string;
  harga_beli: number;
  harga_jual: number;
  created_at: string;
  updated_at: string;
};

export type Stok = {
  id: number;
  barang_id: number;
  jumlah: number;
  updated_at: string;
};

export type Transaksi = {
  id: number;
  barang_id: number;
  jenis: "masuk" | "keluar";
  jumlah: number;
  harga: number;
  total: number;
  keterangan?: string;
  created_at: string;
};

export type CreateBarangInput = {
  nama: string;
  kode: string;
  satuan: string;
  harga_beli: number;
  harga_jual: number;
};

export type UpdateBarangInput = {
  nama?: string;
  kode?: string;
  satuan?: string;
  harga_beli?: number;
  harga_jual?: number;
};

export type BarangMasukInput = {
  barang_id: number;
  jumlah: number;
  harga: number;
  keterangan?: string;
};

export type PenjualanInput = {
  barang_id: number;
  jumlah: number;
  keterangan?: string;
};

export type DashboardHarian = {
  tanggal: string;
  pendapatan: number;
  transaksi: number;
};

export type DashboardBulanan = {
  tanggal: string;
  stok_masuk: number;
  stok_keluar: number;
  pendapatan: number;
};
