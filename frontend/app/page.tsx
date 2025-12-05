"use client";

import { useEffect, useState } from "react";
import { Navbar } from "@/components/layout/navbar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { api } from "@/lib/api";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart";
import { Package, ShoppingCart, DollarSign, TrendingUp } from "lucide-react";

type RingkasanDashboard = {
  totalBarang: number;
  totalStok: number;
  pendapatanHariIni: number;
  transaksiHariIni: number;
};

type DashboardBulanan = Array<{
  tanggal: string;
  stok_masuk: number;
  stok_keluar: number;
  pendapatan: number;
}>;

const chartConfigStok = {
  stok_masuk: {
    label: "Stok Masuk",
    color: "hsl(var(--chart-1))",
  },
  stok_keluar: {
    label: "Stok Keluar",
    color: "hsl(var(--chart-2))",
  },
} satisfies ChartConfig;

const chartConfigPenjualan = {
  pendapatan: {
    label: "Pendapatan",
    color: "hsl(var(--chart-3))",
  },
} satisfies ChartConfig;

export default function DashboardPage() {
  const [ringkasan, setRingkasan] = useState<RingkasanDashboard | null>(null);
  const [bulanan, setBulanan] = useState<DashboardBulanan>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [ringkasanData, bulananData] = await Promise.all([
        api.dashboard.getRingkasan(),
        api.dashboard.getBulanan(),
      ]);
      setRingkasan(ringkasanData);
      // Ensure data is properly formatted
      const formattedData = Array.isArray(bulananData)
        ? bulananData.map((item) => ({
            ...item,
            pendapatan: Number(item.pendapatan) || 0,
            stok_masuk: Number(item.stok_masuk) || 0,
            stok_keluar: Number(item.stok_keluar) || 0,
          }))
        : [];
      setBulanan(formattedData);
    } catch (error) {
      console.error("Error loading dashboard:", error);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(value);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">Memuat data...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">Ringkasan harian dan bulanan</p>
        </div>

        {ringkasan && (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Total Barang
                </CardTitle>
                <Package className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {ringkasan.totalBarang}
                </div>
                <p className="text-xs text-muted-foreground">Jenis barang</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Total Stok
                </CardTitle>
                <ShoppingCart className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{ringkasan.totalStok}</div>
                <p className="text-xs text-muted-foreground">Unit tersedia</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Pendapatan Hari Ini
                </CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {formatCurrency(ringkasan.pendapatanHariIni)}
                </div>
                <p className="text-xs text-muted-foreground">Dari penjualan</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Transaksi Hari Ini
                </CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {ringkasan.transaksiHariIni}
                </div>
                <p className="text-xs text-muted-foreground">Total transaksi</p>
              </CardContent>
            </Card>
          </div>
        )}

        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Grafik Stok (30 Hari Terakhir)</CardTitle>
              <CardDescription>
                Pergerakan stok masuk dan keluar
              </CardDescription>
            </CardHeader>
            <CardContent>
              {bulanan.length === 0 ? (
                <div className="flex items-center justify-center h-[300px] text-muted-foreground">
                  Belum ada data transaksi
                </div>
              ) : (
                <ChartContainer config={chartConfigStok} className="h-[300px]">
                  <BarChart data={bulanan} accessibilityLayer>
                    <CartesianGrid vertical={false} />
                    <XAxis
                      dataKey="tanggal"
                      tickLine={false}
                      axisLine={false}
                      tickMargin={10}
                      tickFormatter={(value) => {
                        const date = new Date(value);
                        const day = date.getDate();
                        const monthNames = [
                          "Jan",
                          "Feb",
                          "Mar",
                          "Apr",
                          "Mei",
                          "Jun",
                          "Jul",
                          "Agu",
                          "Sep",
                          "Okt",
                          "Nov",
                          "Des",
                        ];
                        const month = monthNames[date.getMonth()];
                        return `${day} ${month}`;
                      }}
                    />
                    <YAxis tickLine={false} axisLine={false} />
                    <ChartTooltip
                      cursor={false}
                      content={<ChartTooltipContent indicator="dashed" />}
                    />
                    <ChartLegend content={<ChartLegendContent />} />
                    <Bar
                      dataKey="stok_masuk"
                      fill="var(--color-stok_masuk)"
                      radius={4}
                    />
                    <Bar
                      dataKey="stok_keluar"
                      fill="var(--color-stok_keluar)"
                      radius={4}
                    />
                  </BarChart>
                </ChartContainer>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Grafik Penjualan (30 Hari Terakhir)</CardTitle>
              <CardDescription>Pendapatan dari penjualan</CardDescription>
            </CardHeader>
            <CardContent>
              {bulanan.length === 0 ? (
                <div className="flex items-center justify-center h-[300px] text-muted-foreground">
                  Belum ada data penjualan
                </div>
              ) : (
                <ChartContainer
                  config={chartConfigPenjualan}
                  className="h-[300px]"
                >
                  <BarChart data={bulanan} accessibilityLayer>
                    <CartesianGrid vertical={false} />
                    <XAxis
                      dataKey="tanggal"
                      tickLine={false}
                      axisLine={false}
                      tickMargin={10}
                      tickFormatter={(value) => {
                        const date = new Date(value);
                        const day = date.getDate();
                        const monthNames = [
                          "Jan",
                          "Feb",
                          "Mar",
                          "Apr",
                          "Mei",
                          "Jun",
                          "Jul",
                          "Agu",
                          "Sep",
                          "Okt",
                          "Nov",
                          "Des",
                        ];
                        const month = monthNames[date.getMonth()];
                        return `${day} ${month}`;
                      }}
                    />
                    <YAxis
                      tickLine={false}
                      axisLine={false}
                      tickFormatter={(value) => {
                        if (value >= 1000000)
                          return `${(value / 1000000).toFixed(1)}M`;
                        if (value >= 1000)
                          return `${(value / 1000).toFixed(0)}K`;
                        return value.toString();
                      }}
                    />
                    <ChartTooltip
                      cursor={false}
                      content={
                        <ChartTooltipContent
                          indicator="dashed"
                          formatter={(value) => formatCurrency(Number(value))}
                          labelFormatter={(label) => {
                            const date = new Date(label);
                            return date.toLocaleDateString("id-ID");
                          }}
                        />
                      }
                    />
                    <ChartLegend content={<ChartLegendContent />} />
                    <Bar
                      dataKey="pendapatan"
                      fill="var(--color-pendapatan)"
                      radius={4}
                    />
                  </BarChart>
                </ChartContainer>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
