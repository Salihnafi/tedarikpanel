"use client";

import { useState, useEffect } from "react";
import { Clock as ClockIcon } from "lucide-react";

export default function Clock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = { 
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
        hour: '2-digit', minute: '2-digit', second: '2-digit'
      };
      setTime(now.toLocaleDateString('tr-TR', options));
    };
    
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  if (!time) return <div className="h-10"></div>;

  return (
    <div className="absolute top-4 right-8 flex items-center bg-white/90 backdrop-blur-md border border-red-100 shadow-sm px-5 py-2.5 rounded-full text-red-900 text-sm font-bold z-50 transition-all hover:shadow-md">
      <ClockIcon className="w-4 h-4 mr-2 text-red-600" />
      {time}
    </div>
  );
}
