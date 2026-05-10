import { CheckCircle2, Clock, User, Hash } from "lucide-react";

export default function AttendanceTable({ records = [], isLoading = false }) {
  if (isLoading) {
    return (
      <div className="p-8 text-center text-slate-400 animate-pulse flex flex-col items-center gap-3">
        <div className="w-8 h-8 border-2 border-indigo-500/50 border-t-indigo-500 rounded-full animate-spin" />
        Loading records...
      </div>
    );
  }

  if (records.length === 0) {
    return (
      <div className="p-8 text-center text-slate-400 flex flex-col items-center gap-3">
        <div className="bg-surface-hover p-4 rounded-full text-slate-500">
          <Clock className="w-8 h-8" />
        </div>
        <p className="font-medium">No attendance records yet.</p>
        <p className="text-sm">Start scanning to record attendance today.</p>
      </div>
    );
  }

  return (
    <div className="w-full overflow-x-auto text-left rounded-xl border border-border">
      <table className="w-full whitespace-nowrap">
        <thead className="bg-surface-hover/50 text-slate-400 text-xs uppercase tracking-wider font-semibold border-b border-border">
          <tr>
            <th className="px-6 py-4"><span className="flex items-center gap-2"><Hash className="w-4 h-4"/> ID</span></th>
            <th className="px-6 py-4"><span className="flex items-center gap-2"><User className="w-4 h-4"/> Name</span></th>
            <th className="px-6 py-4"><span className="flex items-center gap-2"><Clock className="w-4 h-4"/> Time</span></th>
            <th className="px-6 py-4 text-right">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {records.map((rec, idx) => (
            <tr 
              key={`${rec.name}-${rec.date}-${idx}`}
              className="hover:bg-surface-hover/30 transition-colors group"
            >
              <td className="px-6 py-4">
                <span className="font-mono text-sm text-indigo-400 bg-indigo-500/10 px-2 py-1 rounded">
                  {rec.student_id || "N/A"}
                </span>
              </td>
              <td className="px-6 py-4 font-medium text-slate-200">
                {rec.name}
              </td>
              <td className="px-6 py-4 text-sm text-slate-400">
                {rec.time}
              </td>
              <td className="px-6 py-4 text-right">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-green-500/10 text-green-400 border border-green-500/20">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Present
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
