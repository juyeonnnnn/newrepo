"use client";
// src/components/ui/Navbar.tsx

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import SearchDropdown from "@/components/ui/SearchDropdown";
import { SEARCH_SUGGESTIONS } from "@/lib/mockData";

export default function Navbar() {
    const [query, setQuery] = useState("");
    const [focused, setFocused] = useState(false);
    const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

    const filteredSuggestions = useMemo(() => {
        const q = query.toLowerCase().trim();
        if (!q) return SEARCH_SUGGESTIONS;
        return SEARCH_SUGGESTIONS.filter((s) => s.toLowerCase().includes(q));
    }, [query]);

    const showDropdown = focused && filteredSuggestions.length > 0;

    return (
        <nav className="sticky top-0 z-40 bg-[#F4F1EA] border-b border-[#e0d8c8]">

            {/* ── Main bar ── */}
            <div className="flex items-center gap-6 max-w-[1280px] mx-auto sm:px-8 px-4 py-[10px]">

                {/* Logo — always far left */}
                <Link href="/" className="flex-shrink-0 flex items-center">
                    <Image
                        src="/images/logo.png"
                        alt="NestUP"
                        width={110}
                        height={36}
                        priority
                        className="object-contain"
                    />
                </Link>

                {/* Desktop search bar — hidden on mobile */}
                <div className="hidden sm:flex flex-1 max-w-[480px] mx-auto relative">
                    <div
                        className="flex items-center w-full bg-white rounded-full pl-5 pr-2 py-2 transition-all duration-150"
                        style={{
                            border: `1px solid ${focused ? "#a8a29e" : "#e7e5e4"}`,
                            boxShadow: focused
                                ? "0 0 0 3px rgba(92,122,80,0.1)"
                                : "0 1px 2px rgba(0,0,0,0.05)",
                        }}
                    >
                        <input
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            onFocus={() => setFocused(true)}
                            onBlur={() => setFocused(false)}
                            placeholder="Search near Raymundo, Agapita, or Grove..."
                            className="flex-1 text-sm text-stone-500 bg-transparent border-none outline-none font-[Poppins]"
                        />
                        <button
                            aria-label="Search"
                            className="w-[30px] h-[30px] rounded-full flex items-center justify-center flex-shrink-0 cursor-pointer border-none"
                            style={{ background: "linear-gradient(180deg,#6d9060 0%,#3a5a2a 100%)" }}
                            onMouseEnter={(e) => (e.currentTarget.style.background = "linear-gradient(180deg,#82a874 0%,#4a6a3a 100%)")}
                            onMouseLeave={(e) => (e.currentTarget.style.background = "linear-gradient(180deg,#6d9060 0%,#3a5a2a 100%)")}
                            onMouseDown={(e) => (e.currentTarget.style.background = "linear-gradient(180deg,#4a6a3a 0%,#2a4a1a 100%)")}
                            onMouseUp={(e) => (e.currentTarget.style.background = "linear-gradient(180deg,#82a874 0%,#4a6a3a 100%)")}
                        >
                            <svg width="14" height="14" fill="none" stroke="#fff" strokeWidth="2.5" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </button>
                    </div>

                    {showDropdown && (
                        <SearchDropdown
                            suggestions={filteredSuggestions}
                            onSelect={(val) => setQuery(val)}
                            onClose={() => setFocused(false)}
                        />
                    )}
                </div>

                {/* Right actions */}
                <div className="flex items-center gap-2 ml-auto flex-shrink-0">

                    {/* Search icon — mobile only */}
                    <button
                        aria-label="Search"
                        onClick={() => setMobileSearchOpen((v) => !v)}
                        className="sm:hidden flex items-center justify-center w-9 h-9 rounded-full cursor-pointer bg-transparent border-none text-stone-800"
                    >
                        <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </button>

                    {/* Heart / saved — always visible */}
                    <button
                        aria-label="Saved dorms"
                        className="flex items-center justify-center w-9 h-9 rounded-full cursor-pointer bg-transparent border-none text-[#8B3A3A]"
                    >
                        <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                    </button>

                    {/* Account button — always visible, text hidden on mobile */}
                    <Link
                        href="/dashboard"
                        className="flex items-center gap-1.5 rounded-full px-4 py-[7px] text-white text-[0.8125rem] font-semibold no-underline whitespace-nowrap"
                        style={{ background: "linear-gradient(180deg,#a84444 0%,#5c1a1a 100%)" }}
                        onMouseEnter={(e) => (e.currentTarget.style.background = "linear-gradient(180deg,#c05050 0%,#7a2222 100%)")}
                        onMouseLeave={(e) => (e.currentTarget.style.background = "linear-gradient(180deg,#a84444 0%,#5c1a1a 100%)")}
                        onMouseDown={(e) => (e.currentTarget.style.background = "linear-gradient(180deg,#5c1a1a 0%,#3a0e0e 100%)")}
                        onMouseUp={(e) => (e.currentTarget.style.background = "linear-gradient(180deg,#c05050 0%,#7a2222 100%)")}
                    >
                        <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                        <span className="hidden sm:inline">Account</span>
                    </Link>

                </div>
            </div>

            {/* ── Mobile search bar — drops in below the main bar when search icon is tapped ── */}
            {mobileSearchOpen && (
                <div className="sm:hidden px-4 pb-3 relative">
                    <div
                        className="flex items-center bg-white rounded-full pl-4 pr-2 py-2"
                        style={{ border: `1px solid ${focused ? "#a8a29e" : "#e7e5e4"}` }}
                    >
                        <input
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            onFocus={() => setFocused(true)}
                            onBlur={() => setFocused(false)}
                            placeholder="Search accommodations..."
                            autoFocus
                            className="flex-1 text-sm text-stone-500 bg-transparent border-none outline-none"
                        />
                        <button
                            aria-label="Search"
                            className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 border-none cursor-pointer"
                            style={{ background: "linear-gradient(180deg,#6d9060 0%,#3a5a2a 100%)" }}
                        >
                            <svg width="13" height="13" fill="none" stroke="#fff" strokeWidth="2.5" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </button>
                    </div>

                    {showDropdown && (
                        <SearchDropdown
                            suggestions={filteredSuggestions}
                            onSelect={(val) => { setQuery(val); setMobileSearchOpen(false); }}
                            onClose={() => setFocused(false)}
                        />
                    )}
                </div>
            )}

        </nav>
    );
}