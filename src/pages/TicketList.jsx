import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Plus, Ticket as TicketIcon } from 'lucide-react';
import {
  fetchTickets,
  setFilters,
  resetFilters,
  setSort,
  setPage,
  setPageSize,
  selectTicketList,
  selectTicketListStatus,
  selectTicketPagination,
  selectTicketFilters,
  selectTicketSort,
} from '../features/tickets/ticketSlice';
import { fetchStaffList, selectStaffList, selectUserDirectory } from '../features/users/userSlice';
import { useAuth } from '../hooks/useAuth';
import { useDebounce } from '../hooks/useDebounce';
import Table from '../components/common/Table';
import CursorPagination from '../components/common/CursorPagination';
import StatusBadge from '../components/common/StatusBadge';
import PriorityBadge from '../components/common/PriorityBadge';
import Button from '../components/common/Button';
import LoadingState from '../components/common/LoadingState';
import ErrorState from '../components/common/ErrorState';
import EmptyState from '../components/common/EmptyState';
import TicketFilterBar from '../components/tickets/TicketFilterBar';
import { formatDate } from '../utils/formatDate';
import { ROLES, TICKET_TYPE_LABELS } from '../utils/constants';

export default function TicketList() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { role, hasRole } = useAuth();

  const list = useSelector(selectTicketList);
  const listStatus = useSelector(selectTicketListStatus);
  const pagination = useSelector(selectTicketPagination);
  const filters = useSelector(selectTicketFilters);
  const sort = useSelector(selectTicketSort);
  const staffList = useSelector(selectStaffList);
  // Ticket records only carry reporterId/picId (no name) - resolve names
  // from the directory loaded once at app start (see App.jsx).
  const userDirectory = useSelector(selectUserDirectory);

  const [searchInput, setSearchInput] = useState(filters.search);
  const debouncedSearch = useDebounce(searchInput, 400);

  const isPmIt = hasRole(ROLES.PM_IT);

  useEffect(() => {
    if (isPmIt) dispatch(fetchStaffList());
  }, [dispatch, isPmIt]);

  useEffect(() => {
    dispatch(setFilters({ search: debouncedSearch }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch]);

  useEffect(() => {
    dispatch(fetchTickets());
  }, [dispatch, filters, sort, pagination.currentPage, pagination.pageSize]);

  const staffOptions = staffList.map((s) => ({ value: s.id, label: s.name }));

  const nameFor = (userId) => (userId ? userDirectory[userId]?.name || `User #${userId}` : null);

  const columns = [
    { key: 'ticketNumber', label: 'No. Ticket', sortable: true, render: (row) => (
        <span className="font-medium text-brand-600">{row.ticketNumber}</span>
      ) },
    { key: 'title', label: 'Judul', render: (row) => <span className="max-w-xs truncate block">{row.title}</span> },
    { key: 'type', label: 'Jenis', render: (row) => TICKET_TYPE_LABELS[row.type] || row.type },
    { key: 'reporterId', label: 'Pelapor', render: (row) => nameFor(row.reporterId) || '-' },
    { key: 'picId', label: 'PIC', render: (row) => nameFor(row.picId) || <span className="text-slate-400">Belum ditugaskan</span> },
    { key: 'priority', label: 'Prioritas', sortable: true, render: (row) => <PriorityBadge priority={row.priority} /> },
    { key: 'status', label: 'Status', sortable: true, render: (row) => <StatusBadge status={row.status} /> },
    { key: 'createdAt', label: 'Dibuat', sortable: true, render: (row) => formatDate(row.createdAt) },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-800">Daftar Ticket</h1>
          <p className="mt-1 text-sm text-slate-500">
            {role === ROLES.USER && 'Ticket yang Anda buat'}
            {role === ROLES.PM_IT && 'Seluruh ticket dari semua user'}
            {role === ROLES.STAFF_IT && 'Ticket yang menjadi tanggung jawab Anda'}
          </p>
        </div>
        {hasRole(ROLES.USER) && (
          <Button icon={Plus} onClick={() => navigate('/tickets/create')}>
            Buat Ticket
          </Button>
        )}
      </div>

      <div className="card">
        <TicketFilterBar
          filters={filters}
          search={searchInput}
          onSearchChange={setSearchInput}
          onFilterChange={(patch) => dispatch(setFilters(patch))}
          onReset={() => {
            setSearchInput('');
            dispatch(resetFilters());
          }}
          staffOptions={staffOptions}
          showPicFilter={isPmIt}
        />

        {listStatus === 'loading' && <LoadingState label="Memuat ticket..." />}

        {listStatus === 'failed' && <ErrorState onRetry={() => dispatch(fetchTickets())} />}

        {listStatus === 'succeeded' && list.length === 0 && (
          <EmptyState
            icon={TicketIcon}
            title="Belum ada ticket"
            description="Ticket yang dibuat akan muncul di sini."
          />
        )}

        {listStatus === 'succeeded' && list.length > 0 && (
          <>
            <Table
              columns={columns}
              data={list}
              sort={sort}
              onSortChange={(s) => dispatch(setSort(s))}
              onRowClick={(row) => navigate(`/tickets/${row.id}`)}
            />
            <CursorPagination
              currentPage={pagination.currentPage}
              pageSize={pagination.pageSize}
              itemCount={pagination.itemCount}
              hasNextPage={pagination.hasNextPage}
              onPageChange={(p) => dispatch(setPage(p))}
              onPageSizeChange={(size) => dispatch(setPageSize(size))}
            />
          </>
        )}
      </div>
    </div>
  );
}
