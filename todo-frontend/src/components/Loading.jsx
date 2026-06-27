import React from 'react';

const Loading = () => {
  return (
    <div className="w-full space-y-6">
      {/* Searchbar Skeleton */}
      <div className="h-10 w-full animate-pulse rounded-lg bg-neutral-200/60" />
      
      {/* Filterbar Skeleton */}
      <div className="flex flex-col gap-3 rounded-lg border border-[#37352f]/5 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between animate-pulse">
        <div className="flex gap-2">
          <div className="h-6 w-16 rounded bg-neutral-200/60" />
          <div className="h-6 w-20 rounded bg-neutral-200/60" />
          <div className="h-6 w-16 rounded bg-neutral-200/60" />
        </div>
        <div className="h-6 w-28 rounded bg-neutral-200/60" />
      </div>

      {/* Grid List Skeleton */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div 
            key={i} 
            className="flex flex-col justify-between rounded-xl border border-[#37352f]/5 bg-white p-5 shadow-sm animate-pulse"
          >
            <div>
              {/* Card Header Skeleton */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5 w-3/4">
                  <div className="h-4.5 w-4.5 shrink-0 rounded bg-neutral-200/60" />
                  <div className="h-4 w-full rounded bg-neutral-200/60" />
                </div>
                <div className="h-4 w-12 rounded-full bg-neutral-200/60" />
              </div>
              
              {/* Card Description Skeleton */}
              <div className="mt-3.5 space-y-2 pl-7">
                <div className="h-3 w-full rounded bg-neutral-200/60" />
                <div className="h-3 w-5/6 rounded bg-neutral-200/60" />
              </div>
            </div>
            
            {/* Card Footer Skeleton */}
            <div className="mt-5 flex items-center justify-between border-t border-[#37352f]/5 pt-3.5 pl-7">
              <div className="h-3.5 w-24 rounded bg-neutral-200/60" />
              <div className="flex gap-1.5">
                <div className="h-6 w-6 rounded bg-neutral-200/60" />
                <div className="h-6 w-6 rounded bg-neutral-200/60" />
                <div className="h-6 w-6 rounded bg-neutral-200/60" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Loading;
