"use client";

import { useState, useEffect } from "react";
import { 
  AlertCircle, 
  CheckCircle2, 
  Image as ImageIcon, 
  Send, 
  Clock,
  PlusCircle,
  Building2
} from "lucide-react";
import { useData } from "@/context/DataContext";
import { db } from "@/lib/firebase";
import { collection, onSnapshot, doc, setDoc, updateDoc, query, orderBy } from "firebase/firestore";

const SUPPLIERS = ["Erart Mobilya", "Kılıç Konsept", "Miss Koltuk", "Ünlü Ahşap"];

export default function NCRManagement() {
  const [role, setRole] = useState<"factory" | "supplier">("factory");
  const [selectedSupplier, setSelectedSupplier] = useState(SUPPLIERS[0]);
  
  const { addNcrPenalty } = useData();

  // Firebase'den gelecek canlı veriler için state
  const [ncrList, setNcrList] = useState<any[]>([]);

  const [newAction, setNewAction] = useState("");
  
  // Yeni Hata Bildirimi Form Stateleri
  const [product, setProduct] = useState("");
  const [defect, setDefect] = useState("");
  const [quantity, setQuantity] = useState("");

  // Firebase Canlı Dinleyici (Gerçek Zamanlı Veritabanı Okuma)
  useEffect(() => {
    const q = query(collection(db, "ncrs"), orderBy("timestamp", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data: any[] = [];
      snapshot.forEach((document) => {
        data.push({ ...document.data() });
      });
      setNcrList(data);
    });

    return () => unsubscribe();
  }, []);

  // Firebase'e Yeni NCR Yazma
  const handleNewNcrSubmit = async () => {
    if (!product || !defect || !quantity) return;
    
    // Rastgele ID oluştur (Örn: NCR-4512)
    const newId = `NCR-${Math.floor(Math.random() * 9000) + 1000}`;
    const newNcr = {
      id: newId,
      supplier: selectedSupplier,
      product,
      defect,
      quantity: parseInt(quantity),
      date: new Date().toLocaleDateString('tr-TR'),
      status: "Beklemede",
      supplierAction: "",
      timestamp: Date.now()
    };
    
    // Veritabanına kaydet
    await setDoc(doc(db, "ncrs", newId), newNcr);
    
    // Global Context üzerinden Firebase'deki tedarikçi puanını -5 düşür
    await addNcrPenalty(selectedSupplier); 
    
    // Formu temizle
    setProduct("");
    setDefect("");
    setQuantity("");
  };

  // Firebase'deki Mevcut NCR'yi Güncelleme (Tedarikçi Aksiyonu)
  const handleActionSubmit = async (id: string) => {
    if (!newAction.trim()) return;
    
    const ncrRef = doc(db, "ncrs", id);
    await updateDoc(ncrRef, {
      status: "Çözüldü",
      supplierAction: newAction
    });
    
    setNewAction("");
  };

  const visibleNcrList = ncrList.filter(n => n.supplier === selectedSupplier);

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-white p-6 rounded-2xl border border-red-100 shadow-sm gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Hata ve DÖF (NCR) Yönetimi</h1>
          <p className="text-sm text-red-600 mt-1">Uygunsuzluk ve Düzeltici Önleyici Faaliyet Takibi (Firebase Live)</p>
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
        {role === "factory" && (
          <div className="lg:col-span-1 glass-panel p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center">
              <PlusCircle className="w-5 h-5 mr-2 text-red-600" />
              Yeni Hata Bildirimi <span className="ml-2 text-[10px] font-bold bg-red-100 text-gray-700 px-2 py-0.5 rounded shadow-sm">({selectedSupplier})</span>
            </h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-800 mb-1">Ürün / Seri</label>
                <input type="text" value={product} onChange={e => setProduct(e.target.value)} placeholder="Örn: Martha Serisi" className="w-full bg-white border border-red-200 rounded-lg px-4 py-2.5 text-sm text-gray-900 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100 transition-colors shadow-sm" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-800 mb-1">Hata Tanımı</label>
                <textarea rows={3} value={defect} onChange={e => setDefect(e.target.value)} placeholder="Hata detayını açıklayın..." className="w-full bg-white border border-red-200 rounded-lg px-4 py-2.5 text-sm text-gray-900 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100 transition-colors resize-none shadow-sm"></textarea>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-800 mb-1">Hatalı Miktar</label>
                <input type="number" value={quantity} onChange={e => setQuantity(e.target.value)} placeholder="Adet" className="w-full bg-white border border-red-200 rounded-lg px-4 py-2.5 text-sm text-gray-900 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100 transition-colors shadow-sm" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-800 mb-1">Görsel / Kanıt</label>
                <div className="border-2 border-dashed border-red-200 rounded-lg p-6 flex flex-col items-center justify-center text-red-400 hover:text-red-600 hover:border-red-400 transition-colors cursor-pointer bg-red-50/50">
                  <ImageIcon className="w-8 h-8 mb-2 opacity-70" />
                  <span className="text-xs text-center font-medium">Görsel yüklemek için tıklayın</span>
                </div>
              </div>
              <button 
                onClick={handleNewNcrSubmit}
                disabled={!product || !defect || !quantity}
                className="w-full bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white font-bold py-3 rounded-lg flex items-center justify-center transition-all shadow-md mt-4"
              >
                <Send className="w-4 h-4 mr-2" /> Bildirimi Gönder (Puan Düşer)
              </button>
            </div>
          </div>
        )}

        <div className={`space-y-4 ${role === "factory" ? "lg:col-span-2" : "lg:col-span-3"}`}>
          <h2 className="text-lg font-bold text-gray-900 mb-4">Aktif NCR Kayıtları - {selectedSupplier}</h2>
          
          {visibleNcrList.length === 0 ? (
            <div className="bg-white border border-red-100 p-8 rounded-xl text-center text-red-400 font-medium shadow-sm">
              Bu tedarikçi için henüz buluta kaydedilmiş NCR bulunmuyor.
            </div>
          ) : (
            visibleNcrList.map((ncr) => (
              <div key={ncr.id} className="glass-panel p-6 flex flex-col md:flex-row gap-6 relative overflow-hidden group">
                <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${ncr.status === "Beklemede" ? "bg-orange-500" : "bg-green-500"}`}></div>
                <div className="flex-1 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <span className="px-2.5 py-1 bg-red-50 border border-red-100 text-gray-800 text-xs rounded-md font-mono font-bold shadow-sm">{ncr.id}</span>
                      <span className="text-sm text-gray-500 flex items-center font-medium"><Clock className="w-3.5 h-3.5 mr-1" /> {ncr.date}</span>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold flex items-center ${ncr.status === "Beklemede" ? "bg-orange-100 text-orange-700 border border-orange-200" : "bg-green-100 text-green-700 border border-green-200"}`}>
                      {ncr.status === "Beklemede" ? <AlertCircle className="w-3.5 h-3.5 mr-1.5" /> : <CheckCircle2 className="w-3.5 h-3.5 mr-1.5" />}
                      {ncr.status}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{ncr.product}</h3>
                    <p className="text-gray-700 mt-1 flex items-center font-medium">
                      <span className="text-red-600 font-bold mr-2">{ncr.quantity} Adet</span>
                      | <span className="ml-2">{ncr.defect}</span>
                    </p>
                  </div>
                </div>
                <div className="w-full md:w-1/3 bg-red-50/50 p-4 rounded-xl border border-red-100 flex flex-col justify-center shadow-sm">
                  {ncr.status === "Çözüldü" ? (
                    <div>
                      <h4 className="text-xs font-bold text-gray-800 mb-2 uppercase tracking-wider">Alınan Aksiyon / Kök Neden</h4>
                      <p className="text-sm text-gray-900 bg-white p-3 rounded-lg border border-red-200 shadow-sm">{ncr.supplierAction}</p>
                    </div>
                  ) : (
                    role === "supplier" ? (
                      <div className="space-y-3">
                        <h4 className="text-xs font-bold text-gray-800 uppercase tracking-wider">Aksiyon Girişi</h4>
                        <textarea 
                          value={newAction} onChange={(e) => setNewAction(e.target.value)}
                          placeholder="Kök neden ve aksiyon..." 
                          className="w-full bg-white border border-red-200 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:border-red-500 transition-colors resize-none shadow-sm"
                          rows={2}
                        />
                        <button 
                          onClick={() => handleActionSubmit(ncr.id)} disabled={!newAction.trim()}
                          className="w-full bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white text-sm font-bold py-2 rounded-lg transition-all shadow-sm"
                        >Aksiyonu Kaydet</button>
                      </div>
                    ) : (
                      <div className="text-center p-4">
                        <Clock className="w-8 h-8 text-orange-400 mx-auto mb-2 opacity-50" />
                        <p className="text-sm text-gray-500 font-medium">Tedarikçi aksiyonu bekleniyor...</p>
                      </div>
                    )
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
