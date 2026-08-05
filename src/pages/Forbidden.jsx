import { useNavigate } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';
import Button from '../components/common/Button';

export default function Forbidden() {
  const navigate = useNavigate();
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-surface-muted text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-50 text-red-400">
        <ShieldAlert size={32} />
      </div>
      <div>
        <h1 className="text-2xl font-bold text-slate-800">403 - Akses Ditolak</h1>
        <p className="mt-1 text-sm text-slate-500">Anda tidak memiliki hak akses untuk halaman ini.</p>
      </div>
      <Button onClick={() => navigate('/dashboard')}>Kembali ke Dashboard</Button>
    </div>
  );
}
