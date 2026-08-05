import { ChevronLeft, ChevronRight } from 'lucide-react';
import { PAGE_SIZE_OPTIONS } from '../../utils/constants';

// Used where the backend only supports skip/limit and returns a plain array
// (no totalItems/totalPages) - GET /tickets and GET /activity-logs in this
// backend. We infer whether a next page exists by checking whether the
// current page came back "full" (length === pageSize).
export default function CursorPagination({
  currentPage,
  pageSize,
  itemCount,
  hasNextPage,
  onPageChange,
  onPageSizeChange,
}) {
  if (itemCount === 0 && currentPage === 1) return null;

  return (
    <div className="flex flex-col items-center justify-between gap-3 border-t border-surface-border px-4 py-3 sm:flex-row">
      <p className="text-sm text-slate-500">
        Halaman <span className="font-medium text-slate-700">{currentPage}</span>
        {' · '}
        {itemCount} data ditampilkan
      </p>

      <div className="flex items-center gap-4">
        {onPageSizeChange && (
          <select
            value={pageSize}
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
            className="rounded-lg border border-surface-border bg-white px-2 py-1.5 text-sm text-slate-600"
            aria-label="Jumlah data per halaman"
          >
            {PAGE_SIZE_OPTIONS.map((size) => (
              <option key={size} value={size}>
                {size} / halaman
              </option>
            ))}
          </select>
        )}

        <div className="flex items-center gap-1">
          <button
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage <= 1}
            className="flex h-8 items-center gap-1 rounded-lg border border-surface-border px-2.5 text-sm text-slate-600 hover:bg-surface-muted disabled:opacity-40"
          >
            <ChevronLeft size={16} /> Sebelumnya
          </button>
          <button
            onClick={() => onPageChange(currentPage + 1)}
            disabled={!hasNextPage}
            className="flex h-8 items-center gap-1 rounded-lg border border-surface-border px-2.5 text-sm text-slate-600 hover:bg-surface-muted disabled:opacity-40"
          >
            Berikutnya <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
