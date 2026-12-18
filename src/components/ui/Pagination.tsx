import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  return (
    <nav
      aria-label="Pagination"
      className="mt-10 flex items-center justify-between border-t border-[#174B78]/10 pt-6"
    >
      <p className="text-xs font-medium text-[#6B7280] tabular-nums">
        Page {currentPage} of {totalPages}
      </p>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onPageChange(Math.max(1, currentPage - 1))}
          disabled={currentPage === 1}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#174B78]/20 bg-white px-4 py-2 text-xs font-semibold text-[#174B78] transition-colors hover:bg-[#FFF9EF] disabled:cursor-default disabled:opacity-45 cursor-pointer"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          <span>Previous</span>
        </button>
        <button
          type="button"
          onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
          disabled={currentPage === totalPages}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#174B78]/20 bg-white px-4 py-2 text-xs font-semibold text-[#174B78] transition-colors hover:bg-[#FFF9EF] disabled:cursor-default disabled:opacity-45 cursor-pointer"
        >
          <span>Next</span>
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </nav>
  );
}
