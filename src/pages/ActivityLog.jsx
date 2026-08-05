import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { ClipboardList } from 'lucide-react';
import {
  fetchActivityLogs,
  setActivityLogPage,
  selectActivityLogs,
  selectActivityLogStatus,
  selectActivityLogPagination,
} from '../features/activityLog/activityLogSlice';
import { selectUserDirectory } from '../features/users/userSlice';
import Table from '../components/common/Table';
import CursorPagination from '../components/common/CursorPagination';
import LoadingState from '../components/common/LoadingState';
import ErrorState from '../components/common/ErrorState';
import EmptyState from '../components/common/EmptyState';
import { formatDate } from '../utils/formatDate';

const ACTION_LABELS = {
  LOGIN: 'Login',
  LOGOUT: 'Logout',
  CREATE_TICKET: 'Membuat Ticket',
  CHANGE_STATUS: 'Mengubah Status',
  ASSIGN_TICKET: 'Assign Ticket',
  DELETE_COMMENT: 'Menghapus Komentar',
};

export default function ActivityLog() {
  const dispatch = useDispatch();
  const items = useSelector(selectActivityLogs);
  const status = useSelector(selectActivityLogStatus);
  const pagination = useSelector(selectActivityLogPagination);
  // Activity log records only carry userId (no name) - resolve from the
  // directory loaded once at app start (see App.jsx / userSlice.js).
  const userDirectory = useSelector(selectUserDirectory);

  useEffect(() => {
    dispatch(fetchActivityLogs());
  }, [dispatch, pagination.currentPage, pagination.pageSize]);

  const columns = [
    {
      key: 'userId',
      label: 'Pengguna',
      render: (row) => userDirectory[row.userId]?.name || `User #${row.userId}`,
    },
    { key: 'action', label: 'Aktivitas', render: (row) => ACTION_LABELS[row.action] || row.action },
    { key: 'description', label: 'Detail' },
    { key: 'timestamp', label: 'Waktu', render: (row) => formatDate(row.timestamp) },
  ];

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold text-slate-800">Activity Log</h1>
        <p className="mt-1 text-sm text-slate-500">Riwayat aktivitas kamu: login, buat ticket, ubah status, assign, dan lainnya.</p>
      </div>

      <div className="card">
        {status === 'loading' && <LoadingState label="Memuat activity log..." />}
        {status === 'failed' && <ErrorState onRetry={() => dispatch(fetchActivityLogs())} />}
        {status === 'succeeded' && items.length === 0 && (
          <EmptyState icon={ClipboardList} title="Belum ada aktivitas" description="Aktivitas kamu akan tercatat di sini." />
        )}
        {status === 'succeeded' && items.length > 0 && (
          <>
            <Table columns={columns} data={items} rowKey="id" />
            <CursorPagination
              currentPage={pagination.currentPage}
              pageSize={pagination.pageSize}
              itemCount={pagination.itemCount}
              hasNextPage={pagination.hasNextPage}
              onPageChange={(p) => dispatch(setActivityLogPage(p))}
            />
          </>
        )}
      </div>
    </div>
  );
}
