export default function StatCard({ title, value, icon: Icon, colorClass, trend }) {
  return (
    <div className="glass-card p-6 flex items-start gap-4 transition-transform hover:-translate-y-1 hover:shadow-xl duration-300 group">
      <div className={`p-3 rounded-xl bg-surface-hover ${colorClass}`}>
        <Icon className="w-7 h-7" />
      </div>
      <div>
        <p className="text-sm font-medium text-slate-400 uppercase tracking-wider mb-1">
          {title}
        </p>
        <div className="flex items-baseline gap-2">
          <h3 className="text-3xl font-bold text-white tracking-tight">
            {value}
          </h3>
          {trend && (
            <span className={`text-sm font-medium ${trend.isPositive ? 'text-green-400' : 'text-red-400'}`}>
              {trend.isPositive ? '+' : ''}{trend.value}%
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
