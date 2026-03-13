// src/app/dashboard/accommodations/[id]/page.tsx

import { getMockAccommodationById } from "@/lib/mockData";
import AccommodationDetail from "@/components/ui/AccommodationDetail";
import Link from "next/link";

interface AccommodationDetailPageProps {
    params: Promise<{ id: string }>;
}

export default async function AccommodationDetailPage({ params }: AccommodationDetailPageProps) {
    const { id } = await params;
    const accommodation = getMockAccommodationById(id);

    if (!accommodation) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-stone-50">
                <div className="text-center">
                    <p className="text-2xl font-semibold text-stone-700">Accommodation not found.</p>
                    <Link href="/dashboard/accommodations" className="mt-4 inline-block text-emerald-600 underline text-sm">
                        Back to listings
                    </Link>
                </div>
            </div>
        );
    }

    return <AccommodationDetail accommodation={accommodation} />;
}