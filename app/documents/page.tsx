"use client";

import { useState } from "react";
import { FileText, Download, UploadCloud, Eye, Building2 } from "lucide-react";

const SUPPLIERS = ["Erart Mobilya", "Kılıç Konsept", "Miss Koltuk", "Ünlü Ahşap"];

export default function DocumentsPage() {
  const [role, setRole] = useState<"factory" | "supplier">("factory");
  const [selectedSupplier, setSelectedSupplier] = useState(SUPPLIERS[0]);

  const [logs, setLogs] = useState([
    { id: 1, user: "Erart Mobilya", action: "İndirdi", doc: "Martha_Teknik_Resim_V1.pdf", date: "04 Mayıs 2026 14:30" },
    { id: 2, user: "Kılıç Konsept", action: "İndirdi", doc: "Lena_Teknik_Resim_V1.pdf", date: "04 Mayıs 2026 10:15" }
  ]);

  const handleDownload = () => {
    if (role === "supplier") {
      setLogs([{
        id: Date.now(),
        user: selectedSupplier,
        action: "İndirdi",
        doc: "Martha_TV_Unitesi_Teknik_Resim_V2.pdf",
        date: "05 Mayıs 2026 11:00"
      }, ...logs]);
    }
  };

  const visibleLogs = logs.filter(l => l.user === selectedSupplier);

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-white p-6 rounded-2xl border border-red-100 shadow-sm gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Teknik Doküman Merkezi</h1>
          <p className="text-sm text-red-600 mt-1">Canlı Revizyon ve Erişim Logları</p>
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

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          {role === "factory" && (
            <div className="bg-white p-6 rounded-xl flex items-center justify-between border-dashed border-2 border-red-200 hover:border-red-400 transition-colors cursor-pointer shadow-sm">
              <div className="flex items-center">
                <div className="bg-red-50 p-3 rounded-full mr-4">
                  <UploadCloud className="w-8 h-8 text-red-600" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">Yeni Revizyon Yükle <span className="text-sm font-medium text-gray-500">({selectedSupplier} İçin)</span></h3>
                  <p className="text-xs font-medium text-gray-500 mt-1">PDF dosyalarını sürükleyin veya seçin</p>
                </div>
              </div>
              <button className="bg-red-50 border border-red-200 text-gray-700 font-bold px-4 py-2 rounded-lg text-sm hover:bg-red-100 transition-colors">Gözat</button>
            </div>
          )}

          <div className="glass-panel p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">{selectedSupplier} - Güncel Teknik Resimler</h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between bg-white p-4 rounded-xl border border-red-100 shadow-sm">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-red-50 rounded-lg border border-red-100 flex items-center justify-center mr-4">
                    <FileText className="w-5 h-5 text-red-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm">Martha_TV_Unitesi_Teknik_Resim_V2.pdf</h4>
                    <p className="text-xs font-medium text-gray-500 mt-0.5">Versiyon: 2.0 • Yüklenme: Bugün 09:15</p>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <button className="p-2 text-red-400 hover:text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors border border-transparent hover:border-red-200"><Eye className="w-4 h-4" /></button>
                  <button onClick={handleDownload} className="p-2 text-red-600 hover:text-white hover:bg-red-600 bg-red-50 rounded-lg transition-colors border border-red-200 hover:border-red-600"><Download className="w-4 h-4" /></button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="glass-panel p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Erişim Logları (Denetim İzi)</h2>
          {visibleLogs.length === 0 ? (
            <p className="text-sm text-red-400 text-center py-4">Bu tedarikçi için indirme logu bulunmuyor.</p>
          ) : (
            <div className="space-y-4 relative before:absolute before:inset-0 before:ml-2 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-red-200 before:to-transparent">
              {visibleLogs.map((log, i) => (
                <div key={log.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-4 h-4 rounded-full border border-red-200 bg-white text-gray-500 shadow-sm shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2"></div>
                  <div className="w-[calc(100%-2rem)] md:w-[calc(50%-1.5rem)] p-3 rounded-lg border border-red-100 bg-white shadow-sm">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-gray-900 text-xs">{log.user}</span>
                      <span className="text-[10px] font-bold text-red-400">{log.date}</span>
                    </div>
                    <p className="text-xs font-medium text-gray-700">
                      <span className="text-red-600 font-bold">{log.action}:</span> {log.doc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
