'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { MoreVertical, Eye, MessageSquare, Star } from 'lucide-react';

const Table_loan = ({ data, className, showLoadEditForm, iconType }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const [actionPopups, setActionPopups] = useState(data.map(() => ({ isOpen: false })));
  const [modalOpen, setModalOpen] = useState(false);
  const [modalData, setModalData] = useState(null);

  // Calculate pagination
  const totalPages = Math.ceil(data.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentItems = data.slice(startIndex, endIndex);

  const toggleActionPopup = (index) => {
    setActionPopups(prev => prev.map((popup, i) => ({
      ...popup,
      isOpen: i === index ? !popup.isOpen : false
    })));
  };

  const handleLookClick = (row) => {
    setModalData(row);
    setModalOpen(true);
  };

  const basicTdClasses = 'py-4 px-4 text-left text-sm';

  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'date', label: 'Date' },
    { key: 'reviewer', label: 'Reviewer' },
    { key: 'product', label: 'Product' },
    { key: 'productRating', label: 'Product Rating' },
    { key: 'ownerRating', label: 'Owner Rating' },
    { key: 'comment', label: 'Comment' }
  ];

  const renderRating = (rating) => {
    return (
      <div className="flex items-center">
        {[...Array(5)].map((_, i) => (
          <Star 
            key={i} 
            className={`w-4 h-4 ${i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
          />
        ))}
      </div>
    );
  };

  const getCellValue = (row, colKey) => {
    switch(colKey) {
      case 'productRating':
      case 'ownerRating':
        return renderRating(row[colKey]);
      case 'comment':
        return row[colKey] || 'No comment';
      default:
        return row[colKey] || '-';
    }
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  return (
    <div className={cn('relative', className)}>
      {/* Modal for Details */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white rounded-lg p-6 max-w-2xl w-full max-h-[90vh] overflow-auto">
            <button 
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
              onClick={() => setModalOpen(false)}
            >
              &times;
            </button>
            <h2 className="text-xl font-bold mb-4">Review Details</h2>
            
            <div className="space-y-4">
              {columns.map(column => (
                <div key={column.key} className="border-b pb-2 last:border-b-0">
                  <div className="font-medium text-gray-700">{column.label}</div>
                  <div className="text-gray-800 mt-1">
                    {getCellValue(modalData, column.key)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-50">
            <tr>
              {columns.map(column => (
                <th key={column.key} className={cn(basicTdClasses, 'font-semibold text-gray-700 uppercase text-xs')}>
                  {column.label}
                </th>
              ))}
              <th className={cn(basicTdClasses, 'font-semibold text-gray-700 uppercase text-xs')}>Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {currentItems.map((row, index) => (
              <tr key={row.id} className="hover:bg-gray-50">
                {columns.map(column => (
                  <td key={column.key} className={basicTdClasses}>
                    {getCellValue(row, column.key)}
                  </td>
                ))}
                <td className={cn(basicTdClasses, 'relative')}>
                  <button
                    onClick={() => toggleActionPopup(index)}
                    className="p-1 hover:bg-gray-100 rounded"
                  >
                    <MoreVertical className="w-5 h-5 text-gray-500" />
                  </button>
                  
                  {actionPopups[index]?.isOpen && (
                    <div className="absolute right-0 mt-1 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-50">
                      <div className="py-1">
                        <button
                          className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                          onClick={() => {
                            handleLookClick(row);
                            toggleActionPopup(index);
                          }}
                        >
                          <Eye className="w-4 h-4" />
                          View Details
                        </button>
                        {row.editable && (
                          <button
                            className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                            onClick={() => {
                              showLoadEditForm?.(row);
                              toggleActionPopup(index);
                            }}
                          >
                            <MessageSquare className="w-4 h-4" />
                            Edit Review
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between border-t border-gray-200 px-4 py-3 mt-4">
          <div>
            <p className="text-sm text-gray-700">
              Showing <span className="font-medium">{startIndex + 1}</span> to{' '}
              <span className="font-medium">{Math.min(endIndex, data.length)}</span> of{' '}
              <span className="font-medium">{data.length}</span> results
            </p>
          </div>
          <div className="flex space-x-2">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="px-3 py-1 border rounded-md text-sm font-medium disabled:opacity-50"
            >
              Previous
            </button>
            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="px-3 py-1 border rounded-md text-sm font-medium disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Table_loan;