'use client';

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { X, AlertTriangle } from "lucide-react";
import Link from "next/link";
import WizardProgress from "@/components/admin/wizard/common/WizardProgress";
import WizardFooter from "@/components/admin/wizard/common/WizardFooter";
import DormDetailsStep from "@/components/admin/wizard/dorm-details/DormDetailsStep";
import AmenitiesStep from "@/components/admin/wizard/amenities/AmenitiesStep";
import PhotoUploadStep from "@/components/admin/wizard/photo-upload/PhotoUploadStep";
import BulkRoomStep from "@/components/admin/wizard/bulk-room/BulkRoomStep";
import DocumentsStep from "@/components/admin/wizard/documents/DocumentsStep";
import SuccessToast from "@/components/ui/SuccessToast";
import { getRoomTypeName } from "@/components/admin/wizard/bulk-room/types";

interface PropertyWizardProps {
  initialData?: any;
  isEdit?: boolean;
}

export default function PropertyWizard({ initialData, isEdit = false }: PropertyWizardProps) {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);

  const defaultFormData = {
    // Step 1
    name: "",
    description: "",
    status: "",
    gender: "",
    location: "",
    isPinned: false,
    contactEmail: "",
    contactPhone: "",
    // Step 2
    amenities: [] as string[],
    rules: [] as string[],
    landmarks: [] as string[],
    // Step 3
    dormImages: [
      "https://images.unsplash.com/photo-1555854817-5b2260d5bc66?auto=format&fit=crop&q=80&w=400",
      "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&q=80&w=400",
      "https://images.unsplash.com/photo-1629831999902-3c32e987f2ff?auto=format&fit=crop&q=80&w=400",
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=400"
    ] as string[],
    roomGalleries: [] as any[],
    // Step 4
    rooms: [] as any[],
    // Step 5
    idDocument: null as string | null,
    verificationDocument: null as string | null,
  };

  const [formData, setFormData] = useState(defaultFormData);

  useEffect(() => {
    if (initialData) {
      const dataWithOriginalCapacity = {
        ...initialData,
        rooms: initialData.rooms?.map((r: any) => ({
          ...r,
          originalCapacity: r.capacity
        })) || []
      };
      setTimeout(() => {
        setFormData(prev => ({ ...prev, ...dataWithOriginalCapacity }));
      }, 0);
    }
  }, [initialData]);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showSuccess, setShowSuccess] = useState(false);
  const totalSteps = 5;

  // Step 1 & 3: update entire formData
  const handleDataUpdate = (data: any) => {
    setFormData(data);
    setErrors({});
  };

  // Step 1: field change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handlePinLocation = () => {
    if (isEdit) return; // Exact Location/Address is NOT editable
    setFormData(prev => ({ ...prev, isPinned: true }));
    if (errors.pinnedLocation) setErrors(prev => ({ ...prev, pinnedLocation: '' }));
  };

  // Step 2: toggle a chip
  const handleToggleAmenity = (group: string, item: string) => {
    setFormData(prev => {
      const current: string[] = (prev as any)[group] ?? [];
      const updated = current.includes(item)
        ? current.filter(i => i !== item)
        : [...current, item];
      return { ...prev, [group]: updated };
    });
    if (errors.amenities) setErrors(prev => ({ ...prev, amenities: '' }));
  };

  // Validators
  const validateStep1 = () => {
    const e: Record<string, string> = {};
    if (!formData.name.trim()) e.name = "Dormitory name is required.";
    if (!formData.description.trim()) e.description = "Dorm description is required.";
    if (!formData.status) e.status = "Please select a status.";
    if (!formData.gender) e.gender = "Please select a gender designation.";
    if (!formData.location.trim()) e.location = "Location is required.";
    if (!formData.isPinned) e.pinnedLocation = "Please pin a location on the map.";
    if (!formData.contactPhone.trim()) e.contactPhone = "Contact phone is required.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const validateStep2 = () => {
    const total = formData.amenities.length + formData.rules.length + formData.landmarks.length;
    if (total === 0) {
      setErrors({ amenities: "Please select at least one amenity, rule, or landmark." });
      return false;
    }
    setErrors({});
    return true;
  };

  const validateStep3 = () => {
    if (formData.rooms.length === 0) {
       setErrors({ rooms: "Please generate at least one room to continue." });
       return false;
    }
    setErrors({});
    return true;
  };

  const validateStep4 = () => {
    if (formData.dormImages.length === 0) {
       setErrors({ photos: "Please upload at least one dormitory picture." });
       return false;
    }

    // Check if each active room type has at least one picture
    const capacities = Array.from(new Set((formData.rooms || []).map((r: any) => Number(r.capacity))));
    const activeTypes = (capacities as number[]).map(getRoomTypeName);
    
    const incompleteGalleries = activeTypes.filter(type => {
      const gallery = (formData.roomGalleries || []).find((g: any) => g.type === type);
      return !gallery || (gallery.images || []).length === 0;
    });

    if (incompleteGalleries.length > 0) {
      setErrors({ photos: `Please upload at least one picture for: ${incompleteGalleries.join(", ")}` });
      return false;
    }

    setErrors({});
    return true;
  };
  
  const validateStep5 = () => {
    if (isEdit) return true; // Documents are not editable, so we assume they are already valid
    const e: Record<string, string> = {};
    if (!formData.idDocument) e.idDocument = "Valid ID is required.";
    if (!formData.verificationDocument) e.verificationDocument = "Verification document is required.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleNext = () => {
    if (currentStep === 1 && !validateStep1()) return;
    if (currentStep === 2 && !validateStep2()) return;
    if (currentStep === 3 && !validateStep3()) return; 
    if (currentStep === 4 && !validateStep4()) return;
    if (currentStep === 5 && !validateStep5()) return;
    
    if (currentStep === totalSteps) {
      // Final submission logic
      console.log(isEdit ? "Updating form:" : "Submitting form:", formData);
      setShowSuccess(true);
      
      // Delay redirect to show the success toast
      setTimeout(() => {
        router.push("/admin/accommodations");
      }, 2000);
      return;
    }
    
    setCurrentStep(prev => Math.min(prev + 1, totalSteps));
  };

  const handleBack = () => {
    setErrors({});
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleSaveDraft = () => router.push("/admin/accommodations");

  return (
    <div className="h-screen font-poppins flex flex-col p-4 pt-2 lg:p-6 overflow-hidden bg-transparent">
      
      {/* Folder Tabs */}
      <div className="flex items-end mb-0 ml-4 relative z-20 shrink-0">
        <Link href="/admin/accommodations" className="bg-[#D67072] text-white py-2 px-6 rounded-t-2xl flex items-center gap-3 shadow-sm opacity-80 hover:opacity-100 transition">
          <span className="font-bold text-xs lg:text-sm font-sora tracking-wide">Properties</span>
        </Link>
        <div className="bg-primary-red text-white py-2 px-6 rounded-t-2xl flex items-center gap-3 ml-1 shadow-sm relative z-30">
          <span className="font-bold text-xs lg:text-sm font-sora tracking-wide">
            {isEdit ? `Edit: ${formData.name || 'Dorm Record'}` : 'Create Dorm Record'}
          </span>
          <button onClick={() => router.push("/admin/accommodations")} className="hover:bg-white/20 p-0.5 rounded-full transition">
            <X size={12} />
          </button>
        </div>
      </div>

      {/* Main Folder Body */}
      <div className="bg-[#F4F1EA] rounded-2xl rounded-tl-none p-4 lg:p-6 shadow-lg border border-gray-100 flex-1 flex flex-col -mt-[1px] overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-700">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-4 shrink-0">
          <h2 className="text-xl lg:text-2xl font-bold font-sora text-[#8A4242]">
            {isEdit ? 'Edit Dorm Record' : 'Create Dorm Record'}
          </h2>
          <button 
            onClick={() => router.push("/admin/accommodations")}
            className="bg-[#B65D5D] text-white px-6 py-2 rounded-xl font-bold text-sm hover:opacity-90 transition shadow-md font-sora"
          >
            Cancel
          </button>
        </div>

        {/* Wizard Card */}
        <div className="bg-white rounded-2xl flex-1 flex flex-col shadow-sm border border-gray-100 min-w-0 overflow-hidden relative">
          
          {/* Compact Progress Bar */}
          <WizardProgress currentStep={currentStep} totalSteps={totalSteps} />

          {/* Step Content */}
          <div className="flex-1 min-w-0 relative overflow-hidden">
            <div className="absolute inset-0 flex flex-col">
              {currentStep === 1 && (
                <DormDetailsStep 
                  formData={formData} 
                  onChange={handleChange} 
                  errors={errors} 
                  onPinLocation={handlePinLocation}
                  isEdit={isEdit}
                />
              )}
              {currentStep === 2 && (
                <AmenitiesStep 
                  formData={formData} 
                  onToggle={handleToggleAmenity} 
                  errors={errors} 
                />
              )}
              {currentStep === 3 && (
                <BulkRoomStep 
                  formData={formData} 
                  onChange={handleDataUpdate} 
                  errors={errors}
                  isEdit={isEdit}
                />
              )}
              {currentStep === 4 && (
                <PhotoUploadStep 
                  formData={formData} 
                  onChange={handleDataUpdate} 
                  errors={errors} 
                />
              )}
              {currentStep === 5 && (
                <DocumentsStep 
                  formData={formData} 
                  onChange={handleDataUpdate} 
                  errors={errors}
                  isEdit={isEdit}
                />
              )}
            </div>
          </div>

          {/* Footer: Back + Next side by side + Save Draft */}
          <WizardFooter
            currentStep={currentStep}
            totalSteps={totalSteps}
            onNext={handleNext}
            onBack={handleBack}
            onSaveDraft={handleSaveDraft}
            isNextDisabled={currentStep === 3 && formData.rooms.length === 0}
            isEdit={isEdit}
          />
        </div>
      </div>

      <SuccessToast 
        show={showSuccess} 
        message={isEdit ? `${formData.name} has been successfully updated!` : `${formData.name} has been successfully created!`} 
        onClose={() => setShowSuccess(false)} 
      />

      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar { width: 5px; height: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #E5E1D8; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #d1d5db; }
      `}</style>
    </div>
  );
}
