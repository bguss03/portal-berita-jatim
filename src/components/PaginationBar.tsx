interface PaginationBarProps {
  currentPage: number;
  totalPages: number;
  startIndex: number;
  endIndex: number;
  totalItems: number;
  onPageChange: (page: number) => void;
}

function buildPageNumbers(current: number, total: number): Array<number | 'ellipsis'> {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const pages: Array<number | 'ellipsis'> = [1];
  if (current > 3) pages.push('ellipsis');

  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  for (let p = start; p <= end; p++) {
    pages.push(p);
  }

  if (current < total - 2) pages.push('ellipsis');
  pages.push(total);
  return pages;
}

export function PaginationBar({
  currentPage,
  totalPages,
  startIndex,
  endIndex,
  totalItems,
  onPageChange,
}: PaginationBarProps) {
  if (totalItems === 0) return null;

  const pageNumbers = buildPageNumbers(currentPage, totalPages);

  return (
    <nav
      className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-gray-5 pt-5"
      aria-label="Navigasi halaman berita"
    >
      <p className="m-0 text-[13px] font-medium text-ink-muted">
        {`Menampilkan ${startIndex} sampai ${endIndex} dari ${totalItems} berita`}
      </p>

      {totalPages > 1 && (
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            className="min-h-9 rounded-md border-0 bg-transparent px-2.5 py-1.5 text-[13px] font-semibold text-ink-strong hover:bg-gray-6 disabled:text-ink-muted disabled:opacity-60 disabled:hover:bg-transparent"
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage <= 1}
          >
            Sebelumnya
          </button>

          {pageNumbers.map((item, idx) =>
            item === 'ellipsis' ? (
              <span
                key={`e-${idx}`}
                className="px-1 text-[13px] text-ink-muted"
                aria-hidden="true"
              >
                ...
              </span>
            ) : (
              <button
                key={item}
                type="button"
                className={`h-8 min-w-8 rounded-md border-0 px-2 text-[13px] ${
                  item === currentPage
                    ? 'bg-primary-500 font-semibold text-white'
                    : 'bg-transparent font-medium text-gray-1 hover:bg-gray-6'
                }`}
                onClick={() => onPageChange(item)}
                aria-label={`Halaman ${item}`}
                aria-current={item === currentPage ? 'page' : undefined}
              >
                {item}
              </button>
            )
          )}

          <button
            type="button"
            className="min-h-9 rounded-md border-0 bg-transparent px-2.5 py-1.5 text-[13px] font-semibold text-ink-strong hover:bg-gray-6 disabled:text-ink-muted disabled:opacity-60 disabled:hover:bg-transparent"
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage >= totalPages}
          >
            Berikutnya
          </button>
        </div>
      )}
    </nav>
  );
}
