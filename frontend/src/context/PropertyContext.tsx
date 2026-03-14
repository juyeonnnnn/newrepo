'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { Accommodation, getAllAccommodations } from "@/services/accommodationService";
import { usePathname, useRouter } from "next/navigation";

interface PropertyContextType {
  activeProperty: Accommodation | null; // null if Global View
  properties: Accommodation[];
  isLoading: boolean;
  role: 'landlord' | 'manager';
  setRole: (role: 'landlord' | 'manager') => void;
  switchProperty: (id: string | null) => void;
}

const PropertyContext = createContext<PropertyContextType | undefined>(undefined);

export function PropertyProvider({ children }: { children: React.ReactNode }) {
  const [properties, setProperties] = useState<Accommodation[]>([]);
  const [activeProperty, setActiveProperty] = useState<Accommodation | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [role, setRole] = useState<'landlord' | 'manager'>('landlord');
  
  const pathname = usePathname();
  const router = useRouter();

  const switchProperty = useCallback((id: string | null) => {
    if (!id) {
      setActiveProperty(null);
      router.push('/admin');
    } else {
      const found = properties.find(p => p.id === id);
      if (found) {
        setActiveProperty(found);
        router.push(`/admin/p/${id}/dashboard`);
      }
    }
  }, [properties, router]);

  useEffect(() => {
    let isMounted = true;
    
    getAllAccommodations().then(data => {
      if (!isMounted) return;
      setProperties(data);
      
      const match = pathname.match(/\/admin\/p\/([^\/]+)/);
      if (match) {
        const id = match[1];
        const found = data.find(p => p.id === id);
        if (found && activeProperty?.id !== found.id) setActiveProperty(found);
      } else if (role === 'manager' && data.length > 0 && !activeProperty) {
        // Auto-select first property for managers and redirect
        const firstProp = data[0];
        setActiveProperty(firstProp);
        if (pathname === '/admin') {
          router.push(`/admin/p/${firstProp.id}/dashboard`);
        }
      }
      setIsLoading(false);
    });

    return () => { isMounted = false; };
    // activeProperty is intentionally excluded to avoid infinite loops during property synchronization
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, role, router]); 

  return (
    <PropertyContext.Provider value={{ 
      activeProperty, 
      properties, 
      isLoading, 
      role, 
      setRole, 
      switchProperty 
    }}>
      {children}
    </PropertyContext.Provider>
  );
}

export function useProperty() {
  const context = useContext(PropertyContext);
  if (context === undefined) {
    throw new Error('useProperty must be used within a PropertyProvider');
  }
  return context;
}
