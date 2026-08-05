import { NavLink } from 'react-router-dom';
import clsx from 'clsx';
import {
  LayoutDashboard,
  Ticket,
  PlusCircle,
  User,
  ClipboardList,
  X,
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { ROLES } from '../../utils/constants';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: [ROLES.USER, ROLES.PM_IT, ROLES.STAFF_IT] },
  { to: '/tickets', label: 'Ticket List', icon: Ticket, roles: [ROLES.USER, ROLES.PM_IT, ROLES.STAFF_IT] },
  { to: '/tickets/create', label: 'Buat Ticket', icon: PlusCircle, roles: [ROLES.USER] },
  { to: '/activity-log', label: 'Activity Log', icon: ClipboardList, roles: [ROLES.USER, ROLES.PM_IT, ROLES.STAFF_IT] },
  { to: '/profile', label: 'Profile', icon: User, roles: [ROLES.USER, ROLES.PM_IT, ROLES.STAFF_IT] },
];

export default function Sidebar({ open, onClose }) {
  const { role } = useAuth();
  const items = NAV_ITEMS.filter((item) => item.roles.includes(role));

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-30 bg-slate-900/40 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}
      <aside
        className={clsx(
          'fixed inset-y-0 left-0 z-40 w-64 transform border-r border-surface-border bg-white transition-transform lg:static lg:translate-x-0',
          open ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="flex h-16 items-center justify-between border-b border-surface-border px-5">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-500 text-sm font-bold text-white">
              W
            </div>
            <span className="text-sm font-semibold text-slate-800">Wahana Ticketing</span>
          </div>
          <button className="text-slate-400 lg:hidden" onClick={onClose} aria-label="Tutup menu">
            <X size={20} />
          </button>
        </div>

        <nav className="flex flex-col gap-1 p-3">
          {items.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/tickets'}
              onClick={onClose}
              className={({ isActive }) =>
                clsx(
                  'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-brand-50 text-brand-600'
                    : 'text-slate-600 hover:bg-surface-muted hover:text-slate-800'
                )
              }
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  );
}
