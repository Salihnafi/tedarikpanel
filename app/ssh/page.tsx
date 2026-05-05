"use client";

import { useState } from "react";
import { Headset, Send, Building2 } from "lucide-react";

const SUPPLIERS = ["Erart Mobilya", "Kılıç Konsept", "Miss Koltuk", "Ünlü Ahşap"];

export default function SSHPage() {
  const [role, setRole] = useState<"factory" | "supplier">("factory");
  const [selectedSupplier, setSelectedSupplier] = useState(SUPPLIERS[0]);

  // Havuz Verisi
  const complaints = [
    { id: "SSH-001", supplier: "Erart Mobilya", issue: "Bağlantı yeri gevşekliği", date: "01 Mayıs 2026", product: "Martha TV Ünitesi" },
    { id: "SSH-002", supplier: "Erart Mobilya", issue: "Kaplamada kalkma", date: "02 Mayıs 2026", product: "Martha TV Ünitesi" },
    { id: "SSH-003", supplier: "Kılıç Konsept", issue: "Dikiş atması", date: "03 Mayıs 2026", product: "Lena Berjer" },
    { id: "SSH-004", supplier: "Miss Koltuk", issue: "Kumaş lekesi", date: "04 Mayıs 2026", product: "Siena Koltuk" },
    { id: "SSH-005", supplier: "Ünlü Ahşap", issue: "Cila atması", date: "05 Mayıs 2026", product: "Retro Masa" },
  ];

  const visibleComplaints = complaints.filter(c => c.supplier === selectedSupplier);

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-white p-6 rounded-2xl border border-red-100 shadow-sm gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">SSH Döngüsü</h1>
          <p className="text-sm text-red-600 mt-1">Müşteri Şikayetleri ve Tedarikçi Yönlendirme (Toplam 276 Kayıt)</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-3 bg-red-50 p-2 rounded-xl border border-red-100">
          <div className="flex items-center bg-white border border-red-200 rounded-lg px-2 overflow-hidden shadow-sm">
            <Building2 className="w-4 h-4 text-red-400 ml-1" />
            <select 
              value={selectedSupplier}
              onChange={(e) => setSelectedSupplier(e.target.value)}
              className="bg-transparent border-none text-gray-900 text-sm font-bold py-2 pl-2 pr-6 outline-none focus:ring-0 cursor-pointer"
            >
              {SUPPLIERS.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>

          <div className="h-6 w-px bg-red-200 hidden sm:block"></div>

          <div className="flex space-x-1">
            <button onClick={() => setRole("factory")} className={`px-4 py-2 text-sm font-bold rounded-lg transition-all ${role === 'factory' ? 'bg-red-600 text-white shadow-md' : 'text-gray-700 hover:bg-red-100'}`}>Fabrika</button>
            <button onClick={() => setRole("supplier")} className={`px-4 py-2 text-sm font-bold rounded-lg transition-all ${role === 'supplier' ? 'bg-red-600 text-white shadow-md' : 'text-gray-700 hover:bg-red-100'}`}>Tedarikçi</button>
          </div>
        </div>
      </div>

      <div className="glass-panel p-6">
        {role === "factory" ? (
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-gray-900 mb-4">{selectedSupplier} İçin Gelen Şikayetler</h2>
            
            {visibleComplaints.length === 0 ? (
              <div className="bg-white border border-red-100 p-8 rounded-xl text-center text-red-400 font-medium">
                Bu tedarikçi için açık bir SSH kaydı bulunmuyor.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {visibleComplaints.map(c => (
                  <div key={c.id} className="bg-white border border-red-100 p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-xs font-mono font-bold bg-red-50 px-2 py-1 rounded text-gray-800 border border-red-100">{c.id}</span>
                      <span className="text-xs font-medium text-gray-500">{c.date}</span>
                    </div>
                    <h3 className="font-bold text-gray-900">{c.product}</h3>
                    <p className="text-sm font-medium text-red-600 mt-1">{c.issue}</p>
                    <button className="mt-4 w-full bg-red-50 hover:bg-red-100 text-gray-700 font-semibold text-xs py-2 rounded flex items-center justify-center transition-colors border border-red-200">
                      <Send className="w-3 h-3 mr-2" /> Tedarikçiye İlet ve DÖF Başlat
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="bg-red-50 p-6 rounded-full mb-4">
              <Headset className="w-16 h-16 text-red-300" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">{selectedSupplier} - Şikayet Bulunmuyor</h2>
            <p className="text-gray-500 font-medium max-w-md">Fabrika tarafından size yönlendirilmiş bir müşteri şikayeti (SSH) kaydı bulunmamaktadır.</p>
          </div>
        )}
      </div>
    </div>
  );
}
