'use client';

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import PropertyWizard from "@/components/admin/wizard/PropertyWizard";
import { getAccommodationById } from "@/services/accommodationService";

export default function EditDormPage() {
  const { id } = useParams();
  const [initialData, setInitialData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      getAccommodationById(id as string).then(data => {
        setInitialData(data);
        setLoading(false);
      });
    }
  }, [id]);

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-[#F4F1EA]">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-[#8A4242] border-t-transparent rounded-full animate-spin"></div>
          <p className="font-sora font-bold text-[#8A4242]">Loading property details...</p>
        </div>
      </div>
    );
  }

  return <PropertyWizard initialData={initialData} isEdit={true} />;
}
