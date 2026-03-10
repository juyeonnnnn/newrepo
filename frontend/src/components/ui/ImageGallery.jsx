"use client";
// src/components/ui/ImageGallery.jsx

import { useState } from "react";

const GRADIENT_PALETTES = [
    ["from-emerald-200 to-teal-300", "from-teal-100 to-cyan-200", "from-emerald-100 to-green-200", "from-cyan-200 to-sky-300", "from-teal-200 to-emerald-300"],
    ["from-sky-200 to-blue-300", "from-blue-100 to-indigo-200", "from-sky-100 to-cyan-200", "from-indigo-200 to-violet-300", "from-blue-200 to-sky-300"],
    ["from-violet-200 to-purple-300", "from-purple-100 to-pink-200", "from-violet-100 to-indigo-200", "from-pink-200 to-rose-300", "from-purple-200 to-violet-300"],
    ["from-amber-200 to-orange-300", "from-orange-100 to-amber-200", "from-yellow-100 to-amber-200", "from-amber-200 to-yellow-300", "from-orange-200 to-amber-300"],
];

function PlaceholderSlot({ index, name, type, large = false }) {
    const palette = GRADIENT_PALETTES[name?.charCodeAt(0) % GRADIENT_PALETTES.length] ?? GRADIENT_PALETTES[0];
    const gradient = palette[index % palette.length];

    return (
        <div className={`w-full h-full bg-gradient-to-br ${gradient} flex items-center justify-center`}>
            {large && (
                <div className="text-center select-none">
                    <div className="text-5xl font-black text-white text-opacity-40 tracking-tight">
                        {name?.split(" ").slice(0, 2).map((w) => w[0]).join("").toUpperCase()}
                    </div>
                    {type && (
                        <p className="mt-2 text-white text-opacity-50 text-sm font-medium">{type}</p>
                    )}
                </div>
            )}
        </div>
    );
}

export default function ImageGallery({ images = [], name = "", type = "" }) {
    const [modalOpen, setModalOpen] = useState(false);
    const [activeIndex, setActiveIndex] = useState(0);

    const hasImages = images && images.length > 0;
    const slots = hasImages ? images : Array(5).fill(null);

    const main = slots[0];
    const side = slots.slice(1, 5);

    return (
        <>
            <div className="relative rounded-2xl overflow-hidden">
                <div className="grid grid-cols-4 grid-rows-2 gap-2 h-[420px]">
                    <div
                        className="col-span-2 row-span-2 cursor-pointer overflow-hidden"
                        onClick={() => { setActiveIndex(0); setModalOpen(true); }}
                    >
                        {hasImages ? (
                            <img src={main} alt={name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                        ) : (
                            <PlaceholderSlot index={0} name={name} type={type} large />
                        )}
                    </div>
                    {side.map((src, i) => (
                        <div
                            key={i}
                            className="overflow-hidden cursor-pointer"
                            onClick={() => { setActiveIndex(i + 1); setModalOpen(true); }}
                        >
                            {hasImages && src ? (
                                <img src={src} alt={`${name} ${i + 2}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                            ) : (
                                <PlaceholderSlot index={i + 1} name={name} type={type} />
                            )}
                        </div>
                    ))}
                </div>


                {!hasImages && (
                    <div className="absolute bottom-4 left-4 flex items-center gap-2 bg-white bg-opacity-80 text-stone-500 text-xs font-medium px-3 py-1.5 rounded-full">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        No photos yet
                    </div>
                )}

                {hasImages && (
                    <button
                        onClick={() => { setActiveIndex(0); setModalOpen(true); }}
                        className="absolute bottom-4 right-4 flex items-center gap-2 bg-white text-stone-800 text-sm font-semibold px-4 py-2 rounded-lg border border-stone-300 hover:bg-stone-100 transition-colors shadow-sm"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                        </svg>
                        Show all photos
                    </button>
                )}
            </div>

            {modalOpen && hasImages && (
                <div className="fixed inset-0 z-50 bg-black bg-opacity-95 flex flex-col">
                    <div className="flex justify-between items-center px-6 py-4">
                        <button onClick={() => setModalOpen(false)} className="text-white hover:text-stone-300 transition-colors">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                        <span className="text-white text-sm">{activeIndex + 1} / {images.length}</span>
                        <div className="w-6" />
                    </div>
                    <div className="flex-1 flex items-center justify-center px-4 relative">
                        <button onClick={() => setActiveIndex((i) => (i - 1 + images.length) % images.length)} className="absolute left-4 p-2 text-white hover:text-stone-300 transition-colors">
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                        </button>
                        <img src={images[activeIndex]} alt={name} className="max-h-full max-w-full object-contain rounded-xl" />
                        <button onClick={() => setActiveIndex((i) => (i + 1) % images.length)} className="absolute right-4 p-2 text-white hover:text-stone-300 transition-colors">
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                        </button>
                    </div>
                    <div className="flex gap-2 justify-center px-6 py-4 overflow-x-auto">
                        {images.map((src, i) => (
                            <button key={i} onClick={() => setActiveIndex(i)} className={`w-16 h-12 flex-shrink-0 rounded-lg overflow-hidden border-2 transition-colors ${i === activeIndex ? "border-white" : "border-transparent opacity-60 hover:opacity-100"}`}>
                                <img src={src} alt="" className="w-full h-full object-cover" />
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </>
    );
}