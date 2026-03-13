'use client';

import { X, Upload } from "lucide-react";
import { useState } from "react";

interface ImageUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpload: (files: FileList) => void;
  title: string;
}

export default function ImageUploadModal({ isOpen, onClose, onUpload, title }: ImageUploadModalProps) {
  const [isDragging, setIsDragging] = useState(false);

  if (!isOpen) return null;

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files) {
      onUpload(e.dataTransfer.files);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 lg:pl-[var(--sidebar-width,0px)] animate-in fade-in duration-300">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal Card - Centered via flex on parent */}
      <div className="bg-white rounded-[2rem] w-full max-w-lg relative z-10 shadow-2xl border-none overflow-hidden animate-in zoom-in-95 duration-300">
        {/* Rounded Top Header */}
        <div className="bg-primary-red py-4 px-8 flex items-center justify-between">
          <h4 className="text-white font-bold font-sora text-base">{title}</h4>
          <button onClick={onClose} className="text-white/80 hover:text-white transition">
            <X size={18} />
          </button>
        </div>

        <div className="p-8">
          {/* Dropzone - Removed dashed border/outline */}
          <div 
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            className={`rounded-[1.5rem] p-12 text-center transition-all ${
              isDragging ? "bg-primary-red/[0.03] scale-[0.98]" : "bg-gray-50/50"
            }`}
          >
            <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-md mx-auto mb-5 text-primary-red">
              <Upload size={24} />
            </div>
            <h5 className="font-bold text-gray-700 font-sora mb-1 text-base">Click or drag images here</h5>
            <p className="text-gray-400 text-[11px] mb-8 font-medium">Support JPEG, PNG, WEBP (Max 5MB)</p>
            
            <input 
              type="file" 
              multiple 
              className="hidden" 
              id="fileInput" 
              onChange={(e) => e.target.files && onUpload(e.target.files)}
            />
            <label 
              htmlFor="fileInput"
              className="bg-[#9AC1D9] text-white px-10 py-3 rounded-2xl font-bold text-sm cursor-pointer hover:opacity-95 transition active:scale-95 inline-block shadow-sm"
            >
              Select Files
            </label>
          </div>
        </div>

        <div className="px-8 pb-8 flex justify-center">
          <button 
            onClick={onClose}
            className="text-gray-400 font-bold text-[13px] hover:text-primary-red transition font-poppins"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
