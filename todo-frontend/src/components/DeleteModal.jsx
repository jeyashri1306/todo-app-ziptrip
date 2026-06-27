import React from 'react';
import { X, AlertTriangle } from 'lucide-react';

const DeleteModal = ({ isOpen, onClose, onConfirm, title = '' }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-[#37352f]/30 backdrop-blur-[2px] transition-opacity animate-fade-in"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative z-10 w-full max-w-sm rounded-xl border border-red-100 bg-white p-6 shadow-2xl animate-slide-up transition-colors duration-300">
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute right-4 top-4 rounded p-1 text-[#37352f]/45 hover:bg-[#37352f]/5 hover:text-[#37352f] transition-all"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Warning Icon */}
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-50 text-red-600 border border-red-100">
          <AlertTriangle className="h-5 w-5" />
        </div>

        {/* Content */}
        <div className="mt-4">
          <h3 className="text-sm font-semibold text-[#37352f]">
            Delete todo item
          </h3>
          <p className="mt-2 text-xs text-[#37352f]/60 leading-relaxed">
            Are you sure you want to permanently delete this todo? This action cannot be undone.
            {title && (
              <span className="block mt-1.5 font-medium text-[#37352f]/80 italic">
                "{title}"
              </span>
            )}
          </p>
        </div>

        {/* Footer Buttons */}
        <div className="mt-6 flex items-center justify-end gap-2 border-t border-[#37352f]/10 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="h-8 rounded px-3 text-xs font-medium text-[#37352f]/60 hover:bg-[#37352f]/5 hover:text-[#37352f] transition-all"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="h-8 rounded bg-red-600 px-3 text-xs font-medium text-white shadow-sm hover:bg-red-700 transition-all focus:outline-none"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteModal;
