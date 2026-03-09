import React from "react";

export default function HousingCard() {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden w-full">
      <div className="relative h-40 bg-gray-300 flex items-center justify-between px-3">
        <button className="text-gray-600 text-xl">{'<'}</button>
        <button className="text-gray-600 text-xl">{'>'}</button>
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
          <span className="w-2 h-2 bg-gray-700 rounded-full"></span>
          <span className="w-2 h-2 bg-gray-400 rounded-full"></span>
          <span className="w-2 h-2 bg-gray-400 rounded-full"></span>
          <span className="w-2 h-2 bg-gray-400 rounded-full"></span>
        </div>
      </div>
      <div className="p-3">
        <div className="h-3 bg-gray-400 rounded w-3/4 mb-2"></div>
        <div className="h-3 bg-gray-300 rounded w-1/2 mb-1"></div>
        <div className="h-3 bg-gray-300 rounded w-1/3"></div>
      </div>
    </div>
  );
}