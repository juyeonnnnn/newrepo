// src/app/dashboard/accommodations/page.tsx

import { MOCK_ACCOMMODATIONS } from "@/lib/mockData";
import AccommodationCard from "@/components/ui/AccommodationCard";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";

const FILTERS = ["All", "Dormitory", "Boarding House", "Residence Hall", "Apartelle"];

export default function AccommodationsPage() {
    const accommodations = MOCK_ACCOMMODATIONS;

    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />

            {/* Page header */}
            <div className="bg-white border-b border-stone-200">
                <div className="max-w-[1152px] mx-auto px-6 py-8">
                    <h1 className="text-3xl font-bold text-stone-900 font-[Sora]">
                        Find your accommodation
                    </h1>
                    <p className="text-stone-500 text-sm mt-1 font-light">
                        Browse verified UPLB-area dormitories, boarding houses, and residence halls.
                    </p>

                    {/* Filter pills */}
                    <div className="flex flex-wrap gap-2 mt-5">
                        {FILTERS.map((f, i) => (
                            <span
                                key={f}
                                className="px-4 py-1.5 rounded-full text-sm cursor-pointer transition-colors"
                                style={
                                    i === 0
                                        ? { backgroundColor: "#1c1917", color: "#ffffff", border: "1px solid #1c1917" }
                                        : { backgroundColor: "#ffffff", color: "#57534e", border: "1px solid #d6d3d1" }
                                }
                            >
                                {f}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            {/* Grid */}
            <div className="flex-1 max-w-[1152px] mx-auto px-6 py-10 w-full">
                <p className="text-sm text-stone-400 mb-6 font-light">
                    {accommodations.length} accommodation{accommodations.length !== 1 ? "s" : ""} found
                </p>
                <div className="grid gap-6" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))" }}>
                    {accommodations.map((acc) => (
                        <AccommodationCard key={acc.id} accommodation={acc} />
                    ))}
                </div>
            </div>

            <Footer />
        </div>
    );
}