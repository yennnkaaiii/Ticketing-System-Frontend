import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import TicketForm from '../components/tickets/TicketForm';
import { createTicket } from '../features/tickets/ticketSlice';

export default function CreateTicket() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const mutationStatus = useSelector((state) => state.tickets.mutationStatus);

  const handleSubmit = async (values) => {
    const result = await dispatch(createTicket(values));
    if (createTicket.fulfilled.match(result)) {
      navigate(`/tickets/${result.payload.id}`);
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
        <h1 className="text-xl font-bold text-slate-800">Buat Ticket Baru</h1>
        <p className="mt-1 text-sm text-slate-500">
          Laporkan bug atau ajukan permintaan fitur kepada tim IT.
        </p>
      </div>

      <div className="card p-6">
        <TicketForm
          onSubmit={handleSubmit}
          submitting={mutationStatus === 'loading'}
          submitLabel="Buat Ticket"
        />
      </div>
    </div>
  );
}
