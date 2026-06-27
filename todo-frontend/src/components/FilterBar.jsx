import React from 'react';
import { FILTERS, PRIORITIES, SORT_OPTIONS } from '../utils/constants';
import { Filter, ArrowUpDown, RefreshCw } from 'lucide-react';

const FilterBar = ({
  filterStatus,
  setFilterStatus,
  filterPriority,
  setFilterPriority,
  sortBy,
  setSortBy,
  onReset
}) => {
  return (
    <div className="flex flex-col gap-3.5 rounded-lg border border-[#37352f]/10 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between transition-colors duration-300">
      
      {/* Filters Group */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        {/* Status Filter */}
        <div className="flex flex-col gap-1">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-[#37352f]/40 flex items-center gap-1">
            <Filter className="h-2.5 w-2.5" /> Status
          </span>
          <div className="flex gap-1">
            {Object.values(FILTERS).map((status) => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`rounded px-2.5 py-1 text-xs font-medium transition-all duration-150 ${
                  filterStatus === status
                    ? 'bg-[#37352f]/10 text-[#37352f]'
                    : 'text-[#37352f]/60 hover:bg-[#37352f]/5 hover:text-[#37352f]'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        {/* Divider for screens larger than mobile */}
        <div className="hidden h-8 w-px bg-[#37352f]/10 sm:block" />

        {/* Priority Filter */}
        <div className="flex flex-col gap-1">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-[#37352f]/40">Priority</span>
          <div className="flex gap-1">
            <button
              onClick={() => setFilterPriority('All')}
              className={`rounded px-2.5 py-1 text-xs font-medium transition-all duration-150 ${
                filterPriority === 'All'
                  ? 'bg-[#37352f]/10 text-[#37352f]'
                  : 'text-[#37352f]/60 hover:bg-[#37352f]/5 hover:text-[#37352f]'
              }`}
            >
              All
            </button>
            {Object.values(PRIORITIES).map((priority) => (
              <button
                key={priority}
                onClick={() => setFilterPriority(priority)}
                className={`rounded px-2.5 py-1 text-xs font-medium transition-all duration-150 ${
                  filterPriority === priority
                    ? 'bg-[#37352f]/10 text-[#37352f]'
                    : 'text-[#37352f]/60 hover:bg-[#37352f]/5 hover:text-[#37352f]'
                }`}
              >
                {priority}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Sorting & Utilities Group */}
      <div className="flex items-end gap-2.5 sm:items-center">
        {/* Sort Select */}
        <div className="flex w-full flex-col gap-1 sm:w-auto">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-[#37352f]/40 flex items-center gap-1">
            <ArrowUpDown className="h-2.5 w-2.5" /> Sort By
          </span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="h-7 rounded border border-[#37352f]/10 bg-white px-2 text-xs font-medium text-[#37352f]/80 shadow-sm outline-none hover:bg-[#37352f]/5 hover:text-[#37352f] transition-all cursor-pointer"
          >
            {Object.values(SORT_OPTIONS).map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        {/* Clear Filters Button */}
        {(filterStatus !== FILTERS.ALL || filterPriority !== 'All' || sortBy !== SORT_OPTIONS.NEWEST) && (
          <button
            onClick={onReset}
            className="flex h-7 items-center justify-center gap-1 rounded border border-dashed border-[#37352f]/20 px-2 py-1 text-xs text-[#37352f]/60 hover:border-[#37352f]/40 hover:bg-[#37352f]/5 hover:text-[#37352f] transition-all duration-150"
            title="Reset active filters"
          >
            <RefreshCw className="h-3 w-3" />
            <span className="hidden sm:inline">Reset</span>
          </button>
        )}
      </div>

    </div>
  );
};

export default FilterBar;
