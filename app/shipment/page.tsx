"use client";

import { useState } from "react";
import { Check, X, Armchair, Layers, Info, Building2 } from "lucide-react";
import { useData } from "@/context/DataContext";

const SUPPLIERS = ["Erart Mobilya", "Kılıç Konsept", "Miss Koltuk", "Ünlü Ahşap"];

export default function ShipmentPage() {
  const [role, setRole] = useState<"factory" | "supplier">("supplier");
  const [selectedSupplier, setSelectedSupplier] = useState(SUPPLIERS[0]);
  const [status, setStatus] = useState<"pending" | "approved" | "rejected" | null>(null);
  
  const [category, setCategory] = useState<"doseme" | "iskelet" | null>(null);

  const [dosemeData, setDosemeData] = useState({ dikis: "", nem: "", kalip: "" });
  const [iskeletData, setIskeletData] = useState({ kalip: "", nem: "", tutkal: "", agacSinif: "" });
  const [rejectReason, setRejectReason] = useState("");

  const { decreaseScore } = useData();

  const isDosemeValid = dosemeData.dikis !== "" && dosemeData.nem !== "" && dosemeData.kalip !== "";
  const isIskeletValid = iskeletData.kalip !== "" && iskeletData.nem !== "" && iskeletData.agacSinif !== "";

  const handleSubmit = () => {
    setRejectReason("");
    
    // Otomatik Red Kuralları
    if (category === "doseme") {
      if (parseFloat(dosemeData.nem) > 20) {
        setStatus("rejected");
        setRejectReason("Nem oranı %20'nin üzerinde olamaz.");
        decreaseScore(selectedSupplier, 5);
        return;
      }
      if (dosemeData.dikis === "hatali") {
        setStatus("rejected");
        setRejectReason("Dikiş hatalı olarak işaretlendi.");
        decreaseScore(selectedSupplier, 5);
        return;
      }
    }

    if (category === "iskelet") {
      if (parseFloat(iskeletData.nem) > 20) {
        setStatus("rejected");
        setRejectReason("Nem oranı %20'nin üzerinde olamaz.");
        decreaseScore(selectedSupplier, 5);
        return;
      }
      if (iskeletData.kalip === "ozel") {
        setStatus("rejected");
        setRejectReason("Özel kalıp kullanımı tespit edildi.");
        decreaseScore(selectedSupplier, 5);
        return;
      }
    }

    setStatus("pending");
  };

  const shipments = [
    { id: "PRT-0504-A", supplier: "Erart Mobilya", type: "Doseme", time: "Bugün 10:30", summary: { d: "Uygun", n: "12%", k: "Uygun" } },
    { id: "PRT-0504-B", supplier: "Kılıç Konsept", type: "Iskelet", time: "Bugün 09:15", summary: { a: "Uygun", n: "10.5%", k: "Standart" } },
    { id: "PRT-0504-C", supplier: "Miss Koltuk", type: "Doseme", time: "Dün 16:45", summary: { d: "Hatalı", n: "14%", k: "Uygun Değil" } },
    { id: "PRT-0504-D", supplier: "Ünlü Ahşap", type: "Iskelet", time: "Dün 14:00", summary: { a: "Uygun", n: "9%", k: "Özel" } },
  ];

  const visibleShipments = shipments.filter(s => s.supplier === selectedSupplier);

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-white p-6 rounded-2xl border border-red-100 shadow-sm gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Sevkiyat Ön Onayı</h1>
          <p className="text-sm text-red-600 mt-1">Kategori Bazlı Kontrol ve Fabrika Onayı</p>
        </div>
        <div className="flex flex-wrap items-center gap-3 bg-red-50 p-2 rounded-xl border border-red-100">
          <div className="flex items-center bg-white border border-red-200 rounded-lg px-2 overflow-hidden shadow-sm">
            <Building2 className="w-4 h-4 text-red-400 ml-1" />
            <select 
              value={selectedSupplier}
              onChange={(e) => { setSelectedSupplier(e.target.value); setStatus(null); }}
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
        {role === "supplier" ? (
          <div className="max-w-2xl mx-auto">
            <h2 className="text-lg font-bold text-gray-900 mb-6 text-center">{selectedSupplier} - Sevkiyat Türünü Seçin</h2>
            <div className="flex space-x-4 mb-8">
              <button onClick={() => { setCategory("doseme"); setStatus(null); }} className={`flex-1 flex flex-col items-center justify-center p-6 rounded-xl border-2 transition-all ${category === 'doseme' ? 'bg-red-50 border-red-500 text-gray-900 shadow-md' : 'bg-white border-red-100 text-red-400 hover:border-red-300'}`}>
                <Armchair className={`w-10 h-10 mb-3 ${category === 'doseme' ? 'text-red-600' : ''}`} />
                <span className="font-semibold text-lg">Döşeme</span>
              </button>
              <button onClick={() => { setCategory("iskelet"); setStatus(null); }} className={`flex-1 flex flex-col items-center justify-center p-6 rounded-xl border-2 transition-all ${category === 'iskelet' ? 'bg-red-50 border-red-500 text-gray-900 shadow-md' : 'bg-white border-red-100 text-red-400 hover:border-red-300'}`}>
                <Layers className={`w-10 h-10 mb-3 ${category === 'iskelet' ? 'text-red-600' : ''}`} />
                <span className="font-semibold text-lg">İskelet</span>
              </button>
            </div>

            {category === "doseme" && (
              <div className="space-y-5 bg-white p-6 rounded-xl border border-red-100 shadow-sm animate-in fade-in">
                <h3 className="text-gray-900 font-bold mb-2 border-b border-red-100 pb-3 flex items-center">
                  <span className="bg-red-100 text-red-600 p-1.5 rounded-md mr-3"><Armchair className="w-4 h-4" /></span> Döşeme
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-gray-800 mb-1.5">Kumaş Dikiş Onayı *</label>
                    <select value={dosemeData.dikis} onChange={(e) => setDosemeData({...dosemeData, dikis: e.target.value})} className="w-full bg-white border border-red-200 rounded-lg px-4 py-2 text-sm text-gray-900 outline-none focus:border-red-500">
                      <option value="">Seçiniz...</option><option value="uygun">Uygun</option><option value="hatali">Hatalı (Puan Düşer!)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-800 mb-1.5">Nem Oranı (%) *</label>
                    <input type="number" value={dosemeData.nem} onChange={(e) => setDosemeData({...dosemeData, nem: e.target.value})} className="w-full bg-white border border-red-200 rounded-lg px-4 py-2 text-sm text-gray-900 outline-none focus:border-red-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-800 mb-1.5">Kalıp Uygunluğu *</label>
                    <select value={dosemeData.kalip} onChange={(e) => setDosemeData({...dosemeData, kalip: e.target.value})} className="w-full bg-white border border-red-200 rounded-lg px-4 py-2 text-sm text-gray-900 outline-none focus:border-red-500">
                      <option value="">Seçiniz...</option><option value="uygun">Uygun</option><option value="uygun_degil">Uygun Değil</option>
                    </select>
                  </div>
                </div>
                <button disabled={!isDosemeValid || status === "pending"} onClick={handleSubmit} className="w-full mt-6 bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg shadow-md disabled:opacity-50">Onaya Gönder</button>
              </div>
            )}

            {category === "iskelet" && (
              <div className="space-y-5 bg-white p-6 rounded-xl border border-red-100 shadow-sm animate-in fade-in">
                <h3 className="text-gray-900 font-bold mb-2 border-b border-red-100 pb-3 flex items-center">
                  <span className="bg-red-100 text-red-600 p-1.5 rounded-md mr-3"><Layers className="w-4 h-4" /></span> İskelet
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-gray-800 mb-1.5">Kalıp Kullanımı *</label>
                    <select value={iskeletData.kalip} onChange={(e) => setIskeletData({...iskeletData, kalip: e.target.value})} className="w-full bg-white border border-red-200 rounded-lg px-4 py-2 text-sm text-gray-900 outline-none focus:border-red-500">
                      <option value="">Seçiniz...</option><option value="standart">Standart</option><option value="ozel">Özel Üretim (Puan Düşer!)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-800 mb-1.5">Ağacın Sınıfına Uygunluğu *</label>
                    <select value={iskeletData.agacSinif} onChange={(e) => setIskeletData({...iskeletData, agacSinif: e.target.value})} className="w-full bg-white border border-red-200 rounded-lg px-4 py-2 text-sm text-gray-900 outline-none focus:border-red-500">
                      <option value="">Seçiniz...</option><option value="evet">Evet</option><option value="hayir">Hayır</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-800 mb-1.5">Nem Oranı (%) *</label>
                    <input type="number" value={iskeletData.nem} onChange={(e) => setIskeletData({...iskeletData, nem: e.target.value})} className="w-full bg-white border border-red-200 rounded-lg px-4 py-2 text-sm text-gray-900 outline-none focus:border-red-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-800 mb-1.5">Tutkal Kullanımı</label>
                    <select value={iskeletData.tutkal} onChange={(e) => setIskeletData({...iskeletData, tutkal: e.target.value})} className="w-full bg-white border border-red-200 rounded-lg px-4 py-2 text-sm text-gray-900 outline-none focus:border-red-500">
                      <option value="">Belirtilmedi...</option><option value="su">Su Bazlı</option><option value="pu">PU Bazlı</option>
                    </select>
                  </div>
                </div>
                <button disabled={!isIskeletValid || status === "pending"} onClick={handleSubmit} className="w-full mt-6 bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg shadow-md disabled:opacity-50">Onaya Gönder</button>
              </div>
            )}

            {status === "pending" && <div className="mt-4 p-4 bg-orange-50 text-orange-800 font-bold rounded-lg text-center border border-orange-200 shadow-sm">Bilgiler fabrikaya iletildi. Onay bekleniyor...</div>}
            {status === "rejected" && (
              <div className="mt-4 p-4 bg-red-50 text-gray-800 font-bold rounded-lg flex items-start border border-red-200 shadow-sm">
                <X className="w-5 h-5 mr-3 mt-0.5 text-red-600 flex-shrink-0" /> 
                <div>
                  Sevkiyat kurallara uymadığı için OTOMATİK REDDEDİLDİ. Tedarikçi puanı düşürüldü.
                  {rejectReason && <div className="text-xs text-red-600 font-medium mt-1">Red Sebebi: {rejectReason}</div>}
                </div>
              </div>
            )}
            {status === "approved" && <div className="mt-4 p-4 bg-green-50 text-green-800 font-bold rounded-lg flex items-center border border-green-200 shadow-sm"><Check className="w-5 h-5 mr-3 text-green-600" /> Sevkiyat onaylandı.</div>}
          </div>
        ) : (
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-6">{selectedSupplier} - Onay Bekleyen Sevkiyatlar</h2>
            <div className="bg-white border border-red-100 rounded-xl overflow-hidden shadow-sm">
              <table className="w-full text-left text-sm whitespace-nowrap">
                <thead className="bg-red-50 text-gray-800 border-b border-red-100">
                  <tr>
                    <th className="p-4 font-semibold">Tarih / Parti</th>
                    <th className="p-4 font-semibold">Tür</th>
                    <th className="p-4 font-semibold">Kontrol Özeti</th>
                    <th className="p-4 font-semibold text-right">İşlem</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-red-50">
                  {visibleShipments.length === 0 ? (
                    <tr><td colSpan={4} className="p-8 text-center text-red-400 font-medium">Bu tedarikçiden gelen onay bekleyen sevkiyat yok.</td></tr>
                  ) : (
                    visibleShipments.map(s => (
                      <tr key={s.id} className="hover:bg-red-50/50">
                        <td className="p-4"><div className="font-bold text-red-900">{s.id}</div><div className="text-xs text-gray-500">{s.time}</div></td>
                        <td className="p-4">
                          <span className="inline-flex items-center px-2 py-1 rounded bg-red-100 text-red-700 text-xs font-bold">
                            {s.type === "Doseme" ? <Armchair className="w-3 h-3 mr-1" /> : <Layers className="w-3 h-3 mr-1" />} {s.type === "Doseme" ? "Döşeme" : "İskelet"}
                          </span>
                        </td>
                        <td className="p-4 text-xs">
                          {s.type === "Doseme" ? (
                            <div className="text-gray-500">Dikiş: <b className="text-red-900">{s.summary.d}</b> | Nem: <b className="text-red-900">{s.summary.n}</b> | Kalıp: <b className="text-red-900">{s.summary.k}</b></div>
                          ) : (
                            <div className="text-gray-500">Ağaç: <b className="text-red-900">{s.summary.a}</b> | Nem: <b className="text-red-900">{s.summary.n}</b> | Kalıp: <b className="text-red-900">{s.summary.k}</b></div>
                          )}
                        </td>
                        <td className="p-4 text-right">
                          <button className="mr-2 bg-white border border-red-200 text-green-600 p-2 rounded-lg hover:bg-green-50 shadow-sm"><Check className="w-4 h-4" /></button>
                          <button className="bg-white border border-red-200 text-red-600 p-2 rounded-lg hover:bg-red-50 shadow-sm"><X className="w-4 h-4" /></button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
