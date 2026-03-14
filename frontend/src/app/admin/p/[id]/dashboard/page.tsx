'use client';

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { getAccommodationById } from "@/services/accommodationService";
import ManagerDashboard from "@/components/admin/dashboards/ManagerDashboard";

export default function PropertyDashboardRoute() {
  const { id } = useParams();
  const [property, setProperty] = useState<any>(null);

  useEffect(() => {
    if (id) {
       getAccommodationById(id as string).then(setProperty);
    }
  }, [id]);

  if (!property) return (
    <div className="h-screen flex items-center justify-center bg-[#F4F1EA]">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-[#A34A4A] border-t-transparent rounded-full animate-spin"></div>
        <p className="font-sora font-bold text-[#A34A4A]">Loading building data...</p>
      </div>
    </div>
  );

  return <ManagerDashboard propertyName={property.name} />;
}
