// src/app/dashboard/accommodations/page.js
// Uses mock data — swap MOCK_ACCOMMODATIONS for getAccommodations() when Supabase is ready

import { MOCK_ACCOMMODATIONS } from "@/lib/mockData";
import AccommodationCard from "@/components/ui/AccommodationCard";

const FILTERS = ["All", "Dormitory", "Boarding House", "Residence Hall", "Apartelle"];

export default function AccommodationsPage() {
    const accommodations = MOCK_ACCOMMODATIONS;

    return (
        <div className="min-h-screen bg-stone-50">
            {/* Header */}
            <div className="bg-white border-b border-stone-200 px-6 py-8">
                <div className="max-w-6xl mx-auto">
                    <h1 className="text-3xl font-bold text-stone-900">Find your accommodation</h1>
                    <p className="text-stone-500 mt-1 text-sm">
                        Browse verified UPLB-area dormitories, boarding houses, and residence halls.
                    </p>

                    {/* Filter pills */}
                    <div className="flex flex-wrap gap-2 mt-5">
                        {FILTERS.map((f, i) => (
                            <span
                                key={f}
                                className={`px-4 py-1.5 rounded-full text-sm border cursor-pointer transition-colors ${i === 0
                                    ? "bg-stone-900 text-white border-stone-900"
                                    : "bg-white text-stone-600 border-stone-300 hover:border-stone-600"
                                    }`}
                            >
                                {f}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            {/* Grid */}
            <div className="max-w-6xl mx-auto px-6 py-10">
                <p className="text-sm text-stone-400 mb-6">
                    {accommodations.length} accommodation{accommodations.length !== 1 ? "s" : ""} found
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {accommodations.map((acc) => (
                        <AccommodationCard key={acc.id} accommodation={acc} />
                    ))}
                </div>
            </div>
        </div>
    );
}