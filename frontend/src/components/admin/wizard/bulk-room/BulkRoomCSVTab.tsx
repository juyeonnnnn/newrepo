import React, { RefObject } from "react";
import { UploadCloud, FileText, Trash2, ArrowDownToLine } from "lucide-react";

interface BulkRoomCSVTabProps {
  csvFile: File | null;
  setCsvFile: (file: File | null) => void;
  fileInputRef: React.RefObject<HTMLInputElement | null>;
  downloadTemplate: () => void;
}

export default function BulkRoomCSVTab({
  csvFile, setCsvFile,
  fileInputRef, downloadTemplate,
}: BulkRoomCSVTabProps) {
  return (
    <div className="animate-in fade-in slide-in-from-right-2 duration-300 flex flex-col h-full">
      <p className="text-[10px] text-gray-400 mb-4 font-medium tracking-wide">Upload a spreadsheet combining names, capacity & prices.</p>
      
      <div 
        className={`flex-1 min-h-[120px] border-2 border-dashed rounded-2xl flex flex-col items-center justify-center p-6 text-center transition-colors relative cursor-pointer group ${csvFile ? 'border-[#7D9D74] bg-[#7D9D74]/5' : 'border-gray-200 bg-gray-50 hover:bg-gray-100 hover:border-gray-300'}`}
        onClick={() => !csvFile && fileInputRef.current?.click()}
      >
        <input 
          type="file" 
          accept=".csv" 
          className="hidden" 
          ref={fileInputRef}
          onChange={(e) => setCsvFile(e.target.files?.[0] || null)}
        />
        
        {csvFile ? (
          <div className="flex flex-col items-center gap-2 w-full animate-in zoom-in-95 duration-200">
            <div className="w-10 h-10 rounded-full bg-[#7D9D74]/20 flex items-center justify-center text-[#7D9D74]">
              <FileText size={20} />
            </div>
            <div className="px-2">
              <p className="font-bold text-[#7D9D74] text-xs break-all truncate max-w-[200px]">{csvFile.name}</p>
            </div>
            <button 
              onClick={(e) => { e.stopPropagation(); setCsvFile(null); if (fileInputRef.current) fileInputRef.current.value = ""; }}
              className="mt-1 text-[10px] font-bold text-gray-400 hover:text-red-500 bg-white px-3 py-1 rounded-lg border border-gray-200 hover:border-red-200 transition-colors flex items-center gap-1"
            >
              <Trash2 size={10} /> Remove
            </button>
          </div>
        ) : (
          <>
            <UploadCloud size={32} className="text-gray-300 group-hover:text-[#D67072] mb-3 transition-colors" />
            <p className="font-bold text-gray-600 text-sm">Click to browse file</p>
            <p className="text-[10px] font-medium text-gray-400 mt-1">.CSV files only</p>
          </>
        )}
      </div>

      <div className="mt-4 flex justify-center">
        <button onClick={downloadTemplate} className="text-[#8A4242] text-xs font-bold hover:underline flex items-center gap-1.5 transition-all">
          <ArrowDownToLine size={12} /> Download .csv template
        </button>
      </div>
    </div>
  );
}
