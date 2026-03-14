'use client';

import React, { useRef } from "react";
import { FileText, AlertCircle, CheckCircle2, Upload } from "lucide-react";

interface DocumentsStepProps {
  formData: any;
  onChange: (data: any) => void;
  errors: Record<string, string>;
  isEdit?: boolean;
}

export default function DocumentsStep({ formData, onChange, errors, isEdit = false }: DocumentsStepProps) {
  const idInputRef = useRef<HTMLInputElement>(null);
  const docInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, field: string) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      onChange({ ...formData, [field]: url, [`${field}Name`]: file.name });
    }
  };

  const roomCount = formData.rooms?.length || 0;

  return (
    <div className="flex-1 w-full overflow-y-auto px-6 lg:px-12 py-5 lg:py-6 animate-in fade-in duration-500 custom-scrollbar relative flex flex-col">
      <h3 className="text-lg lg:text-xl font-bold text-[#8A4242] font-sora mb-8 shrink-0">Requirements</h3>
      
      <div className="flex-1 flex flex-col gap-10 max-w-2xl mx-auto w-full">
        
        {/* Valid ID Upload */}
        <div className="space-y-4">
          <label className="block text-sm font-bold text-gray-700 font-sora">Upload Valid ID</label>
          <div 
            onClick={isEdit ? undefined : () => idInputRef.current?.click()}
            className={`cursor-pointer border-2 border-dashed rounded-[2rem] p-8 transition-all flex flex-col items-center justify-center gap-3 bg-gray-50/50 hover:bg-gray-100/50 ${formData.idDocument ? 'border-[#7D9D74] bg-[#7D9D74]/5' : 'border-gray-100'} ${isEdit ? 'cursor-not-allowed opacity-80' : ''}`}
          >
            <input 
              type="file" 
              ref={idInputRef} 
              className="hidden" 
              onChange={(e) => handleFileChange(e, 'idDocument')}
              accept=".pdf,.jpg,.jpeg,.png"
            />
            <div className={`p-4 rounded-2xl bg-white shadow-sm transition-transform ${formData.idDocument ? 'scale-110' : ''}`}>
              {formData.idDocument ? (
                <CheckCircle2 className="text-[#7D9D74]" size={28} />
              ) : (
                <div className="relative">
                  <FileText className="text-[#D67072]" size={28} />
                  <div className="absolute -bottom-1 -right-1 bg-[#D67072] rounded-full p-1 text-white shadow-sm">
                    <Upload size={10} strokeWidth={3} />
                  </div>
                </div>
              )}
            </div>
            <div className="text-center w-full px-4 overflow-hidden">
              <p className="text-[13px] font-bold font-sora text-gray-800 break-all line-clamp-2">
                {formData.idDocumentName ? (
                  formData.idDocumentName
                ) : isEdit ? (
                  <span className="text-gray-400 italic">Document Uploaded</span>
                ) : (
                  <>Click to upload <span className="text-[#9AC1D9]">Document</span></>
                )}
              </p>
              {!formData.idDocument && !isEdit && <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mt-1 opacity-60">Valid ID (PDF, JPG, PNG)</p>}
              {isEdit && <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mt-1 opacity-60 italic">Documents cannot be changed</p>}
            </div>
          </div>
          {errors.idDocument && <p className="text-[11px] text-red-500 font-bold ml-4">{errors.idDocument}</p>}
        </div>

        {/* Verification Document Upload */}
        <div className="space-y-4">
          <label className="block text-sm font-bold text-gray-700 font-sora">Upload Verification Document</label>
          <div 
            onClick={isEdit ? undefined : () => docInputRef.current?.click()}
            className={`cursor-pointer border-2 border-dashed rounded-[2rem] p-8 transition-all flex flex-col items-center justify-center gap-3 bg-gray-50/50 hover:bg-gray-100/50 ${formData.verificationDocument ? 'border-[#7D9D74] bg-[#7D9D74]/5' : 'border-gray-100'} ${isEdit ? 'cursor-not-allowed opacity-80' : ''}`}
          >
            <input 
              type="file" 
              ref={docInputRef} 
              className="hidden" 
              onChange={(e) => handleFileChange(e, 'verificationDocument')}
              accept=".pdf,.jpg,.jpeg,.png"
            />
            <div className={`p-4 rounded-2xl bg-white shadow-sm transition-transform ${formData.verificationDocument ? 'scale-110' : ''}`}>
              {formData.verificationDocument ? (
                <CheckCircle2 className="text-[#7D9D74]" size={28} />
              ) : (
                <div className="relative">
                  <FileText className="text-[#D67072]" size={28} />
                  <div className="absolute -bottom-1 -right-1 bg-[#D67072] rounded-full p-1 text-white shadow-sm">
                    <Upload size={10} strokeWidth={3} />
                  </div>
                </div>
              )}
            </div>
            <div className="text-center w-full px-4 overflow-hidden">
              <p className="text-[13px] font-bold font-sora text-gray-800 break-all line-clamp-2">
                {formData.verificationDocumentName ? (
                  formData.verificationDocumentName
                ) : isEdit ? (
                   <span className="text-gray-400 italic">Document Uploaded</span>
                ) : (
                  <>Click to upload <span className="text-[#9AC1D9]">Document</span></>
                )}
              </p>
              {!formData.verificationDocument && !isEdit && <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mt-1 opacity-60">Verification (PDF, JPG, PNG)</p>}
              {isEdit && <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mt-1 opacity-60 italic">Documents cannot be changed</p>}
            </div>
          </div>
          {errors.verificationDocument && <p className="text-[11px] text-red-500 font-bold ml-4">{errors.verificationDocument}</p>}
        </div>

      </div>

      {/* Review Summary */}
      <div className="mt-auto pt-8 border-t border-gray-100">
        <div className="bg-[#8A4242] rounded-2xl p-4 lg:p-6 flex items-center justify-between text-white shadow-lg animate-in slide-in-from-bottom-4 duration-500">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center backdrop-blur-sm">
              <FileText size={24} />
            </div>
            <div>
              <p className="text-[10px] font-bold opacity-70 uppercase tracking-widest leading-none mb-1.5">Review Summary</p>
              <h4 className="font-bold font-sora text-sm lg:text-base leading-none">{formData.name || 'Unnamed Dorm'}</h4>
            </div>
          </div>
          
          <div className="flex gap-4 lg:gap-8 items-center text-right">
             <div className="hidden sm:block">
                <p className="text-[10px] font-bold opacity-70 uppercase tracking-widest leading-none mb-1.5">Total Capacity</p>
                <p className="font-bold font-sora text-sm lg:text-base leading-none">
                  {formData.rooms?.reduce((acc: number, r: any) => acc + Number(r.capacity), 0) || 0} Persons
                </p>
             </div>
             <div className="bg-white/10 px-4 py-2 rounded-xl backdrop-blur-sm border border-white/5">
                <p className="text-[10px] font-bold opacity-70 uppercase tracking-widest leading-none mb-1">Total Rooms</p>
                <p className="font-bold font-sora text-base lg:text-lg leading-none">{roomCount}</p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
