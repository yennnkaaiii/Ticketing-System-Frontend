import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowRight, Lock, UserCog } from 'lucide-react';
import {
  assignTicket,
  changeTicketStatus,
  changeTicketPriority,
} from '../../features/tickets/ticketSlice';
import { fetchStaffList, selectStaffList } from '../../features/users/userSlice';
import { useAuth } from '../../hooks/useAuth';
import Select from '../common/Select';
import Button from '../common/Button';
import StatusBadge from '../common/StatusBadge';
import PriorityBadge from '../common/PriorityBadge';
import {
  ROLES,
  STATUS_FLOW,
  STATUS_LABELS,
  TICKET_PRIORITY,
  PRIORITY_LABELS,
  TICKET_STATUS,
} from '../../utils/constants';

const priorityOptions = Object.values(TICKET_PRIORITY).map((p) => ({ value: p, label: PRIORITY_LABELS[p] }));

export default function TicketActionsPanel({ ticket }) {
  const dispatch = useDispatch();
  const { hasRole } = useAuth();
  const staffList = useSelector(selectStaffList);

  const [assigning, setAssigning] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState(ticket.picId || '');
  const [changingStatus, setChangingStatus] = useState(false);
  const [changingPriority, setChangingPriority] = useState(false);

  const isPmIt = hasRole(ROLES.PM_IT);
  const isStaffIt = hasRole(ROLES.STAFF_IT);
  const canAssign = isPmIt;
  const canChangePriority = isPmIt;
  const canChangeStatus = (isPmIt || isStaffIt) && ticket.status !== TICKET_STATUS.DONE;

  useEffect(() => {
    if (isPmIt) dispatch(fetchStaffList());
  }, [dispatch, isPmIt]);

  const currentIndex = STATUS_FLOW.indexOf(ticket.status);
  const nextStatus = currentIndex >= 0 && currentIndex < STATUS_FLOW.length - 1 ? STATUS_FLOW[currentIndex + 1] : null;

  const handleAssign = async () => {
    if (!selectedStaff) return;
    setAssigning(true);
    await dispatch(assignTicket({ id: ticket.id, staffId: selectedStaff }));
    setAssigning(false);
  };

  const handleAdvanceStatus = async () => {
    if (!nextStatus) return;
    setChangingStatus(true);
    await dispatch(changeTicketStatus({ id: ticket.id, status: nextStatus }));
    setChangingStatus(false);
  };

  const handlePriorityChange = async (e) => {
    const priority = e.target.value;
    if (!priority) return;
    setChangingPriority(true);
    await dispatch(changeTicketPriority({ id: ticket.id, priority }));
    setChangingPriority(false);
  };

  if (!canAssign && !canChangeStatus && !canChangePriority) {
    return null;
  }

  return (
    <div className="card space-y-5 p-5">
      <p className="text-sm font-semibold text-slate-700">Aksi Ticket</p>

      {canAssign && (
        <div>
          <label className="label" htmlFor="assign-staff">
            Assign ke Staff IT
          </label>
          <div className="flex gap-2">
            <Select
              id="assign-staff"
              options={staffList.map((s) => ({ value: s.id, label: s.name }))}
              value={selectedStaff}
              onChange={(e) => setSelectedStaff(e.target.value)}
              placeholder="Pilih Staff IT"
              className="flex-1"
            />
            <Button icon={UserCog} loading={assigning} onClick={handleAssign} disabled={!selectedStaff}>
              {ticket.picId ? 'Reassign' : 'Assign'}
            </Button>
          </div>
        </div>
      )}

      {canChangePriority && (
        <div>
          <label className="label" htmlFor="change-priority">
            Ubah Prioritas
          </label>
          <Select
            id="change-priority"
            options={priorityOptions}
            value={ticket.priority}
            onChange={handlePriorityChange}
            disabled={changingPriority}
          />
        </div>
      )}

      <div>
        <p className="label">Status Ticket</p>
        <div className="flex items-center gap-2">
          <StatusBadge status={ticket.status} />
          {ticket.status !== TICKET_STATUS.DONE ? <ArrowRight size={14} className="text-slate-300" /> : null}
          {nextStatus && <StatusBadge status={nextStatus} />}
        </div>

        {canChangeStatus && nextStatus && (
          <Button className="mt-3 w-full" loading={changingStatus} onClick={handleAdvanceStatus}>
            Lanjutkan ke {STATUS_LABELS[nextStatus]}
          </Button>
        )}

        {ticket.status === TICKET_STATUS.DONE && (
          <p className="mt-3 flex items-center gap-1.5 text-xs text-slate-400">
            <Lock size={13} /> Ticket selesai dan terkunci
          </p>
        )}

        <p className="mt-2 text-xs text-slate-400">
          Status hanya dapat berpindah secara berurutan: Open &rarr; Assigned &rarr; In Progress &rarr; QA &rarr; Done.
        </p>
      </div>
    </div>
  );
}
