import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Pencil } from 'lucide-react';
import clsx from 'clsx';
import {
  fetchTicketDetail,
  clearTicketDetail,
  selectTicketDetail,
  selectTicketDetailStatus,
} from '../features/tickets/ticketSlice';
import { clearComments } from '../features/comments/commentSlice';
import { clearAttachments } from '../features/attachments/attachmentSlice';
import { selectUserName } from '../features/users/userSlice';
import { useAuth } from '../hooks/useAuth';
import StatusBadge from '../components/common/StatusBadge';
import PriorityBadge from '../components/common/PriorityBadge';
import Button from '../components/common/Button';
import LoadingState from '../components/common/LoadingState';
import ErrorState from '../components/common/ErrorState';
import CommentSection from '../components/tickets/CommentSection';
import AttachmentSection from '../components/tickets/AttachmentSection';
import TicketHistoryTimeline from '../components/tickets/TicketHistoryTimeline';
import TicketActionsPanel from '../components/tickets/TicketActionsPanel';
import { formatDate } from '../utils/formatDate';
import { TICKET_TYPE_LABELS, TICKET_STATUS } from '../utils/constants';

const TABS = [
  { key: 'comments', label: 'Komentar' },
  { key: 'attachments', label: 'Lampiran' },
  { key: 'history', label: 'Riwayat' },
];

export default function TicketDetail() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useAuth();

  const ticket = useSelector(selectTicketDetail);
  const detailStatus = useSelector(selectTicketDetailStatus);
  const reporterName = useSelector(selectUserName(ticket?.reporterId));
  const picName = useSelector(selectUserName(ticket?.picId));

  const [activeTab, setActiveTab] = useState('comments');

  useEffect(() => {
    dispatch(fetchTicketDetail(id));
    return () => {
      dispatch(clearTicketDetail());
      dispatch(clearComments());
      dispatch(clearAttachments());
    };
  }, [dispatch, id]);

  if (detailStatus === 'loading') return <LoadingState label="Memuat detail ticket..." />;
  if (detailStatus === 'failed' || !ticket) {
    return <ErrorState onRetry={() => dispatch(fetchTicketDetail(id))} />;
  }

  const isOwner = ticket.reporterId === user?.id;
  const canEdit = isOwner && ticket.status !== TICKET_STATUS.DONE;
  // NOTE: ticket deletion is not available - the backend has no DELETE
  // /tickets/{id} endpoint. Tickets follow the fixed status workflow and
  // are locked once DONE per the workflow rules.

  return (
    <div className="space-y-4">
      <button
        onClick={() => navigate('/tickets')}
        className="flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-700"
      >
        <ArrowLeft size={16} /> Kembali ke Daftar Ticket
      </button>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <div className="card p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-brand-600">{ticket.ticketNumber}</p>
                <h1 className="mt-1 text-lg font-bold text-slate-800">{ticket.title}</h1>
              </div>
              <div className="flex gap-2">
                {canEdit && (
                  <Button variant="secondary" icon={Pencil} onClick={() => navigate(`/tickets/${id}/edit`)}>
                    Edit
                  </Button>
                )}
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <StatusBadge status={ticket.status} />
              <PriorityBadge priority={ticket.priority} />
              <span className="badge bg-slate-100 text-slate-600">{TICKET_TYPE_LABELS[ticket.type]}</span>
              <span className="badge bg-slate-100 text-slate-600">{ticket.module}</span>
            </div>

            <dl className="mt-5 grid grid-cols-2 gap-4 text-sm sm:grid-cols-3">
              <div>
                <dt className="text-xs text-slate-400">Pelapor</dt>
                <dd className="mt-0.5 font-medium text-slate-700">{reporterName}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">PIC</dt>
                <dd className="mt-0.5 font-medium text-slate-700">{ticket.picId ? picName : '-'}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">Dibuat</dt>
                <dd className="mt-0.5 font-medium text-slate-700">{formatDate(ticket.createdAt)}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">Diperbarui</dt>
                <dd className="mt-0.5 font-medium text-slate-700">{formatDate(ticket.updatedAt)}</dd>
              </div>
            </dl>

            <div className="mt-5">
              <p className="text-xs text-slate-400">Deskripsi</p>
              <p className="mt-1 whitespace-pre-wrap text-sm text-slate-600">{ticket.description}</p>
            </div>
          </div>

          <div className="card p-5">
            <div className="mb-4 flex gap-1 border-b border-surface-border">
              {TABS.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={clsx(
                    'border-b-2 px-3 py-2 text-sm font-medium transition-colors',
                    activeTab === tab.key
                      ? 'border-brand-500 text-brand-600'
                      : 'border-transparent text-slate-500 hover:text-slate-700'
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {activeTab === 'comments' && <CommentSection ticketId={id} />}
            {activeTab === 'attachments' && <AttachmentSection ticketId={id} />}
            {activeTab === 'history' && <TicketHistoryTimeline />}
          </div>
        </div>

        <div>
          <TicketActionsPanel ticket={ticket} />
        </div>
      </div>
    </div>
  );
}
