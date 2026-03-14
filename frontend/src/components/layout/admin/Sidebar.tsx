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
  X,
  Building2,
  Users2Icon,
  UserCheck
} from "lucide-react";
import Logo from "@/components/ui/logo/Logo";
import Image from "next/image";
import smile_face from "@/assets/landing_page/smile_face1.svg";
import { useProperty } from "@/context/PropertyContext";
import PropertySwitcher from "./PropertySwitcher";
import { CheckBadgeIcon } from "@heroicons/react/24/outline";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const { role, setRole, activeProperty, properties, switchProperty } = useProperty();
  
  // Removed redundant switchState

  useEffect(() => {
    const width = isCollapsed ? '80px' : '288px';
    document.documentElement.style.setProperty('--sidebar-width', width);
    return () => {
      document.documentElement.style.removeProperty('--sidebar-width');
    };
  }, [isCollapsed]);

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard, href: activeProperty ? `/admin/p/${activeProperty.id}/dashboard` : "/admin", active: true, roles: ['landlord', 'manager'] },
    { name: "Properties", icon: Building2, href: "/admin/accommodations", active: false, roles: ['landlord'] },
    { name: "Rooms", icon: DoorOpen, href: "/admin/rooms", active: false, roles: ['landlord', 'manager'] },
    { name: "Tenants", icon: Users, href: "/admin/users", active: false, roles: ['landlord', 'manager'] },
    { name: "Managers", icon: UserCheck, href: "/admin/messages", active: false, roles: ['landlord'] },
    { name: "Billing", icon: CreditCard, href: "/admin/billing", active: false, roles: ['landlord'] },
    { name: "Settings", icon: Settings, href: "/admin/settings", active: false, roles: ['landlord'] },
  ];

  const filteredItems = menuItems.filter(item => item.roles.includes(role));
  
  // Removed redundant switch handlers

  return (
    <>
      {/* Redundant modal removed */}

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

        {/* Property Switcher - Accessible to both roles now */}
        {!isCollapsed && <PropertySwitcher />}
        
        {isCollapsed && (
          <button onClick={() => setIsCollapsed(false)} className="mx-auto mb-6 w-10 h-10 bg-[#F4F1EA] rounded-xl flex items-center justify-center text-gray-400 hover:text-primary-red transition-colors">
            <Building2 size={20} />
          </button>
        )}

        {/* Nav Items */}
        <nav className="flex-1 space-y-4">
          {filteredItems.map((item) => (
            <Link 
              key={item.name} 
              href={item.href}
              className={`flex items-center gap-4 py-3 px-4 rounded-xl transition font-bold group ${
                item.active 
                  ? "bg-white text-black shadow-sm" 
                  : "text-gray-500 hover:bg-gray-100/50"
              }`}
            >
              <item.icon size={22} className={item.active ? "text-primary-red" : "group-hover:text-primary-red transition-colors"} />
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
                <p className="text-[10px] lg:text-xs text-gray-500 truncate capitalize font-poppins">{role ? role.replace('-', ' ') : 'Manager'}</p>
                <p className="text-[10px] text-gray-400 truncate font-poppins font-semibold">hello123@gmail.com</p>
              </div>
            )}
          </div>

          {/* Floating Menu - Refined per screenshot */}
          {showProfileMenu && (!isCollapsed || isOpen) && (
            <div className="absolute bottom-full left-0 mb-4 w-full bg-white rounded-[1.5rem] shadow-2xl p-5 z-50 animate-in fade-in slide-in-from-bottom-4 duration-300 border border-gray-50">
              
              <h5 className="text-[10px] font-bold text-gray-400 mb-2 px-1 font-sora uppercase tracking-widest">Dev Role Switch</h5>
              
              {role === 'landlord' ? (
                <button 
                  onClick={() => { 
                    setRole('manager'); 
                    setShowProfileMenu(false);
                    switchProperty(null); // Triggers auto-selection
                  }}
                  className="w-full text-left px-1 py-1.5 text-xs font-bold text-gray-600 hover:text-primary-red transition font-sora mb-2"
                >
                  To Manager View
                </button>
              ) : (
                <button 
                  onClick={() => { 
                    setRole('landlord'); 
                    setShowProfileMenu(false);
                    switchProperty(null); // Return to global
                  }}
                  className="w-full text-left px-1 py-1.5 text-xs font-bold text-gray-600 hover:text-primary-red transition font-sora mb-2"
                >
                  To Landlord View
                </button>
              )}

              <div className="h-[1px] bg-gray-100 my-3" />
              <button className="w-full text-left px-1 text-xs font-bold text-gray-600 hover:text-primary-red transition font-sora flex items-center gap-2">
                <LogOut size={16} /> Logout
              </button>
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
