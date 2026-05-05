"use client";

import { useState } from "react";
import { Lightbulb, LayoutGrid, Building2 } from "lucide-react";

const SUPPLIERS = ["Erart Mobilya", "Kılıç Konsept", "Miss Koltuk", "Ünlü Ahşap"];

export default function ProjectsPage() {
  const [role, setRole] = useState<"factory" | "supplier">("supplier");
  const [selectedSupplier, setSelectedSupplier] = useState(SUPPLIERS[0]);

  return (
    <div className="max-w-6xl mx-auto space-y-6 h-full flex flex-col">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-white p-6 rounded-2xl border border-red-100 shadow-sm gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Öneri ve Proje Takibi</h1>
          <p className="text-sm text-red-600 mt-1">İyileştirme Fikirleri Kanban Panosu</p>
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

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-1 min-h-0">
        <div className="bg-red-50/50 rounded-xl border border-red-100 flex flex-col shadow-sm">
          <div className="p-4 border-b border-red-100 font-bold text-gray-900 flex items-center bg-white rounded-t-xl">
            <div className="w-2.5 h-2.5 rounded-full bg-orange-400 mr-2 shadow-sm"></div> Öneriler ({selectedSupplier})
          </div>
          <div className="p-4 space-y-4 flex-1 overflow-y-auto">
            {role === "supplier" && (
              <div className="border-2 border-dashed border-red-200 rounded-lg p-4 flex flex-col items-center justify-center text-red-400 hover:text-red-600 hover:border-red-400 transition-colors cursor-pointer bg-white">
                <Lightbulb className="w-6 h-6 mb-2" />
                <span className="text-sm font-semibold">Yeni Öneri Ekle</span>
              </div>
            )}
            {selectedSupplier === "Erart Mobilya" && (
              <div className="bg-white border border-red-100 p-4 rounded-lg shadow-sm">
                <h3 className="font-bold text-gray-900 text-sm mb-1">Minifix Vida Optimizasyonu</h3>
                <p className="text-xs text-red-600 font-medium line-clamp-2">Paketleme aşamasında minifix vidalarının torbalanması süreci için otomatik dolum...</p>
                {role === "factory" && (
                  <button className="mt-3 w-full bg-red-50 text-gray-700 hover:bg-red-100 font-bold text-xs py-2 rounded transition-colors border border-red-100">
                    Onayla ve Projelendir
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="bg-red-50/50 rounded-xl border border-red-100 flex flex-col shadow-sm">
          <div className="p-4 border-b border-red-100 font-bold text-gray-900 flex items-center bg-white rounded-t-xl">
            <div className="w-2.5 h-2.5 rounded-full bg-blue-500 mr-2 shadow-sm"></div> Projelendirilenler
          </div>
          <div className="p-4 space-y-4 flex-1 overflow-y-auto">
            {selectedSupplier === "Erart Mobilya" && (
              <div className="bg-white border-l-4 border-l-blue-500 border-y border-r border-red-100 p-4 rounded-lg shadow-sm">
                <h3 className="font-bold text-gray-900 text-sm mb-1">Karton Ambalaj Revizyonu</h3>
                <p className="text-xs font-medium text-red-600 mb-3">Köşe koruyucuların kalınlığının artırılması.</p>
                <div className="w-full bg-red-50 rounded-full h-2 mb-1 border border-red-100">
                  <div className="bg-blue-500 h-2 rounded-full" style={{ width: "45%" }}></div>
                </div>
                <p className="text-[10px] text-right font-bold text-gray-500">%45 Tamamlandı</p>
              </div>
            )}
          </div>
        </div>

        <div className="bg-red-50/50 rounded-xl border border-red-100 flex flex-col shadow-sm">
          <div className="p-4 border-b border-red-100 font-bold text-gray-900 flex items-center bg-white rounded-t-xl">
            <div className="w-2.5 h-2.5 rounded-full bg-green-500 mr-2 shadow-sm"></div> Tamamlananlar
          </div>
          <div className="p-4 space-y-4 flex-1 overflow-y-auto">
            <div className="flex flex-col items-center justify-center py-10 opacity-60">
              <LayoutGrid className="w-8 h-8 text-red-300 mb-2" />
              <p className="text-xs font-medium text-red-400">Henüz tamamlanan proje yok</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
