import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

function pageHref(page: number, search: string) {
  const params = new URLSearchParams();
  params.set("page", String(page));

  if (search) {
    params.set("q", search);
  }

  return `/?${params.toString()}`;
}

export function Pagination({
  page,
  totalPages,
  search,
}: {
  page: number;
  totalPages: number;
  search: string;
}) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-lg border border-slate-200 bg-white p-3 shadow-lg shadow-slate-900/5">
      <Link
        aria-disabled={page <= 1}
        className={`secondary-button ${page <= 1 ? "pointer-events-none opacity-50" : ""}`}
        href={pageHref(Math.max(1, page - 1), search)}
      >
        <ChevronLeft className="size-4" />
        Previous
      </Link>
      <p className="text-sm font-medium text-slate-600">
        Page {page} of {totalPages}
      </p>
      <Link
        aria-disabled={page >= totalPages}
        className={`secondary-button ${page >= totalPages ? "pointer-events-none opacity-50" : ""}`}
        href={pageHref(Math.min(totalPages, page + 1), search)}
      >
        Next
        <ChevronRight className="size-4" />
      </Link>
    </div>
  );
}
