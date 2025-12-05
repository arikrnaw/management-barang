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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { api } from "@/lib/api";
import { Plus, Edit, Trash2 } from "lucide-react";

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

export default function BarangPage() {
  const [barang, setBarang] = useState<Barang[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    nama: "",
    kode: "",
    satuan: "",
    harga_beli: "",
    harga_jual: "",
  });

  useEffect(() => {
    loadBarang();
  }, []);

  const loadBarang = async () => {
    try {
      setLoading(true);
      const data = await api.barang.getAll();
      setBarang(data);
    } catch (error) {
      console.error("Error loading barang:", error);
      alert("Gagal memuat data barang");
    } finally {
      setLoading(false);
    }
  };

  const handleOpenDialog = (item?: Barang) => {
    if (item) {
      setEditingId(item.id);
      setFormData({
        nama: item.nama,
        kode: item.kode,
        satuan: item.satuan,
        harga_beli: item.harga_beli.toString(),
        harga_jual: item.harga_jual.toString(),
      });
    } else {
      setEditingId(null);
      setFormData({
        nama: "",
        kode: "",
        satuan: "",
        harga_beli: "",
        harga_jual: "",
      });
    }
    setDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
    setEditingId(null);
    setFormData({
      nama: "",
      kode: "",
      satuan: "",
      harga_beli: "",
      harga_jual: "",
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.barang.update(editingId, {
          nama: formData.nama,
          kode: formData.kode,
          satuan: formData.satuan,
          harga_beli: parseFloat(formData.harga_beli) || 0,
          harga_jual: parseFloat(formData.harga_jual) || 0,
        });
      } else {
        await api.barang.create({
          nama: formData.nama,
          kode: formData.kode,
          satuan: formData.satuan,
          harga_beli: parseFloat(formData.harga_beli) || 0,
          harga_jual: parseFloat(formData.harga_jual) || 0,
        });
      }
      handleCloseDialog();
      loadBarang();
    } catch (error: any) {
      alert(error.message || "Gagal menyimpan barang");
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Apakah Anda yakin ingin menghapus barang ini?")) return;
    try {
      await api.barang.delete(id);
      loadBarang();
    } catch (error: any) {
      alert(error.message || "Gagal menghapus barang");
    }
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(value);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Master Barang</h1>
            <p className="text-muted-foreground">Kelola data barang</p>
          </div>
          <Button onClick={() => handleOpenDialog()}>
            <Plus className="h-4 w-4 mr-2" />
            Tambah Barang
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Daftar Barang</CardTitle>
            <CardDescription>
              Semua barang yang terdaftar dalam sistem
            </CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="text-center py-8">Memuat data...</div>
            ) : barang.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                Belum ada data barang
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Kode</TableHead>
                    <TableHead>Nama</TableHead>
                    <TableHead>Satuan</TableHead>
                    <TableHead>Harga Beli</TableHead>
                    <TableHead>Harga Jual</TableHead>
                    <TableHead className="text-right">Aksi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {barang.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">{item.kode}</TableCell>
                      <TableCell>{item.nama}</TableCell>
                      <TableCell>{item.satuan}</TableCell>
                      <TableCell>{formatCurrency(item.harga_beli)}</TableCell>
                      <TableCell>{formatCurrency(item.harga_jual)}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleOpenDialog(item)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleDelete(item.id)}
                          >
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>

        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent>
            <form onSubmit={handleSubmit}>
              <DialogHeader>
                <DialogTitle>
                  {editingId ? "Edit Barang" : "Tambah Barang"}
                </DialogTitle>
                <DialogDescription>
                  {editingId
                    ? "Ubah informasi barang"
                    : "Tambahkan barang baru ke dalam sistem"}
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 p-6">
                <div className="grid gap-2">
                  <Label htmlFor="nama">Nama Barang *</Label>
                  <Input
                    id="nama"
                    value={formData.nama}
                    onChange={(e) =>
                      setFormData({ ...formData, nama: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="kode">Kode Barang *</Label>
                  <Input
                    id="kode"
                    value={formData.kode}
                    onChange={(e) =>
                      setFormData({ ...formData, kode: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="satuan">Satuan *</Label>
                  <Input
                    id="satuan"
                    value={formData.satuan}
                    onChange={(e) =>
                      setFormData({ ...formData, satuan: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="harga_beli">Harga Beli</Label>
                  <Input
                    id="harga_beli"
                    type="number"
                    value={formData.harga_beli}
                    onChange={(e) =>
                      setFormData({ ...formData, harga_beli: e.target.value })
                    }
                    min="0"
                    step="0.01"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="harga_jual">Harga Jual</Label>
                  <Input
                    id="harga_jual"
                    type="number"
                    value={formData.harga_jual}
                    onChange={(e) =>
                      setFormData({ ...formData, harga_jual: e.target.value })
                    }
                    min="0"
                    step="0.01"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleCloseDialog}
                >
                  Batal
                </Button>
                <Button type="submit">Simpan</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
