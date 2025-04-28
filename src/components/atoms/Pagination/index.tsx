import React from 'react';
import Button from '@/components/atoms/Button';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
  containerClassName?: string;
}

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
  className = '',
  containerClassName = '',
}) => {
  // No need to render pagination if there's only one page
  if (totalPages <= 1) return null;

  return (
    <div
      className={`px-6 py-4 flex items-center justify-between border-t border-gray-200 bg-gray-50 ${containerClassName}`}
    >
      <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium text-gray-700">
            Trang <span className="font-bold text-blue-600">{currentPage}</span>{' '}
            / <span className="font-medium">{totalPages}</span>
          </p>
        </div>
        <div>
          <nav
            className={`relative z-0 inline-flex rounded-lg overflow-hidden ${className}`}
            aria-label="Pagination"
          >
            {/* Previous page */}
            <Button
              variant="outline"
              size="sm"
              onClick={() => onPageChange(Math.max(1, currentPage - 1))}
              disabled={currentPage <= 1}
              className={`flex items-center px-3 py-2 border border-gray-300 bg-white ${currentPage <= 1 ? 'opacity-50 cursor-not-allowed text-gray-400' : 'hover:bg-blue-50 text-blue-600'}`}
            >
              <span className="sr-only">Trang trước</span>
              <ChevronLeft className="h-5 w-5" />
            </Button>

            {/* Page numbers - We'll show 5 page numbers at most */}
            {Array.from({ length: Math.min(5, totalPages) }).map((_, i) => {
              // Logic to show pages around the current page
              let pageNumber;
              if (totalPages <= 5) {
                // If 5 or fewer pages total, show all pages 1 through totalPages
                pageNumber = i + 1;
              } else if (currentPage <= 3) {
                // If near the start, show pages 1-5
                pageNumber = i + 1;
              } else if (currentPage >= totalPages - 2) {
                // If near the end, show the last 5 pages
                pageNumber = totalPages - 4 + i;
              } else {
                // Otherwise show current page and 2 before & after
                pageNumber = currentPage - 2 + i;
              }

              const isCurrentPage = pageNumber === currentPage;

              return (
                <Button
                  key={pageNumber}
                  variant={isCurrentPage ? 'primary' : 'outline'}
                  size="sm"
                  onClick={() => onPageChange(pageNumber)}
                  aria-current={isCurrentPage ? 'page' : undefined}
                  className={`min-w-[40px] px-4 py-2 border ${
                    isCurrentPage
                      ? 'bg-blue-600 text-white border-blue-600 font-medium'
                      : 'bg-white text-gray-700 border-gray-300 hover:bg-blue-50 hover:text-blue-600'
                  }`}
                >
                  {pageNumber}
                </Button>
              );
            })}

            {/* Next page */}
            <Button
              variant="outline"
              size="sm"
              onClick={() =>
                onPageChange(Math.min(totalPages, currentPage + 1))
              }
              disabled={currentPage >= totalPages}
              className={`flex items-center px-3 py-2 border border-gray-300 bg-white ${currentPage >= totalPages ? 'opacity-50 cursor-not-allowed text-gray-400' : 'hover:bg-blue-50 text-blue-600'}`}
            >
              <span className="sr-only">Trang sau</span>
              <ChevronRight className="h-5 w-5" />
            </Button>
          </nav>
        </div>
      </div>

      {/* Mobile pagination */}
      <div className="flex w-full items-center justify-between sm:hidden">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onPageChange(Math.max(1, currentPage - 1))}
          disabled={currentPage <= 1}
          className={`flex items-center px-2 py-1 ${currentPage <= 1 ? 'opacity-50 cursor-not-allowed' : 'text-blue-600'}`}
        >
          <ChevronLeft className="h-4 w-4 mr-1" />
          Trước
        </Button>
        <div className="text-sm font-medium text-gray-700">
          <span className="font-bold text-blue-600">{currentPage}</span> /{' '}
          <span className="font-medium">{totalPages}</span>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
          disabled={currentPage >= totalPages}
          className={`flex items-center px-2 py-1 ${currentPage >= totalPages ? 'opacity-50 cursor-not-allowed' : 'text-blue-600'}`}
        >
          Tiếp
          <ChevronRight className="h-4 w-4 ml-1" />
        </Button>
      </div>
    </div>
  );
};

export default Pagination;
