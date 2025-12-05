"use client";

import { useEffect, useState } from "react";
import { Navbar } from "@/components/layout/navbar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { api } from "@/lib/api";
import { PackagePlus, ShoppingCart, History } from "lucide-react";

type Barang = {
  id: number;
  nama: string;
  kode: string;
  satuan: string;
  harga_beli: number;
  harga_jual: number;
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

export default function StokPage() {
  const [stok, setStok] = useState<Stok[]>([]);
  const [barang, setBarang] = useState<Barang[]>([]);
  const [riwayat, setRiwayat] = useState<Transaksi[]>([]);
  const [loading, setLoading] = useState(true);
  const [masukDialogOpen, setMasukDialogOpen] = useState(false);
  const [penjualanDialogOpen, setPenjualanDialogOpen] = useState(false);
  const [riwayatDialogOpen, setRiwayatDialogOpen] = useState(false);
  const [selectedBarangId, setSelectedBarangId] = useState<number | null>(null);
  const [masukForm, setMasukForm] = useState({
    barang_id: "",
    jumlah: "",
    harga: "",
    keterangan: "",
  });
  const [penjualanForm, setPenjualanForm] = useState({
    barang_id: "",
    jumlah: "",
    keterangan: "",
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [stokData, barangData] = await Promise.all([
        api.stok.getAll(),
        api.barang.getAll(),
      ]);
      setStok(stokData);
      setBarang(barangData);
    } catch (error) {
      console.error("Error loading data:", error);
      alert("Gagal memuat data");
    } finally {
      setLoading(false);
    }
  };

  const handleOpenMasukDialog = () => {
    setMasukForm({
      barang_id: "",
      jumlah: "",
      harga: "",
      keterangan: "",
    });
    setMasukDialogOpen(true);
  };

  const handleOpenPenjualanDialog = () => {
    setPenjualanForm({
      barang_id: "",
      jumlah: "",
      keterangan: "",
    });
    setPenjualanDialogOpen(true);
  };

  const handleSubmitMasuk = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.stok.barangMasuk({
        barang_id: parseInt(masukForm.barang_id),
        jumlah: parseInt(masukForm.jumlah),
        harga: parseFloat(masukForm.harga),
        keterangan: masukForm.keterangan || undefined,
      });
      setMasukDialogOpen(false);
      loadData();
    } catch (error: any) {
      alert(error.message || "Gagal menambah stok masuk");
    }
  };

  const handleSubmitPenjualan = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.stok.penjualan({
        barang_id: parseInt(penjualanForm.barang_id),
        jumlah: parseInt(penjualanForm.jumlah),
        keterangan: penjualanForm.keterangan || undefined,
      });
      setPenjualanDialogOpen(false);
      loadData();
    } catch (error: any) {
      alert(error.message || "Gagal melakukan penjualan");
    }
  };

  const handleViewRiwayat = async (barangId: number) => {
    try {
      const data = await api.stok.getRiwayat(barangId);
      setRiwayat(data);
      setSelectedBarangId(barangId);
      setRiwayatDialogOpen(true);
    } catch (error) {
      alert("Gagal memuat riwayat");
    }
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(value);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString("id-ID");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Manajemen Stok</h1>
            <p className="text-muted-foreground">
              Kelola stok masuk dan penjualan
            </p>
          </div>
          <div className="flex gap-2">
            <Button onClick={handleOpenMasukDialog}>
              <PackagePlus className="h-4 w-4 mr-2" />
              Barang Masuk
            </Button>
            <Button onClick={handleOpenPenjualanDialog} variant="secondary">
              <ShoppingCart className="h-4 w-4 mr-2" />
              Penjualan
            </Button>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Daftar Stok</CardTitle>
            <CardDescription>Stok barang yang tersedia</CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="text-center py-8">Memuat data...</div>
            ) : stok.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                Belum ada data stok
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Kode</TableHead>
                    <TableHead>Nama Barang</TableHead>
                    <TableHead>Stok</TableHead>
                    <TableHead>Satuan</TableHead>
                    <TableHead>Harga Jual</TableHead>
                    <TableHead className="text-right">Aksi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {stok.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">{item.kode}</TableCell>
                      <TableCell>{item.nama}</TableCell>
                      <TableCell>
                        <Badge
                          variant={item.jumlah > 0 ? "default" : "destructive"}
                        >
                          {item.jumlah}
                        </Badge>
                      </TableCell>
                      <TableCell>{item.satuan}</TableCell>
                      <TableCell>
                        {item.harga_jual
                          ? formatCurrency(item.harga_jual)
                          : "-"}
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleViewRiwayat(item.barang_id)}
                        >
                          <History className="h-4 w-4 mr-2" />
                          Riwayat
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>

        <Dialog open={masukDialogOpen} onOpenChange={setMasukDialogOpen}>
          <DialogContent>
            <form onSubmit={handleSubmitMasuk}>
              <DialogHeader>
                <DialogTitle>Barang Masuk</DialogTitle>
                <DialogDescription>Tambah stok barang masuk</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 p-6">
                <div className="grid gap-2">
                  <Label htmlFor="barang_masuk">Barang *</Label>
                  <Select
                    id="barang_masuk"
                    value={masukForm.barang_id}
                    onChange={(e) =>
                      setMasukForm({ ...masukForm, barang_id: e.target.value })
                    }
                    required
                  >
                    <option value="">Pilih Barang</option>
                    {barang.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.kode} - {item.nama}
                      </option>
                    ))}
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="jumlah_masuk">Jumlah *</Label>
                  <Input
                    id="jumlah_masuk"
                    type="number"
                    value={masukForm.jumlah}
                    onChange={(e) =>
                      setMasukForm({ ...masukForm, jumlah: e.target.value })
                    }
                    min="1"
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="harga_masuk">Harga Beli *</Label>
                  <Input
                    id="harga_masuk"
                    type="number"
                    value={masukForm.harga}
                    onChange={(e) =>
                      setMasukForm({ ...masukForm, harga: e.target.value })
                    }
                    min="0"
                    step="0.01"
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="keterangan_masuk">Keterangan</Label>
                  <Input
                    id="keterangan_masuk"
                    value={masukForm.keterangan}
                    onChange={(e) =>
                      setMasukForm({ ...masukForm, keterangan: e.target.value })
                    }
                  />
                </div>
              </div>
              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setMasukDialogOpen(false)}
                >
                  Batal
                </Button>
                <Button type="submit">Simpan</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>

        <Dialog
          open={penjualanDialogOpen}
          onOpenChange={setPenjualanDialogOpen}
        >
          <DialogContent>
            <form onSubmit={handleSubmitPenjualan}>
              <DialogHeader>
                <DialogTitle>Penjualan</DialogTitle>
                <DialogDescription>Lakukan penjualan barang</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 p-6">
                <div className="grid gap-2">
                  <Label htmlFor="barang_penjualan">Barang *</Label>
                  <Select
                    id="barang_penjualan"
                    value={penjualanForm.barang_id}
                    onChange={(e) =>
                      setPenjualanForm({
                        ...penjualanForm,
                        barang_id: e.target.value,
                      })
                    }
                    required
                  >
                    <option value="">Pilih Barang</option>
                    {barang.map((item) => {
                      const stokItem = stok.find(
                        (s) => s.barang_id === item.id
                      );
                      return (
                        <option key={item.id} value={item.id}>
                          {item.kode} - {item.nama} (Stok:{" "}
                          {stokItem?.jumlah || 0})
                        </option>
                      );
                    })}
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="jumlah_penjualan">Jumlah *</Label>
                  <Input
                    id="jumlah_penjualan"
                    type="number"
                    value={penjualanForm.jumlah}
                    onChange={(e) =>
                      setPenjualanForm({
                        ...penjualanForm,
                        jumlah: e.target.value,
                      })
                    }
                    min="1"
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="keterangan_penjualan">Keterangan</Label>
                  <Input
                    id="keterangan_penjualan"
                    value={penjualanForm.keterangan}
                    onChange={(e) =>
                      setPenjualanForm({
                        ...penjualanForm,
                        keterangan: e.target.value,
                      })
                    }
                  />
                </div>
              </div>
              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setPenjualanDialogOpen(false)}
                >
                  Batal
                </Button>
                <Button type="submit">Simpan</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>

        <Dialog open={riwayatDialogOpen} onOpenChange={setRiwayatDialogOpen}>
          <DialogContent className="max-w-4xl">
            <DialogHeader>
              <DialogTitle>Riwayat Stok</DialogTitle>
              <DialogDescription>
                Riwayat pergerakan stok barang
              </DialogDescription>
            </DialogHeader>
            <div className="max-h-[60vh] overflow-y-auto">
              {riwayat.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  Belum ada riwayat
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Tanggal</TableHead>
                      <TableHead>Jenis</TableHead>
                      <TableHead>Jumlah</TableHead>
                      <TableHead>Harga</TableHead>
                      <TableHead>Total</TableHead>
                      <TableHead>Keterangan</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {riwayat.map((item) => (
                      <TableRow key={item.id}>
                        <TableCell>{formatDate(item.created_at)}</TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              item.jenis === "masuk" ? "default" : "secondary"
                            }
                          >
                            {item.jenis === "masuk" ? "Masuk" : "Keluar"}
                          </Badge>
                        </TableCell>
                        <TableCell>{item.jumlah}</TableCell>
                        <TableCell>{formatCurrency(item.harga)}</TableCell>
                        <TableCell>{formatCurrency(item.total)}</TableCell>
                        <TableCell>{item.keterangan || "-"}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
