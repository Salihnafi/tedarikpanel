"use client";

import { Building2, TrendingUp, TrendingDown, Target, AlertTriangle, Truck } from "lucide-react";
import { useData } from "@/context/DataContext";

// SVG Tabanlı Bağımlılıksız Donut Grafik Bileşeni
const DonutChart = ({ score }: { score: number }) => {
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;
  const isBelow = score < 70;

  return (
    <div className="relative w-32 h-32 flex items-center justify-center drop-shadow-sm">
      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 120 120">
        <circle cx="60" cy="60" r={radius} stroke="currentColor" strokeWidth="12" fill="transparent" className="text-gray-100" />
        <circle 
          cx="60" cy="60" r={radius} 
          stroke="currentColor" strokeWidth="12" fill="transparent" 
          strokeDasharray={circumference} 
          strokeDashoffset={strokeDashoffset}
          className={`transition-all duration-1000 ${isBelow ? 'text-red-500' : 'text-green-500'}`} 
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className={`text-2xl font-black tracking-tighter ${isBelow ? 'text-red-600' : 'text-green-600'}`}>%{score}</span>
      </div>
    </div>
  );
};

export default function DashboardPage() {
  const { suppliersData } = useData();
  const threshold = 80;

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="bg-white p-6 rounded-2xl border border-red-100 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Tedarikçi Puanlama Sistemi</h1>
          <p className="text-sm text-gray-600 mt-1">Sevkiyat ve NCR verilerine dayalı performans analizi (Kritik Eşik: %70)</p>
        </div>
        <div className="flex bg-red-50 p-3 rounded-xl border border-red-100 items-center">
          <Target className="w-5 h-5 text-gray-600 mr-2" />
          <div className="text-sm">
            <span className="text-gray-900 font-bold">Grafik Eşiği: </span>
            <span className="text-gray-700 font-semibold">%70 Başarı / %30 Tolerans</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {suppliersData.map((supplier, idx) => (
          <div key={idx} className={`bg-white rounded-2xl p-6 border shadow-sm relative overflow-hidden transition-all hover:shadow-md ${supplier.score < threshold ? 'border-red-300 bg-red-50/30' : 'border-red-100'}`}>
            {supplier.score < threshold && (
               <div className="absolute top-0 left-0 w-full h-1.5 bg-red-600 transition-all duration-500"></div>
            )}
            {! (supplier.score < threshold) && (
               <div className="absolute top-0 left-0 w-full h-1 bg-green-500 transition-all duration-500"></div>
            )}
            
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center">
                <div className="bg-red-50 p-2 rounded-lg border border-red-100 mr-3">
                  <Building2 className="w-5 h-5 text-gray-700" />
                </div>
                <h3 className="font-bold text-gray-900">{supplier.name}</h3>
              </div>
            </div>

            <div className="flex justify-center mb-6">
              <DonutChart score={supplier.score} />
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-center text-sm bg-white p-2 rounded border border-red-50">
                <span className="text-gray-500 flex items-center"><AlertTriangle className="w-4 h-4 mr-1.5 text-gray-400" /> NCR (Hata)</span>
                <span className="font-bold text-gray-900">{supplier.ncrCount} Adet</span>
              </div>
              <div className="flex justify-between items-center text-sm bg-white p-2 rounded border border-red-50">
                <span className="text-gray-500 flex items-center"><Truck className="w-4 h-4 mr-1.5 text-gray-400" /> Sevkiyat Başarısı</span>
                <span className="font-bold text-gray-900">%{supplier.shipmentScore}</span>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-red-100 flex justify-between items-center">
              <span className="text-xs font-bold text-gray-400 uppercase">Trend</span>
              {supplier.trend === "up" ? (
                <span className="flex items-center text-green-600 text-xs font-bold bg-green-50 px-2 py-1 rounded"><TrendingUp className="w-3 h-3 mr-1" /> Yükselişte</span>
              ) : (
                <span className="flex items-center text-gray-600 text-xs font-bold bg-red-50 px-2 py-1 rounded"><TrendingDown className="w-3 h-3 mr-1" /> Düşüşte</span>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white p-6 rounded-2xl border border-red-100 shadow-sm mt-6">
         <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center"><Target className="w-5 h-5 mr-2 text-gray-600" /> Sistem Değerlendirmesi</h2>
         <p className="text-sm text-gray-700 leading-relaxed font-medium">
           Yukarıdaki grafikler, <strong>Sevkiyat Ön Onayı</strong> ve <strong>Hata/DÖF (NCR) Yönetimi</strong> modüllerinden toplanan verilerin ağırlıklı ortalaması ile hesaplanmıştır. 
           Eşik değerimiz olan <strong className="text-red-600">%70'in</strong> altına düşen tedarikçiler, sistem tarafından kırmızı renkle (kritik) işaretlenmiş olup düzeltici faaliyet kapsamına alınmalıdır.
           <br/><br/>
           * Not: Yeni bir hatalı Sevkiyat gönderimi veya yeni bir NCR oluşturulması doğrudan buradaki puanlamaları canlı olarak düşürür.
         </p>
      </div>
    </div>
  );
}
