import React from "react";

interface BulkRoomListTabProps {
  roomNamesRaw: string;
  setRoomNamesRaw: (val: string) => void;
  usePrefix: boolean;
  setUsePrefix: (val: boolean) => void;
  prefix: string;
  setPrefix: (val: string) => void;
  defaultPrice: number | "";
  setDefaultPrice: (val: number | "") => void;
  defaultCapacity: number | "";
  setDefaultCapacity: (val: number | "") => void;
}

export default function BulkRoomListTab({
  roomNamesRaw, setRoomNamesRaw,
  usePrefix, setUsePrefix,
  prefix, setPrefix,
  defaultPrice, setDefaultPrice,
  defaultCapacity, setDefaultCapacity
}: BulkRoomListTabProps) {
  return (
    <div className="flex flex-col h-full animate-in fade-in slide-in-from-right-2 duration-300">
      <p className="text-[10px] text-gray-400 mb-3 font-medium tracking-wide">Separate names using commas or new lines.</p>
      <textarea 
        className="w-full border-2 border-gray-100 rounded-2xl p-4 text-sm focus:border-[#D67072] focus:ring-0 transition-colors bg-gray-50/50 resize-none font-medium custom-scrollbar min-h-[200px] mb-4"
        placeholder="e.g. Narra, Mahogany, Acacia"
        value={roomNamesRaw}
        onChange={e => setRoomNamesRaw(e.target.value)}
      />
      
      <div className="p-3 bg-gray-50/80 rounded-2xl border border-gray-100 transition-all">
        <label className="flex items-center gap-3 cursor-pointer mb-2">
            <input 
              type="checkbox" 
              className="w-4 h-4 rounded text-[#8A4242] border-gray-300 focus:ring-[#8A4242] bg-white"
              checked={usePrefix}
              onChange={e => setUsePrefix(e.target.checked)}
            />
            <span className="text-xs font-bold text-gray-600 uppercase tracking-widest">Add Prefix</span>
        </label>
        {usePrefix && (
          <input 
            type="text"
            placeholder="e.g. Unit - "
            className="w-full border-2 border-gray-200 rounded-lg p-2 px-3 text-sm focus:border-[#D67072] focus:ring-0 transition-colors bg-white font-medium"
            value={prefix}
            onChange={e => setPrefix(e.target.value)}
          />
        )}
      </div>

      {/* Room Properties Settings */}
      <div className="mt-4 p-3 bg-gray-50/80 rounded-2xl border border-gray-100 transition-all">
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 text-center">Room Properties</p>
        <div className="grid grid-cols-2 gap-3">
          <div className="relative group">
            <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1.5 ml-1 font-sora">Price (₱)</label>
            <div className="relative">
              <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400 font-bold text-[10px] group-focus-within:text-[#8A4242]">₱</span>
              <input 
                type="number"
                value={defaultPrice}
                onChange={e => setDefaultPrice(e.target.value ? Number(e.target.value) : "")}
                className="w-full border-2 border-gray-200 rounded-lg p-1.5 pl-6 text-sm focus:border-[#D67072] focus:ring-0 transition-colors bg-white font-bold"
                placeholder="0.00"
              />
            </div>
          </div>
          <div>
            <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1.5 ml-1 font-sora">Capacity</label>
            <input 
              type="number"
              value={defaultCapacity}
              onChange={e => setDefaultCapacity(e.target.value ? Number(e.target.value) : "")}
              className="w-full border-2 border-gray-200 rounded-lg p-1.5 text-sm focus:border-[#D67072] focus:ring-0 transition-colors bg-white font-bold"
              placeholder="Beds"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
