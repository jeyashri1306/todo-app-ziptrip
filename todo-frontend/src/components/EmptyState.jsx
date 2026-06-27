import React from 'react';
import { Inbox, FilterX, Plus } from 'lucide-react';

const EmptyState = ({ isFilter = false, onActionClick }) => {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#37352f]/20 bg-white p-8 text-center sm:p-12 transition-colors duration-300">
      {/* Icon Wrapper */}
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-neutral-50 text-[#37352f]/30 border border-[#37352f]/5">
        {isFilter ? (
          <FilterX className="h-6 w-6" />
        ) : (
          <Inbox className="h-6 w-6" />
        )}
      </div>

      {/* Heading & Text */}
      <h3 className="mt-4 text-sm font-semibold text-[#37352f]">
        {isFilter ? 'No results found' : 'No todo items yet'}
      </h3>
      <p className="mx-auto mt-1.5 max-w-xs text-xs text-[#37352f]/60 leading-relaxed">
        {isFilter 
          ? 'Try adjusting your search terms or filters to find what you are looking for.' 
          : 'Create your first task to get started on your workflow database.'
        }
      </p>

      {/* Button Action */}
      <div className="mt-6">
        <button
          onClick={onActionClick}
          className="inline-flex h-8 items-center gap-1.5 rounded bg-[#37352f] px-3.5 text-xs font-semibold text-white shadow-sm hover:bg-[#37352f]/90 transition-all focus:outline-none"
        >
          {isFilter ? (
            <span>Clear Filters</span>
          ) : (
            <>
              <Plus className="h-3.5 w-3.5" />
              <span>Add New Todo</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default EmptyState;
