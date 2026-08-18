export default function StatCard({ icon: Icon, label, value, accentClass = 'text-primary' }) {
  return (
    <div className="rounded-2xl border border-card-border bg-white p-6 shadow-card">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-gray-500">{label}</p>
          <p className={`mt-2 text-3xl font-bold ${accentClass}`}>{value}</p>
        </div>
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-tint">
          <Icon className={`h-5 w-5 ${accentClass}`} aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
