import React, { memo, useState, useEffect } from "react";
import { Trash2, AlertCircle } from "lucide-react";
import { Room } from "./types";

interface RoomRowProps {
  room: Room; 
  onEdit: (id: string, field: keyof Room, value: any) => void;
  onRemove: (id: string) => void;
  isEdit?: boolean;
}

const RoomRow = memo(({ 
  room, 
  onEdit, 
  onRemove,
  isEdit = false
}: RoomRowProps) => {
  const [localName, setLocalName] = useState(room.name);
  const [localPrice, setLocalPrice] = useState(room.price);
  const [localCapacity, setLocalCapacity] = useState(room.capacity);

  const [prevRoom, setPrevRoom] = useState(room);

  if (room.name !== prevRoom.name || room.price !== prevRoom.price || room.capacity !== prevRoom.capacity) {
    setPrevRoom(room);
    setLocalName(room.name);
    setLocalPrice(room.price);
    setLocalCapacity(room.capacity);
  }

  const handleBlur = (field: keyof Room, value: any) => {
    if (room[field] !== value) {
      onEdit(room.id, field, value);
    }
  };

  return (
    <tr className="border-b border-gray-50 hover:bg-gray-50/70 transition-colors group">
      <td className="py-2 px-4">
        <input 
          type="text" 
          className="w-full bg-transparent border-b-2 border-transparent focus:border-[#D67072] focus:outline-none py-2 font-bold text-gray-700 transition-colors text-sm"
          value={localName}
          onChange={e => setLocalName(e.target.value)}
          onBlur={() => handleBlur('name', localName)}
          placeholder="Room Name"
        />
      </td>
      <td className="py-2 px-2 whitespace-nowrap">
        <div className={`flex items-center gap-1 group/price ${room.status === 'Occupied' ? 'opacity-50 cursor-not-allowed' : ''}`}>
          <span className="text-gray-400 font-bold group-hover/price:text-[#8A4242] transition-colors">₱</span>
          <input 
            type="number" 
            disabled={room.status === 'Occupied'}
            className={`w-20 bg-transparent border-b border-transparent focus:border-[#D67072] focus:outline-none py-2 text-gray-600 font-bold transition-colors text-sm ${room.status === 'Occupied' ? 'cursor-not-allowed' : ''}`}
            value={localPrice}
            onChange={e => setLocalPrice(e.target.value ? Number(e.target.value) : 0)}
            onBlur={() => handleBlur('price', localPrice)}
          />
        </div>
      </td>
      <td className="py-2 px-2 whitespace-nowrap text-center">
        <div className={`flex flex-col items-center relative ${room.status === 'Occupied' ? 'opacity-50 cursor-not-allowed' : ''}`}>
          <input 
            type="number" 
            disabled={room.status === 'Occupied'}
            className={`w-14 bg-transparent border-b border-transparent focus:border-[#D67072] focus:outline-none py-1 text-gray-600 font-bold text-center transition-colors text-sm ${room.status === 'Occupied' ? 'cursor-not-allowed' : ''}`}
            value={localCapacity}
            onChange={e => setLocalCapacity(e.target.value ? Number(e.target.value) : 0)}
            onBlur={() => handleBlur('capacity', localCapacity)}
          />
          {room.status === 'Occupied' && (
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-[8px] font-bold px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-30">
              Cannot edit while occupied
            </div>
          )}
          {isEdit && localCapacity !== (room as any).originalCapacity && (
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-amber-50 text-amber-600 p-1 px-2 rounded shadow-sm border border-amber-100 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20 whitespace-nowrap">
              <AlertCircle size={10} />
              <span className="text-[8px] font-bold uppercase tracking-tighter">Warning: Existing bookings!</span>
            </div>
          )}
          <span className="text-[9px] text-gray-400 font-bold tracking-widest uppercase mt-0.5">
             {localCapacity === 1 ? 'Bed' : 'Beds'}
          </span>
        </div>
      </td>
      <td className="py-2 px-2 whitespace-nowrap">
        <select 
          className="bg-gray-50 border border-gray-100 text-xs font-bold px-2 py-2 rounded-lg text-gray-500 cursor-pointer focus:outline-none focus:border-[#D67072] transition-colors appearance-none"
          value={room.status}
          onChange={e => onEdit(room.id, 'status', e.target.value)}
        >
          <option value="Available">Available</option>
          <option value="Occupied">Occupied</option>
          <option value="Maintenance">Maintenance</option>
        </select>
      </td>
      <td className="py-2 px-4 text-right whitespace-nowrap">
        <button 
          onClick={() => onRemove(room.id)}
          className="text-gray-300 hover:text-red-500 hover:bg-red-50 p-2.5 rounded-xl transition-all inline-flex items-center justify-center"
          title="Delete room"
        >
          <Trash2 size={16} />
        </button>
      </td>
    </tr>
  );
});

RoomRow.displayName = 'RoomRow';

export default RoomRow;
