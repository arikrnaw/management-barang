import { dashboardModel } from "../models/dashboardModel";

export const dashboardController = {
  getHarian: async (tanggal?: string) => {
    const targetDate = tanggal || new Date().toISOString().split("T")[0];
    const result = await dashboardModel.getHarian(targetDate);

    return {
      tanggal: targetDate,
      pendapatan: result ? result.pendapatan || 0 : 0,
      transaksi: result ? result.transaksi || 0 : 0,
    };
  },

  getBulanan: async () => {
    return await dashboardModel.getBulanan();
  },

  getRingkasan: async () => {
    const [totalBarang, totalStok, pendapatanHariIni, transaksiHariIni] =
      await Promise.all([
        dashboardModel.getTotalBarang(),
        dashboardModel.getTotalStok(),
        dashboardModel.getPendapatanHariIni(),
        dashboardModel.getTransaksiHariIni(),
      ]);

    return {
      totalBarang,
      totalStok,
      pendapatanHariIni: Number(pendapatanHariIni) || 0,
      transaksiHariIni: Number(transaksiHariIni) || 0,
    };
  },
};
