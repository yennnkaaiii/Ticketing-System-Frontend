import { Info } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { ROLE_LABELS } from '../utils/constants';
import { formatDate } from '../utils/formatDate';

// NOTE: the backend (source code confirmed) has no endpoint for updating a
// user's own profile - only GET /auth/me. So this page is read-only, with
// an honest note about why, instead of a form that would silently fail.
export default function Profile() {
  const { user, role } = useAuth();

  return (
    <div className="mx-auto max-w-xl space-y-4">
      <div>
        <h1 className="text-xl font-bold text-slate-800">Profile</h1>
        <p className="mt-1 text-sm text-slate-500">Informasi akun Anda.</p>
      </div>

      <div className="card p-6">
        <div className="mb-6 flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-100 text-xl font-bold text-brand-700">
            {user?.name?.charAt(0)?.toUpperCase() || 'U'}
          </div>
          <div>
            <p className="text-base font-semibold text-slate-800">{user?.name}</p>
            <span className="badge mt-1 bg-brand-50 text-brand-600">{ROLE_LABELS[role] || role}</span>
          </div>
        </div>

        <dl className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-xs text-slate-400">Nama Lengkap</dt>
            <dd className="mt-0.5 font-medium text-slate-700">{user?.name || '-'}</dd>
          </div>
          <div>
            <dt className="text-xs text-slate-400">Email</dt>
            <dd className="mt-0.5 font-medium text-slate-700">{user?.email || '-'}</dd>
          </div>
          <div>
            <dt className="text-xs text-slate-400">Role</dt>
            <dd className="mt-0.5 font-medium text-slate-700">{ROLE_LABELS[role] || role}</dd>
          </div>
          <div>
            <dt className="text-xs text-slate-400">Bergabung Sejak</dt>
            <dd className="mt-0.5 font-medium text-slate-700">{formatDate(user?.createdAt)}</dd>
          </div>
        </dl>

        <div className="mt-6 flex items-start gap-2 rounded-lg bg-brand-50 p-3 text-xs text-brand-700">
          <Info size={15} className="mt-0.5 shrink-0" />
          <p>Edit profil belum tersedia karena backend belum menyediakan endpoint untuk memperbarui data akun.</p>
        </div>
      </div>
    </div>
  );
}
