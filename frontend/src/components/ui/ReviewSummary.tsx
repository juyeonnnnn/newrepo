// src/components/ui/ReviewSummary.tsx
// Server Component

const CATEGORIES = [
    { label: "Cleanliness", score: 4.9 },
    { label: "Accuracy", score: 4.8 },
    { label: "Location", score: 4.7 },
    { label: "Value", score: 4.6 },
];

interface ReviewSummaryProps {
    rating?: number;
    reviewCount?: number;
}

export default function ReviewSummary({ rating, reviewCount }: ReviewSummaryProps) {
    if (!rating) return null;

    return (
        <div className="pb-8 border-b border-stone-200">
            <div className="flex items-center gap-3 mb-6">
                <svg className="w-6 h-6 text-emerald-600 fill-emerald-600" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <h2 className="text-xl font-semibold text-stone-900">
                    {rating} · {reviewCount ?? 0} review{reviewCount !== 1 ? "s" : ""}
                </h2>
            </div>
            <div className="grid grid-cols-2 gap-4">
                {CATEGORIES.map(({ label, score }) => (
                    <div key={label} className="flex items-center gap-3 text-sm">
                        <span className="w-24 text-stone-600">{label}</span>
                        <div className="flex-1 bg-stone-200 rounded-full h-1">
                            <div
                                className="bg-stone-800 h-1 rounded-full"
                                style={{ width: `${(score / 5) * 100}%` }}
                            />
                        </div>
                        <span className="text-stone-700 font-medium w-6 text-right">{score}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}