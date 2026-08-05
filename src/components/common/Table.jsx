import clsx from 'clsx';
import { ChevronUp, ChevronDown, ChevronsUpDown } from 'lucide-react';

// columns: [{ key, label, sortable, render(row), className }]
export default function Table({ columns, data, sort, onSortChange, rowKey = 'id', onRowClick }) {
  const handleSort = (key) => {
    if (!onSortChange) return;
    if (sort?.sortBy === key) {
      onSortChange({ sortBy: key, sortOrder: sort.sortOrder === 'asc' ? 'desc' : 'asc' });
    } else {
      onSortChange({ sortBy: key, sortOrder: 'asc' });
    }
  };

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-surface-border text-sm">
        <thead className="bg-surface-muted">
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                scope="col"
                className={clsx(
                  'whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500',
                  col.sortable && 'cursor-pointer select-none hover:text-slate-700',
                  col.className
                )}
                onClick={() => col.sortable && handleSort(col.key)}
              >
                <span className="inline-flex items-center gap-1">
                  {col.label}
                  {col.sortable &&
                    (sort?.sortBy === col.key ? (
                      sort.sortOrder === 'asc' ? (
                        <ChevronUp size={13} />
                      ) : (
                        <ChevronDown size={13} />
                      )
                    ) : (
                      <ChevronsUpDown size={13} className="text-slate-300" />
                    ))}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-surface-border bg-white">
          {data.map((row) => (
            <tr
              key={row[rowKey]}
              onClick={() => onRowClick && onRowClick(row)}
              className={clsx('hover:bg-surface-muted/60', onRowClick && 'cursor-pointer')}
            >
              {columns.map((col) => (
                <td key={col.key} className={clsx('whitespace-nowrap px-4 py-3 text-slate-700', col.className)}>
                  {col.render ? col.render(row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
