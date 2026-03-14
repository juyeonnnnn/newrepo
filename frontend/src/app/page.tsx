// frontend/app/test/page.tsx
import { getDormProjectName } from '@/backend/services/dorms/test-service';

export default async function TestConnectionPage() {
  // Calling your backend function
  const data = await getDormProjectName();

  return (
    <main className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg border border-slate-200 p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="h-3 w-3 rounded-full bg-emerald-500 animate-pulse" />
          <h1 className="text-xl font-bold text-slate-800">System Connectivity</h1>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Project Name
            </label>
            <p className="text-lg font-medium text-slate-900">{data.name}</p>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Connection Status
            </label>
            <p className="text-emerald-600 font-medium">{data.status}</p>
          </div>

          <div className="pt-4 border-t border-slate-100">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Server Timestamp
            </label>
            <p className="text-sm font-mono text-slate-500">{data.timestamp}</p>
          </div>
        </div>

        <p className="mt-8 text-center text-xs text-slate-400">
          If you see the project name above, your Monorepo <br /> 
          workspace linkage is working perfectly.
        </p>
      </div>
    </main>
  );
}