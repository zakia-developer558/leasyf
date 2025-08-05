'use client';

import { cn } from '@/lib/utils';

const Pagination = ({ 
  totalItems, 
  itemsPerPage = 10, 
  className,
  currentPage,
  onPageChange
}) => {
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  const validCurrentPage = Math.max(1, Math.min(currentPage, totalPages));

  // Function to generate page numbers
  const getPageNumbers = () => {
    if (totalPages <= 6) {
      return [...Array(totalPages).keys()].map((n) => n + 1);
    }
    if (validCurrentPage < 5) {
      return [1, 2, 3, 4, '...', totalPages];
    }
    if (validCurrentPage > totalPages - 4) {
      return [
        1,
        '...',
        totalPages - 3,
        totalPages - 2,
        totalPages - 1,
        totalPages,
      ];
    }
    return [
      1,
      '...',
      validCurrentPage - 1,
      validCurrentPage,
      validCurrentPage + 1,
      '...',
      totalPages,
    ];
  };

  const onPrevBtnClick = () => {
    onPageChange(Math.max(validCurrentPage - 1, 1));
  };

  const onNextBtnClick = () => {
    onPageChange(Math.min(validCurrentPage + 1, totalPages));
  };

  const onPageClick = (page) => {
    typeof page === 'number' && onPageChange(page);
  };

  const basicBtnClasses =
    'w-7 h-7 text-sm text-auroMetal bg-transparent rounded-md font-arial';

  return (
    <div
      className={cn(
        'flex justify-between items-center gap-4 max-700:flex-col',
        className
      )}
    >
      {/* Pagination Controls */}
      <div className="flex items-center gap-2">
        <button
          onClick={onPrevBtnClick}
          disabled={validCurrentPage === 1}
          className={cn('text-chineseBlack text-sm font-arial', validCurrentPage === 1 && 'text-[#4b5563]')}
        >
          Poprzednia
        </button>

        {getPageNumbers().map((page, index) => (
          <button
            key={index}
            onClick={() => onPageClick(page)}
            className={cn(
              basicBtnClasses,
              page === validCurrentPage &&
                'bg-green text-white font-arial'
            )}
            disabled={page === '...'}
          >
            {page}
          </button>
        ))}

        <button
          onClick={onNextBtnClick}
          disabled={validCurrentPage === totalPages}
          className={cn(
            'text-chineseBlack text-sm font-arial',
            validCurrentPage === totalPages && 'text-[#4b5563]'
          )}
        >
          Następna
        </button>
      </div>
    </div>
  );
};

export default Pagination;
