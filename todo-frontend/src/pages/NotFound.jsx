import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FileQuestion, Home } from 'lucide-react';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center px-4 py-12 text-center animate-fade-in transition-colors duration-300">
      {/* Icon */}
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-neutral-50 text-[#37352f]/30 border border-[#37352f]/5 shadow-sm">
        <FileQuestion className="h-7 w-7" />
      </div>

      {/* Headings */}
      <h1 className="mt-6 text-xl font-bold text-[#37352f] tracking-tight sm:text-2xl">
        Page or Item Not Found
      </h1>
      
      <p className="mt-2 text-xs text-[#37352f]/60 leading-relaxed max-w-xs">
        The workspace document or todo task you are searching for does not exist, has been deleted, or the URL address is invalid.
      </p>

      {/* Action Button */}
      <div className="mt-8">
        <button
          onClick={() => navigate('/')}
          className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#37352f] px-4.5 text-xs font-semibold text-white shadow-sm hover:bg-[#37352f]/90 transition-all focus:outline-none"
        >
          <Home className="h-3.5 w-3.5" />
          <span>Return to Workspace</span>
        </button>
      </div>
    </div>
  );
};

export default NotFound;
