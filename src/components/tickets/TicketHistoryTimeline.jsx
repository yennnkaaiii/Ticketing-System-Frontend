import { History } from 'lucide-react';
import EmptyState from '../common/EmptyState';

// NOTE: the backend (source code confirmed) has no endpoint that exposes
// ticket history/audit trail data - there is nothing this tab can fetch.
// Rather than silently hiding the requirement from the spec, this tab stays
// visible with an honest explanation, so it's clear the gap is on the
// backend side and not a frontend oversight.
export default function TicketHistoryTimeline() {
  return (
    <EmptyState
      icon={History}
      title="Riwayat belum tersedia"
      description="Backend saat ini belum menyediakan endpoint untuk mengambil data riwayat perubahan ticket (status/PIC/prioritas), sehingga tab ini belum bisa menampilkan data."
    />
  );
}
