'use client';

import { useState } from "react";
import Sidebar from "@/components/layout/admin/Sidebar";
import bgImage from "@/assets/admin/bg-image.png";
import smile_face from "@/assets/landing_page/smile_face1.svg";
import Image from "next/image";
import { Menu } from "lucide-react";

import { PropertyProvider } from "@/context/PropertyContext";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <PropertyProvider>
      <div 
      className="flex min-h-screen bg-[#FDFCF8] font-geist-sans relative overflow-x-hidden"
      style={{
        backgroundImage: `url(${bgImage.src})`,
        backgroundRepeat: 'repeat',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      {/* Mobile Header/Toggle */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-2xl border-b border-gray-100 p-4 flex items-center justify-between shadow-sm h-24">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 flex items-center justify-center overflow-hidden">
            <Image src={smile_face} alt="NestUP" width={48} height={48} className="object-contain" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold font-sora text-base text-foreground">NestUP</span>
            <span className="text-xs font-bold text-primary-red uppercase tracking-widest">Admin Portal</span>
          </div>
        </div>
        <button 
          onClick={() => setIsSidebarOpen(true)}
          className="p-4 text-gray-600 bg-gray-50 rounded-2xl hover:text-primary-red transition active:scale-95 shadow-sm"
        >
          <Menu size={28} />
        </button>
      </div>

      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      
      <main className="flex-1 relative z-10 transition-all duration-300 pt-24 lg:pt-0">
        {children}
      </main>
      </div>
    </PropertyProvider>
  );
}
