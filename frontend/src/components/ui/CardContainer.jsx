export default function CardContainer({ title, icon: Icon, children, className = "", action }) {
  return (
    <div className={`glass-card overflow-hidden ${className}`}>
      {(title || action) && (
        <div className="border-b border-border/50 bg-surface/40 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {Icon && <Icon className="w-5 h-5 text-indigo-400" />}
            <h2 className="text-lg font-semibold text-slate-200">{title}</h2>
          </div>
          {action && <div>{action}</div>}
        </div>
      )}
      <div className="p-6">{children}</div>
    </div>
  );
}
