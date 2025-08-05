import React from 'react';
import SectionTitle from './pages/SectionTitle';

function ProductSpecification({ specificationItems = [], contractTemplate, loanCondition }) {
  return (
    <div className="flex flex-col">
      <SectionTitle>Specyfikacja</SectionTitle>

      <div className="mt-4 bg-white rounded-lg">
        {specificationItems.map((item, index) => (
          <div
            key={index}
            className={`flex justify-between items-center py-4 ${
              index !== specificationItems.length - 1 ? 'border-b border-gray-200' : ''
            }`}
          >
            <span className="text-gray-500">{item.label}</span>
            <span className="text-gray-900">{item.value}</span>
          </div>
        ))}

        {/* Documents Section */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center py-4 border-t border-gray-200 gap-2">
          <span className="text-gray-500 min-w-[140px]">Documents</span>
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-4">
            {contractTemplate && (
              <a
                href={contractTemplate}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline text-sm flex items-center gap-1"
              >
                📄 Lease Agreement Template
              </a>
            )}
            {loanCondition && (
              <a
                href={loanCondition}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline text-sm flex items-center gap-1"
              >
                📄 Rental Terms Document
              </a>
            )}
            {!contractTemplate && !loanCondition && (
              <span className="text-gray-400 text-sm">No documents available</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductSpecification;
