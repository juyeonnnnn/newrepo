'use client';

import React from "react";
import { Plus, AlertCircle, Loader2, UploadCloud } from "lucide-react";
import BulkRoomSequenceTab from "./BulkRoomSequenceTab";
import BulkRoomListTab from "./BulkRoomListTab";
import BulkRoomCSVTab from "./BulkRoomCSVTab";
import { useBulkRoomGenerator } from "./useBulkRoomGenerator";
import { Room } from "./types";

interface BulkRoomInputAreaProps {
  onGenerate: (newRooms: Room[]) => void;
  existingRoomNames: string[];
}

export default function BulkRoomInputArea({ onGenerate, existingRoomNames }: BulkRoomInputAreaProps) {
  const {
    activeTab, setActiveTab,
    defaultPrice, setDefaultPrice,
    defaultCapacity, setDefaultCapacity,
    roomNamesRaw, setRoomNamesRaw,
    usePrefix, setUsePrefix,
    prefix, setPrefix,
    seqPrefix, setSeqPrefix,
    seqStart, setSeqStart,
    seqCount, setSeqCount,
    csvFile, setCsvFile,
    fileInputRef,
    error,
    isGenerating,
    handleGenerate,
    downloadTemplate
  } = useBulkRoomGenerator({ onGenerate, existingRoomNames });

  return (
    <div className="w-full lg:w-1/3 flex flex-col shrink-0">
       <div className="bg-white p-6 lg:p-8 rounded-[2rem] shadow-sm border border-gray-100 flex flex-col relative h-auto min-h-[400px] max-h-[550px]">
          <h4 className="font-bold text-[#8A4242] text-xl font-sora mb-4 shrink-0">Bulk Add Rooms</h4>
          
          {/* Validation Toast - Fixed at bottom of card above button */}
          {error && (
            <div className="absolute bottom-[90px] left-6 right-6 z-50 animate-in slide-in-from-bottom-4 duration-300">
              <div className="bg-red-50 border border-red-100 p-3.5 rounded-2xl flex items-center gap-3 shadow-lg shadow-red-200/20 backdrop-blur-md bg-white/95">
                <AlertCircle size={12} className="text-red-500 shrink-0" />
                <p className="text-xs text-red-600 font-bold font-sora leading-tight">{error}</p>
              </div>
            </div>
          )}
          
          {/* Tabs */}
          <div className="flex gap-2 mb-6 bg-gray-50 p-1 rounded-xl shadow-inner text-center shrink-0">
            {['sequence', 'list', 'csv'].map((tab) => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab as any)} 
                className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all capitalize ${activeTab === tab ? 'bg-white shadow-sm text-[#8A4242]' : 'text-gray-400 hover:text-gray-600'}`}
              >
                {tab === 'list' ? 'Paste List' : tab}
              </button>
            ))}
          </div>

          <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto custom-scrollbar pr-1 mb-4">
              {activeTab === 'sequence' && (
                <BulkRoomSequenceTab 
                  seqPrefix={seqPrefix} setSeqPrefix={setSeqPrefix}
                  seqStart={seqStart} setSeqStart={setSeqStart}
                  seqCount={seqCount} setSeqCount={setSeqCount}
                  defaultPrice={defaultPrice} setDefaultPrice={setDefaultPrice}
                  defaultCapacity={defaultCapacity} setDefaultCapacity={setDefaultCapacity}
                />
              )}
              {activeTab === 'list' && (
                <BulkRoomListTab 
                  roomNamesRaw={roomNamesRaw} setRoomNamesRaw={setRoomNamesRaw}
                  usePrefix={usePrefix} setUsePrefix={setUsePrefix}
                  prefix={prefix} setPrefix={setPrefix}
                  defaultPrice={defaultPrice} setDefaultPrice={setDefaultPrice}
                  defaultCapacity={defaultCapacity} setDefaultCapacity={setDefaultCapacity}
                />
              )}
              {activeTab === 'csv' && (
                <BulkRoomCSVTab 
                  csvFile={csvFile} setCsvFile={setCsvFile}
                  fileInputRef={fileInputRef} downloadTemplate={downloadTemplate}
                />
              )}
            </div>
          </div>

          <div className="mt-6 shrink-0">
            <button 
              onClick={handleGenerate}
              disabled={isGenerating || (activeTab === 'csv' && !csvFile)}
              className="w-full py-4 shrink-0 bg-[#7D9D74] text-white rounded-xl font-bold font-sora shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:hover:translate-y-0 disabled:shadow-none disabled:cursor-not-allowed flex items-center justify-center gap-2 active:scale-[0.98]"
            >
               {isGenerating ? (
                 <>
                   <Loader2 size={18} className="animate-spin" />
                   Processing...
                 </>
               ) : activeTab === 'csv' ? (
                 <>
                   <UploadCloud size={18} />
                   Import Rooms
                 </>
               ) : (
                 <>
                   <Plus size={18} />
                   Generate Rooms
                 </>
               )}
            </button>
          </div>
       </div>
    </div>
  );
}
