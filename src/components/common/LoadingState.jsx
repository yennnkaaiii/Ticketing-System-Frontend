import Spinner from './Spinner';

export default function LoadingState({ label = 'Memuat data...' }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16 text-slate-400">
      <Spinner size={28} />
      <p className="text-sm">{label}</p>
    </div>
  );
}
