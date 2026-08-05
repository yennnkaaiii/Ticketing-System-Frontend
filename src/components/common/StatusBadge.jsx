import clsx from 'clsx';
import { STATUS_COLORS, STATUS_LABELS } from '../../utils/constants';

export default function StatusBadge({ status }) {
  return (
    <span className={clsx('badge', STATUS_COLORS[status] || 'bg-slate-100 text-slate-700')}>
      {STATUS_LABELS[status] || status}
    </span>
  );
}
