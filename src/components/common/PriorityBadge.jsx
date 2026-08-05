import clsx from 'clsx';
import { PRIORITY_COLORS, PRIORITY_LABELS } from '../../utils/constants';

export default function PriorityBadge({ priority }) {
  return (
    <span className={clsx('badge', PRIORITY_COLORS[priority] || 'bg-slate-100 text-slate-700')}>
      {PRIORITY_LABELS[priority] || priority}
    </span>
  );
}
