'use client';

import { useState, useEffect } from "react";
import Link from "next/link";
import { 
  LayoutDashboard, 
  DoorOpen, 
  Users, 
  MessageSquare, 
  ChevronLeft, 
  ChevronRight,
  LogOut,
  ChevronDown,
  Settings,
  CreditCard,
  Target,
  X
} from "lucide-react";
import Logo from "@/components/ui/logo/Logo";
import Image from "next/image";
import smile_face from "@/assets/landing_page/smile_face1.svg";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  useEffect(() => {
    const width = isCollapsed ? '80px' : '288px';
    document.documentElement.style.setProperty('--sidebar-width', width);
    return () => {
      document.documentElement.style.removeProperty('--sidebar-width');
    };
  }, [isCollapsed]);

  const [role, setRole] = useState<'landlord' | 'manager'>('manager');

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard, href: "/admin", active: true, roles: ['landlord', 'manager'] },
    { name: "Rooms", icon: DoorOpen, href: "/admin/rooms", active: false, roles: ['landlord', 'manager'] },
    { name: "Tenants", icon: Users, href: "/admin/users", active: false, roles: ['landlord', 'manager'] },
    { name: "Messages", icon: MessageSquare, href: "/admin/messages", active: false, roles: ['landlord', 'manager'] },
    { name: "Billing", icon: CreditCard, href: "/admin/billing", active: false, roles: ['landlord'] },
    { name: "Settings", icon: Settings, href: "/admin/settings", active: false, roles: ['landlord'] },
  ];

  const filteredItems = menuItems.filter(item => item.roles.includes(role));

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Sidebar Container */}
      <div className={`
        fixed inset-y-0 left-0 z-50 lg:sticky lg:top-0 lg:z-20
        bg-[#EFEEE7] h-screen transition-all duration-300 flex flex-col shrink-0 font-poppins
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        ${isCollapsed ? 'w-20' : 'w-72'}
        p-6
      `}>
        {/* Mobile Close Button */}
        <button 
          onClick={onClose}
          className="lg:hidden absolute right-4 top-6 text-gray-400 hover:text-primary-red transition"
        >
          <X size={24} />
        </button>

        {/* Logo */}
        <div className="mb-10 lg:mb-12 overflow-hidden pr-8 lg:pr-0">
          {isCollapsed ? (
            <div className="w-full flex justify-center">
              <div className="w-10 h-10 bg-primary-red rounded-lg flex items-center justify-center text-white font-bold text-xl font-sora">N</div>
            </div>
          ) : (
            <Logo />
          )}
        </div>

        {/* Nav Items */}
        <nav className="flex-1 space-y-4">
          {filteredItems.map((item) => (
            <Link 
              key={item.name} 
              href={item.href}
              className={`flex items-center gap-4 py-3 px-4 rounded-xl transition font-bold ${
                item.active 
                  ? "bg-white text-black shadow-sm" 
                  : "text-gray-500 hover:bg-gray-100/50"
              }`}
            >
              <item.icon size={22} className={item.active ? "text-primary-red" : ""} />
              {(!isCollapsed || (isOpen && !isCollapsed)) && <span className="text-base font-sora tracking-tight">{item.name}</span>}
            </Link>
          ))}
        </nav>

        {/* Profile / Bottom Area */}
        <div className="relative mt-auto pt-6 border-t border-gray-200">
          <div 
            className="flex items-center gap-3 cursor-pointer p-2 rounded-xl hover:bg-white hover:shadow-sm transition"
            onClick={() => setShowProfileMenu(!showProfileMenu)}
          >
            <div className="w-10 h-10 lg:w-11 lg:h-11 bg-gray-300 rounded-lg overflow-hidden flex-shrink-0 border-2 border-white shadow-sm">
               <Image src={smile_face} alt="User" width={44} height={44} className="object-cover" />
            </div>
            {!isCollapsed && (
              <div className="flex-1 min-w-0">
                <h4 className="font-bold text-xs lg:text-sm truncate font-sora">Name</h4>
                <p className="text-[10px] lg:text-xs text-gray-500 truncate capitalize font-poppins">{role.replace('-', ' ')}</p>
                <p className="text-[10px] text-gray-400 truncate font-poppins font-semibold">hello123@gmail.com</p>
              </div>
            )}
          </div>

          {/* Floating Menu Placeholder */}
          {showProfileMenu && (!isCollapsed || isOpen) && (
            <div className="absolute bottom-full left-0 mb-2 w-full bg-white rounded-2xl shadow-xl p-4 z-50 animate-in fade-in slide-in-from-bottom-2">
              <h5 className="text-[10px] font-bold text-gray-400 mb-2 px-2 font-sora uppercase tracking-widest">Switch View</h5>
              <div className="space-y-2">
                <button 
                  onClick={() => setRole('manager')}
                  className={`w-full text-left px-2 py-1.5 text-xs font-bold rounded-lg transition font-sora ${role === 'manager' ? 'bg-gray-100 text-primary-red' : 'text-gray-600 hover:bg-gray-50'}`}
                >
                  Dorm Manager View
                </button>
                <button 
                  onClick={() => setRole('landlord')}
                  className={`w-full text-left px-3 py-1.5 text-xs font-bold rounded-lg transition font-sora ${role === 'landlord' ? 'bg-gray-100 text-primary-red' : 'text-gray-600 hover:bg-gray-50'}`}
                >
                  Landlord View
                </button>
                <hr className="my-2 border-gray-100" />
                <button className="w-full text-left px-2 py-1.5 text-xs font-bold text-gray-600 hover:bg-gray-50 rounded-lg flex items-center gap-2 transition font-sora">
                  <LogOut size={16} /> Logout
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Desktop Collapse Toggle */}
        <button 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="hidden lg:flex absolute -right-3 top-24 bg-primary-red text-white w-6 h-6 rounded-full items-center justify-center shadow-lg border-2 border-[#EFEEE7] hover:scale-110 transition"
        >
          {isCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </button>
      </div>
    </>
  );
}
