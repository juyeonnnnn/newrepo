import React from "react";

interface BulkRoomSequenceTabProps {
  seqPrefix: string;
  setSeqPrefix: (val: string) => void;
  seqStart: number | "";
  setSeqStart: (val: number | "") => void;
  seqCount: number | "";
  setSeqCount: (val: number | "") => void;
  defaultPrice: number | "";
  setDefaultPrice: (val: number | "") => void;
  defaultCapacity: number | "";
  setDefaultCapacity: (val: number | "") => void;
}

export default function BulkRoomSequenceTab({
  seqPrefix, setSeqPrefix,
  seqStart, setSeqStart,
  seqCount, setSeqCount,
  defaultPrice, setDefaultPrice,
  defaultCapacity, setDefaultCapacity
}: BulkRoomSequenceTabProps) {
  return (
    <div className="animate-in fade-in slide-in-from-right-2 duration-300">
      <p className="text-[10px] text-gray-400 mb-4 font-medium tracking-wide">Automatically generate consecutive room numbers.</p>
      <div className="space-y-4">
        <div>
          <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Prefix (Optional)</label>
          <input 
            type="text"
            className="w-full border-2 border-gray-100 rounded-xl p-3 text-sm focus:border-[#D67072] focus:ring-0 transition-colors bg-white font-medium"
            value={seqPrefix}
            onChange={e => setSeqPrefix(e.target.value)}
            placeholder="e.g. Unit - "
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Start At</label>
            <input 
              type="number"
              className="w-full border-2 border-gray-100 rounded-xl p-3 text-sm focus:border-[#D67072] focus:ring-0 transition-colors bg-white font-bold"
              value={seqStart}
              onChange={e => setSeqStart(e.target.value ? Number(e.target.value) : "")}
            />
          </div>
          <div>
            <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Quantity</label>
            <input 
              type="number"
              className="w-full border-2 border-gray-100 rounded-xl p-3 text-sm focus:border-[#D67072] focus:ring-0 transition-colors bg-white font-bold"
              value={seqCount}
              onChange={e => setSeqCount(e.target.value ? Number(e.target.value) : "")}
              max={500}
            />
          </div>
        </div>
      </div>

      {/* Room Properties Settings */}
      <div className="mt-6 p-4 bg-gray-50/80 rounded-2xl border border-gray-100">
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3 text-center">Room Properties</p>
        <div className="grid grid-cols-2 gap-4">
          <div className="relative group">
            <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1.5 ml-1 font-sora">Price (₱)</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 font-bold text-xs group-focus-within:text-[#8A4242]">₱</span>
              <input 
                type="number"
                value={defaultPrice}
                onChange={e => setDefaultPrice(e.target.value ? Number(e.target.value) : "")}
                className="w-full border-2 border-gray-100 rounded-xl p-2.5 pl-7 text-sm focus:border-[#D67072] focus:ring-0 transition-all bg-white font-bold"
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
              className="w-full border-2 border-gray-100 rounded-xl p-2.5 text-sm focus:border-[#D67072] focus:ring-0 transition-all bg-white font-bold"
              placeholder="Beds"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
