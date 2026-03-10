// src/components/ui/HostCard.jsx
// Server Component — no interactivity

export default function HostCard({ manager }) {
    const joinYear = manager?.created_at
        ? new Date(manager.created_at).getFullYear()
        : null;

    return (
        <div className="pb-8 border-b border-stone-200 flex items-start gap-4">
            <div className="w-14 h-14 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0 overflow-hidden">
                {manager.avatar_url ? (
                    <img src={manager.avatar_url} alt={manager.full_name} className="w-full h-full object-cover" />
                ) : (
                    <span className="text-xl font-bold text-emerald-700">
                        {manager.full_name?.charAt(0) ?? "M"}
                    </span>
                )}
            </div>
            <div>
                <p className="font-semibold text-stone-900">Managed by {manager.full_name}</p>
                <p className="text-sm text-stone-500">
                    Dorm Manager{joinYear ? ` · Joined ${joinYear}` : ""}
                </p>
            </div>
        </div>
    );
}