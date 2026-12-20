import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "./ui/button";

const Pagination = ({ page, pageSize, totalItems, onPageChange }) => {
    const pageCount = Math.ceil(totalItems / pageSize);
    if (pageCount <= 1) return null;

    const firstItem = (page - 1) * pageSize + 1;
    const lastItem = Math.min(page * pageSize, totalItems);

    return (
        <nav className="mt-6 flex flex-col gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between" aria-label="Pagination">
            <p className="text-sm text-slate-500">
                Showing <span className="font-medium text-slate-700">{firstItem}-{lastItem}</span> of{" "}
                <span className="font-medium text-slate-700">{totalItems}</span>
            </p>
            <div className="flex items-center justify-between gap-2 sm:justify-end">
                <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    disabled={page === 1}
                    onClick={() => onPageChange(page - 1)}
                    aria-label="Go to previous page"
                >
                    <ChevronLeft className="h-4 w-4" /> Previous
                </Button>
                <span className="min-w-20 text-center text-sm text-slate-600" aria-live="polite">
                    Page {page} of {pageCount}
                </span>
                <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    disabled={page === pageCount}
                    onClick={() => onPageChange(page + 1)}
                    aria-label="Go to next page"
                >
                    Next <ChevronRight className="h-4 w-4" />
                </Button>
            </div>
        </nav>
    );
};

export default Pagination;
