import { useNavigate } from 'react-router-dom';
import { FileQuestion } from 'lucide-react';
import Button from '../components/common/Button';

export default function NotFound() {
  const navigate = useNavigate();
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-surface-muted text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-surface text-slate-300">
        <FileQuestion size={32} />
      </div>
      <div>
        <h1 className="text-2xl font-bold text-slate-800">404</h1>
        <p className="mt-1 text-sm text-slate-500">Halaman yang Anda cari tidak ditemukan.</p>
      </div>
      <Button onClick={() => navigate('/dashboard')}>Kembali ke Dashboard</Button>
    </div>
  );
}
