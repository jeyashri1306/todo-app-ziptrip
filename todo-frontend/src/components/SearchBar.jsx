import React from 'react';
import { Search, X } from 'lucide-react';

const SearchBar = ({ value, onChange }) => {
  return (
    <div className="relative flex w-full items-center rounded-lg border border-[#37352f]/10 bg-white shadow-sm transition-all duration-200 focus-within:border-[#37352f]/30 focus-within:ring-1 focus-within:ring-[#37352f]/15 focus-within:shadow-md">
      <div className="pointer-events-none absolute left-3 flex items-center text-[#37352f]/45">
        <Search className="h-4 w-4" />
      </div>
      
      <input
        type="text"
        placeholder="Search by title or description..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-10 w-full bg-transparent pl-10 pr-9 text-sm text-[#37352f] placeholder-[#37352f]/35 outline-none"
      />

      {value && (
        <button
          onClick={() => onChange('')}
          className="absolute right-2.5 flex h-5 w-5 items-center justify-center rounded-full text-[#37352f]/40 hover:bg-[#37352f]/5 hover:text-[#37352f] transition-colors"
          title="Clear search"
        >
          <X className="h-3 w-3" />
        </button>
      )}
    </div>
  );
};

export default SearchBar;
