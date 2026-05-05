"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  AlertTriangle, 
  Headset, 
  Truck, 
  Lightbulb, 
  FileText,
  UserCircle,
  BarChart3
} from "lucide-react";
import { useState } from "react";

export default function Sidebar() {
  const pathname = usePathname();
  const [role, setRole] = useState<"factory" | "supplier">("factory");

  const navItems = [
    { name: "Tedarikçi Puanlama", href: "/dashboard", icon: BarChart3 },
    { name: "Hata & DÖF (NCR)", href: "/", icon: AlertTriangle },
    { name: "SSH Döngüsü", href: "/ssh", icon: Headset },
    { name: "Sevkiyat Onayı", href: "/shipment", icon: Truck },
    { name: "Öneri & Proje", href: "/projects", icon: Lightbulb },
    { name: "Teknik Doküman", href: "/documents", icon: FileText },
  ];

  return (
    <aside className="w-64 h-screen bg-white flex flex-col m-4 rounded-2xl overflow-hidden sticky top-4 border border-red-100 shadow-xl shadow-red-900/5">
      <div className="p-6 border-b border-red-50 flex flex-col items-center justify-center">
        <img 
          src="/logo.png?v=4" 
          alt="Kelebek Mobilya Logo" 
          className="w-56 h-auto object-contain mb-3"
        />
        <h3 className="text-xs font-bold tracking-widest text-red-600 text-center uppercase bg-red-50 px-3 py-1 rounded mt-1 border border-red-100">
          Tedarik Portalı
        </h3>
      </div>

      <div className="p-4 border-b border-gray-100">
        <p className="text-xs text-gray-500 mb-2 uppercase tracking-wider font-semibold">Aktif Rol</p>
        <div className="flex bg-gray-50 rounded-lg p-1 border border-gray-200">
          <button 
            onClick={() => setRole("factory")}
            className={`flex-1 py-2 text-xs font-medium rounded-md transition-all ${role === 'factory' ? 'bg-red-600 text-white shadow-sm' : 'text-gray-700 hover:text-gray-900 hover:bg-gray-200/50'}`}
          >
            Fabrika
          </button>
          <button 
            onClick={() => setRole("supplier")}
            className={`flex-1 py-2 text-xs font-medium rounded-md transition-all ${role === 'supplier' ? 'bg-red-600 text-white shadow-sm' : 'text-gray-700 hover:text-gray-900 hover:bg-gray-200/50'}`}
          >
            Tedarikçi
          </button>
        </div>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
        <p className="text-xs text-gray-500 mb-4 px-2 uppercase tracking-wider font-semibold">Modüller</p>
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link key={item.name} href={item.href}>
              <div className={`flex items-center space-x-3 px-3 py-3 rounded-lg transition-all duration-200 group ${isActive ? 'bg-red-50 text-red-700 border border-red-100 font-semibold shadow-sm' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}`}>
                <item.icon className={`w-5 h-5 ${isActive ? 'text-red-600' : 'text-gray-400 group-hover:text-red-600'}`} />
                <span className="text-sm">{item.name}</span>
              </div>
            </Link>
          );
        })}
      </nav>    </aside>
  );
}
