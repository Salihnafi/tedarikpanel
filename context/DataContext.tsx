"use client";
import { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { db } from "@/lib/firebase";
import { collection, onSnapshot, doc, updateDoc, setDoc, getDocs } from "firebase/firestore";

export type SupplierData = {
  id: string; // Firestore document ID
  name: string;
  ncrCount: number;
  shipmentScore: number;
  score: number;
  trend: "up" | "down";
};

type DataContextType = {
  suppliersData: SupplierData[];
  decreaseScore: (supplierName: string, amount: number) => Promise<void>;
  addNcrPenalty: (supplierName: string) => Promise<void>;
};

const DataContext = createContext<DataContextType | undefined>(undefined);

const defaultSuppliers = [
  { id: "s1", name: "Ünlü Ahşap", ncrCount: 1, shipmentScore: 98, score: 95, trend: "up" },
  { id: "s2", name: "Erart Mobilya", ncrCount: 2, shipmentScore: 95, score: 92, trend: "up" },
  { id: "s3", name: "Kılıç Konsept", ncrCount: 5, shipmentScore: 88, score: 85, trend: "down" },
  { id: "s4", name: "Miss Koltuk", ncrCount: 12, shipmentScore: 70, score: 72, trend: "down" },
];

export function DataProvider({ children }: { children: ReactNode }) {
  const [suppliersData, setSuppliersData] = useState<SupplierData[]>([]);

  // Veritabanı başlatma ve canlı dinleme
  useEffect(() => {
    const suppliersRef = collection(db, "suppliers");
    
    // Veritabanı boşsa varsayılan verileri yükle
    const initializeDB = async () => {
      const snapshot = await getDocs(suppliersRef);
      if (snapshot.empty) {
        console.log("Veritabanı boş, örnek veriler yükleniyor...");
        for (const s of defaultSuppliers) {
          await setDoc(doc(db, "suppliers", s.id), s);
        }
      }
    };
    initializeDB();

    // Verileri anlık (canlı) dinle
    const unsubscribe = onSnapshot(suppliersRef, (snapshot) => {
      const data: SupplierData[] = [];
      snapshot.forEach((doc) => {
        data.push(doc.data() as SupplierData);
      });
      // Puan sırasına göre diz
      data.sort((a, b) => b.score - a.score);
      setSuppliersData(data);
    });

    return () => unsubscribe();
  }, []);

  const decreaseScore = async (supplierName: string, amount: number) => {
    const target = suppliersData.find(s => s.name === supplierName);
    if (target) {
      const newScore = Math.max(0, target.score - amount);
      const supplierRef = doc(db, "suppliers", target.id);
      await updateDoc(supplierRef, {
        score: newScore,
        trend: "down"
      });
    }
  };

  const addNcrPenalty = async (supplierName: string) => {
    const target = suppliersData.find(s => s.name === supplierName);
    if (target) {
      const newScore = Math.max(0, target.score - 5);
      const supplierRef = doc(db, "suppliers", target.id);
      await updateDoc(supplierRef, {
        ncrCount: target.ncrCount + 1,
        score: newScore,
        trend: "down"
      });
    }
  };

  return (
    <DataContext.Provider value={{ suppliersData, decreaseScore, addNcrPenalty }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (!context) throw new Error("useData must be used within DataProvider");
  return context;
}
