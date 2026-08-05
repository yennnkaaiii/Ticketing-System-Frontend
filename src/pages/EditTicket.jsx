import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Lock } from 'lucide-react';
import TicketForm from '../components/tickets/TicketForm';
import {
  fetchTicketDetail,
  updateTicket,
  clearTicketDetail,
  selectTicketDetail,
  selectTicketDetailStatus,
} from '../features/tickets/ticketSlice';
import LoadingState from '../components/common/LoadingState';
import ErrorState from '../components/common/ErrorState';
import { TICKET_STATUS } from '../utils/constants';

export default function EditTicket() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const ticket = useSelector(selectTicketDetail);
  const detailStatus = useSelector(selectTicketDetailStatus);
  const mutationStatus = useSelector((state) => state.tickets.mutationStatus);

  useEffect(() => {
    dispatch(fetchTicketDetail(id));
    return () => dispatch(clearTicketDetail());
  }, [dispatch, id]);

  const handleSubmit = async (values) => {
    const result = await dispatch(updateTicket({ id, payload: values }));
    if (updateTicket.fulfilled.match(result)) {
      navigate(`/tickets/${id}`);
    }
  };

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-700"
      >
        <ArrowLeft size={16} /> Kembali
      </button>

      <div>
        <h1 className="text-xl font-bold text-slate-800">Edit Ticket</h1>
        <p className="mt-1 text-sm text-slate-500">Perbarui informasi ticket {ticket?.ticketNumber || ''}.</p>
      </div>

      {detailStatus === 'loading' && <LoadingState label="Memuat ticket..." />}
      {detailStatus === 'failed' && <ErrorState onRetry={() => dispatch(fetchTicketDetail(id))} />}

      {detailStatus === 'succeeded' && ticket && ticket.status === TICKET_STATUS.DONE && (
        <div className="card flex items-center gap-3 p-6 text-sm text-slate-500">
          <Lock size={18} className="text-slate-400" />
          Ticket ini berstatus <span className="font-semibold">Done</span> dan terkunci, tidak dapat diedit kembali.
        </div>
      )}

      {detailStatus === 'succeeded' && ticket && ticket.status !== TICKET_STATUS.DONE && (
        <div className="card p-6">
          <TicketForm
            initialValues={ticket}
            onSubmit={handleSubmit}
            submitting={mutationStatus === 'loading'}
            submitLabel="Simpan Perubahan"
            isEditMode
          />
        </div>
      )}
    </div>
  );
}
