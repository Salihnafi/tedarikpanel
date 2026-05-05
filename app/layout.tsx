import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import Clock from "@/components/Clock";
import { DataProvider } from "@/context/DataContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "KELEBEK Tedarik Portalı",
  description: "Kelebek Mobilya - Tedarikçi Kalite ve Lojistik Yönetimi",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body className={`${inter.className} flex h-screen overflow-hidden bg-red-50 relative`}>
        <DataProvider>
          <Sidebar />
          <main className="flex-1 overflow-y-auto p-4 md:p-8 pt-20 relative">
            <Clock />
            {children}
          </main>
        </DataProvider>
      </body>
    </html>
  );
}
