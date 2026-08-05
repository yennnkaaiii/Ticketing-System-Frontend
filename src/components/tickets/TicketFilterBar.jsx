import Select from '../common/Select';
import SearchBar from '../common/SearchBar';
import Button from '../common/Button';
import { RotateCcw } from 'lucide-react';
import {
  TICKET_STATUS,
  STATUS_LABELS,
  TICKET_PRIORITY,
  PRIORITY_LABELS,
  TICKET_TYPE,
  TICKET_TYPE_LABELS,
} from '../../utils/constants';

const statusOptions = Object.values(TICKET_STATUS).map((s) => ({ value: s, label: STATUS_LABELS[s] }));
const priorityOptions = Object.values(TICKET_PRIORITY).map((p) => ({ value: p, label: PRIORITY_LABELS[p] }));
const typeOptions = Object.values(TICKET_TYPE).map((t) => ({ value: t, label: TICKET_TYPE_LABELS[t] }));

export default function TicketFilterBar({ filters, onFilterChange, onReset, search, onSearchChange, staffOptions = [], showPicFilter }) {
  return (
    <div className="flex flex-col gap-3 border-b border-surface-border p-4 lg:flex-row lg:items-center lg:justify-between">
      <SearchBar
        value={search}
        onChange={onSearchChange}
        placeholder="Cari nomor ticket, judul, atau pelapor..."
      />

      <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
        <Select
          className="min-w-[140px]"
          placeholder="Semua Status"
          options={statusOptions}
          value={filters.status}
          onChange={(e) => onFilterChange({ status: e.target.value })}
        />
        <Select
          className="min-w-[140px]"
          placeholder="Semua Prioritas"
          options={priorityOptions}
          value={filters.priority}
          onChange={(e) => onFilterChange({ priority: e.target.value })}
        />
        <Select
          className="min-w-[150px]"
          placeholder="Semua Jenis"
          options={typeOptions}
          value={filters.type}
          onChange={(e) => onFilterChange({ type: e.target.value })}
        />
        {showPicFilter && (
          <Select
            className="min-w-[150px]"
            placeholder="Semua PIC"
            options={staffOptions}
            value={filters.picId}
            onChange={(e) => onFilterChange({ picId: e.target.value })}
          />
        )}
        <Button variant="ghost" onClick={onReset} icon={RotateCcw}>
          Reset
        </Button>
      </div>
    </div>
  );
}
