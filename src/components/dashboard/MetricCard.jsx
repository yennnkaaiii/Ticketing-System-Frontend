import clsx from 'clsx';

export default function MetricCard({ label, value, colorClass }) {
  return (
    <div className="card p-4">
      <p className="text-xs font-medium uppercase tracking-wide text-slate-400">{label}</p>
      <p className={clsx('mt-2 text-2xl font-bold', colorClass || 'text-slate-800')}>{value}</p>
    </div>
  );
}
