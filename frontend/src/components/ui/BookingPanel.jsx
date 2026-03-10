"use client";
// src/components/ui/BookingPanel.jsx

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function BookingPanel({ monthlyRate, accommodationId, rating, reviewCount }) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    const handleApply = () => {
        setLoading(true);
        router.push(`/dashboard/applications/new?accommodation_id=${accommodationId}`);
    };

    return (
        <div className="bg-white border border-stone-200 rounded-2xl shadow-lg p-6 space-y-5">
            {/* Price */}
            <div className="flex items-baseline gap-1">
                <span className="text-2xl font-bold text-stone-900">
                    ₱{monthlyRate ? Number(monthlyRate).toLocaleString() : "—"}
                </span>
                <span className="text-stone-500 text-sm">/ month</span>
            </div>

            {/* Rating */}
            {rating && (
                <div className="flex items-center gap-1 text-sm text-stone-600">
                    <svg className="w-4 h-4 text-emerald-600 fill-emerald-600" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span className="font-semibold text-stone-800">{rating}</span>
                    {reviewCount && <span className="text-stone-500">· {reviewCount} reviews</span>}
                </div>
            )}

            {/* Divider */}
            <hr className="border-stone-200" />

            {/* Info rows */}
            <div className="space-y-3 text-sm text-stone-600">
                <div className="flex justify-between">
                    <span>Application fee</span>
                    <span className="font-medium text-stone-800">Free</span>
                </div>
                <div className="flex justify-between">
                    <span>Processing time</span>
                    <span className="font-medium text-stone-800">3–5 business days</span>
                </div>
                <div className="flex justify-between">
                    <span>Move-in</span>
                    <span className="font-medium text-stone-800">Upon approval</span>
                </div>
            </div>

            <hr className="border-stone-200" />

            {/* CTA */}
            <button
                onClick={handleApply}
                disabled={loading}
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-semibold rounded-xl transition-colors disabled:opacity-60 disabled:cursor-not-allowed text-sm"
            >
                {loading ? "Redirecting..." : "Apply for this accommodation"}
            </button>

            <p className="text-xs text-center text-stone-400">
                You won't be charged yet. Your application will be reviewed by the dorm manager.
            </p>

            {/* Total estimate */}
            {monthlyRate && (
                <div className="bg-stone-50 rounded-xl p-4 space-y-2 text-sm">
                    <div className="flex justify-between text-stone-600">
                        <span>Monthly rent</span>
                        <span>₱{Number(monthlyRate).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-stone-600">
                        <span>Security deposit (1 mo.)</span>
                        <span>₱{Number(monthlyRate).toLocaleString()}</span>
                    </div>
                    <hr className="border-stone-200" />
                    <div className="flex justify-between font-semibold text-stone-800">
                        <span>Move-in total</span>
                        <span>₱{(Number(monthlyRate) * 2).toLocaleString()}</span>
                    </div>
                </div>
            )}
        </div>
    );
}