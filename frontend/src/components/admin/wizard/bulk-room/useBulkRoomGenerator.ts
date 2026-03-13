import { useState, useRef } from "react";
import { Room } from "./types";

interface UseBulkRoomGeneratorProps {
  onGenerate: (newRooms: Room[]) => void;
  existingRoomNames: string[];
}

export function useBulkRoomGenerator({ onGenerate, existingRoomNames }: UseBulkRoomGeneratorProps) {
  const [activeTab, setActiveTab] = useState<"list" | "sequence" | "csv">("sequence");

  // Shared defaults
  const [defaultPrice, setDefaultPrice] = useState<number | "">("");
  const [defaultCapacity, setDefaultCapacity] = useState<number | "">("");
  
  // List State
  const [roomNamesRaw, setRoomNamesRaw] = useState("");
  const [usePrefix, setUsePrefix] = useState(false);
  const [prefix, setPrefix] = useState("");

  // Sequence State
  const [seqPrefix, setSeqPrefix] = useState("Room ");
  const [seqStart, setSeqStart] = useState<number | "">(101);
  const [seqCount, setSeqCount] = useState<number | "">(10);

  // CSV State
  const [csvFile, setCsvFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // UI State
  const [error, setError] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  const triggerError = (msg: string) => {
    setError(msg);
    setTimeout(() => setError(""), 4000);
  };

  const processGeneration = (newRooms: Room[]) => {
    setIsGenerating(true);
    const execute = () => {
      onGenerate(newRooms);
      setIsGenerating(false);
      // Optional cleanups
      if (activeTab === "list") setRoomNamesRaw("");
      if (activeTab === "csv" && fileInputRef.current) {
        setCsvFile(null);
        fileInputRef.current.value = "";
      }
    };

    if (newRooms.length > 50) {
      setTimeout(execute, 800);
    } else {
      execute();
    }
  };

  const handleGenerateList = () => {
    if (!roomNamesRaw.trim()) return triggerError("Please put room names/numbers to generate.");
    if (typeof defaultPrice !== 'number' || defaultPrice <= 0) return triggerError("Price must be greater than 0.");
    
    const names = roomNamesRaw.split(/[\n,]+/).map(n => n.trim()).filter(n => n.length > 0);
    const p = defaultPrice;
    const c = typeof defaultCapacity === 'number' ? defaultCapacity : 1;

    const newRooms: Room[] = [];
    const duplicates: string[] = [];

    names.forEach(n => {
      const roomName = usePrefix && prefix.trim() ? `${prefix}${n}` : n;
      if (existingRoomNames.includes(roomName) || newRooms.some(r => r.name === roomName)) {
        duplicates.push(roomName);
      } else {
        newRooms.push({
          id: Math.random().toString(36).substring(7),
          name: roomName,
          price: p,
          capacity: c,
          status: 'Available'
        });
      }
    });

    if (duplicates.length > 0) {
      return triggerError(`Duplicate room names skipped: ${duplicates.join(", ")}`);
    }

    if (newRooms.length === 0) return triggerError("No unique rooms to generate.");
    processGeneration(newRooms);
  };

  const handleGenerateSequence = () => {
    if (typeof seqStart !== 'number' || typeof seqCount !== 'number') return triggerError("Please provide start and count numbers.");
    if (seqCount <= 0 || seqCount > 500) return triggerError("Count must be between 1 and 500.");
    if (typeof defaultPrice !== 'number' || defaultPrice <= 0) return triggerError("Price must be greater than 0.");
    
    const p = defaultPrice;
    const c = typeof defaultCapacity === 'number' ? defaultCapacity : 1;
    const numbers = Array.from({length: seqCount}, (_, i) => String(seqStart + i));
    
    const newRooms: Room[] = [];
    const duplicates: string[] = [];

    numbers.forEach(n => {
      const roomName = seqPrefix.trim() ? `${seqPrefix}${n}` : n;
      if (existingRoomNames.includes(roomName)) {
        duplicates.push(roomName);
      } else {
        newRooms.push({
          id: Math.random().toString(36).substring(7),
          name: roomName,
          price: p,
          capacity: c,
          status: 'Available'
        });
      }
    });

    if (duplicates.length > 0) {
      return triggerError(`Some rooms in this sequence already exist: ${duplicates.slice(0, 3).join(", ")}${duplicates.length > 3 ? '...' : ''}`);
    }

    processGeneration(newRooms);
  };

  const handleGenerateCSV = () => {
    if (!csvFile) return triggerError("Please upload a CSV file first.");
    
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      if (!text) return triggerError("Empty file.");
      
      const lines = text.split(/[\n\r]+/).map(l => l.trim()).filter(l => l.length > 0);
      if (lines.length === 0) return triggerError("No data found in file.");
      
      const hasHeader = lines[0].toLowerCase().includes('name') || lines[0].toLowerCase().includes('room');
      const dataLines = hasHeader ? lines.slice(1) : lines;
      
      const p = typeof defaultPrice === 'number' ? defaultPrice : 0;
      const c = typeof defaultCapacity === 'number' ? defaultCapacity : 1;

      const newRooms: Room[] = [];
      const duplicates: string[] = [];

      dataLines.forEach(line => {
        const parts = line.split(',').map(p => p.trim());
        const roomName = parts[0] || 'Unnamed';
        
        if (existingRoomNames.includes(roomName) || newRooms.some(r => r.name === roomName)) {
           duplicates.push(roomName);
        } else {
           newRooms.push({
              id: Math.random().toString(36).substring(7),
              name: roomName,
              price: parts[1] && !isNaN(Number(parts[1])) ? Number(parts[1]) : p,
              capacity: parts[2] && !isNaN(Number(parts[2])) ? Number(parts[2]) : c,
              status: 'Available'
           });
        }
      });

      if (duplicates.length > 0) {
         triggerError(`${duplicates.length} duplicate names was found and skipped.`);
      }

      if (newRooms.length === 0) return triggerError("No unique rooms found in CSV.");
      processGeneration(newRooms);
    };
    reader.onerror = () => triggerError("Failed to read CSV file.");
    reader.readAsText(csvFile);
  };

  const handleGenerate = () => {
    if (activeTab === "list") handleGenerateList();
    else if (activeTab === "sequence") handleGenerateSequence();
    else if (activeTab === "csv") handleGenerateCSV();
  };

  const downloadTemplate = () => {
    const csvContent = "data:text/csv;charset=utf-8,Room Name,Price,Capacity\nRoom 101,5000,2\nRoom 102,5000,2\nRoom 103,6000,3";
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "nestup_rooms_template.csv");
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  return {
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
  };
}
