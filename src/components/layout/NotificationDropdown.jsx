import { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Bell, CheckCheck } from 'lucide-react';
import clsx from 'clsx';
import {
  fetchNotifications,
  markNotificationRead,
  markAllNotificationsRead,
  selectNotifications,
  selectUnreadCount,
} from '../../features/notifications/notificationSlice';
import { formatRelativeTime } from '../../utils/formatDate';
import EmptyState from '../common/EmptyState';

export default function NotificationDropdown() {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const dispatch = useDispatch();
  const notifications = useSelector(selectNotifications);
  const unreadCount = useSelector(selectUnreadCount);

  // NOTE: the backend's GET /notifications only accepts skip/limit (not
  // pageSize) - and has no lightweight "unread count" endpoint, so we poll
  // the list itself and derive the unread count from it client-side.
  useEffect(() => {
    dispatch(fetchNotifications({ limit: 8 }));
    const interval = setInterval(() => dispatch(fetchNotifications({ limit: 8 })), 30000);
    return () => clearInterval(interval);
  }, [dispatch]);

  useEffect(() => {
    if (open) dispatch(fetchNotifications({ limit: 8 }));
  }, [open, dispatch]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // NOTE: notifications aren't linked to a ticket in this backend (no
  // ticket_id field), so clicking one can only mark it read - it can't
  // deep-link to the related ticket.
  const handleItemClick = (notif) => {
    if (!notif.isRead) dispatch(markNotificationRead(notif.id));
    setOpen(false);
  };

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((v) => !v)}
        className="relative rounded-lg p-2 text-slate-500 hover:bg-surface-muted"
        aria-label="Notifikasi"
      >
        <Bell size={20} />
        {unreadCount > 0 && (
          <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 z-50 mt-2 w-80 rounded-xl border border-surface-border bg-white shadow-xl">
          <div className="flex items-center justify-between border-b border-surface-border px-4 py-3">
            <p className="text-sm font-semibold text-slate-800">Notifikasi</p>
            {unreadCount > 0 && (
              <button
                onClick={() => dispatch(markAllNotificationsRead())}
                className="flex items-center gap-1 text-xs font-medium text-brand-600 hover:underline"
              >
                <CheckCheck size={14} /> Tandai semua dibaca
              </button>
            )}
          </div>
          <div className="max-h-96 overflow-y-auto">
            {notifications.length === 0 ? (
              <EmptyState title="Tidak ada notifikasi" description="Notifikasi baru akan muncul di sini." />
            ) : (
              notifications.map((notif) => (
                <button
                  key={notif.id}
                  onClick={() => handleItemClick(notif)}
                  className={clsx(
                    'flex w-full flex-col gap-1 border-b border-surface-border px-4 py-3 text-left last:border-0 hover:bg-surface-muted',
                    !notif.isRead && 'bg-brand-50/40'
                  )}
                >
                  <p className="text-sm text-slate-700">{notif.message}</p>
                  <span className="text-xs text-slate-400">{formatRelativeTime(notif.createdAt)}</span>
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
