import React, { useState, useEffect } from 'react';
import { X, AlertCircle } from 'lucide-react';
import { PRIORITIES } from '../utils/constants';

const TodoForm = ({ isOpen, onClose, onSubmit, todo = null }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState(PRIORITIES.LOW);
  const [completed, setCompleted] = useState(false);
  const [validationError, setValidationError] = useState('');

  // Reset or fill form values
  useEffect(() => {
    if (todo) {
      setTitle(todo.title || '');
      setDescription(todo.description || '');
      setPriority(todo.priority || PRIORITIES.LOW);
      setCompleted(todo.completed || false);
    } else {
      setTitle('');
      setDescription('');
      setPriority(PRIORITIES.LOW);
      setCompleted(false);
    }
    setValidationError('');
  }, [todo, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setValidationError('Title is required');
      return;
    }
    
    onSubmit({
      title: title.trim(),
      description: description.trim(),
      priority,
      completed,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-[#37352f]/30 backdrop-blur-[2px] transition-opacity animate-fade-in"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative z-10 w-full max-w-md rounded-xl border border-[#37352f]/10 bg-white p-6 shadow-2xl animate-slide-up transition-colors duration-300">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#37352f]/10 pb-4">
          <h2 className="text-base font-semibold text-[#37352f]">
            {todo ? 'Edit Todo item' : 'Create new Todo item'}
          </h2>
          <button 
            onClick={onClose}
            className="rounded p-1 text-[#37352f]/45 hover:bg-[#37352f]/5 hover:text-[#37352f] transition-all"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          {validationError && (
            <div className="flex items-center gap-2 rounded-md bg-red-50 p-3 text-xs text-red-700 border border-red-100">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{validationError}</span>
            </div>
          )}

          {/* Title */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] font-semibold uppercase tracking-wider text-[#37352f]/50">
              Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="e.g. Design app database schema"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (e.target.value.trim()) setValidationError('');
              }}
              className="h-9 w-full rounded border border-[#37352f]/10 bg-white px-3 text-sm text-[#37352f] placeholder-[#37352f]/30 outline-none focus:border-[#37352f]/30 focus:ring-1 focus:ring-[#37352f]/10 transition-all"
              autoFocus
            />
          </div>

          {/* Description */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] font-semibold uppercase tracking-wider text-[#37352f]/50">
              Description
            </label>
            <textarea
              placeholder="e.g. Write out tables and relation structures for models..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="w-full rounded border border-[#37352f]/10 bg-white p-3 text-sm text-[#37352f] placeholder-[#37352f]/30 outline-none focus:border-[#37352f]/30 focus:ring-1 focus:ring-[#37352f]/10 transition-all resize-none"
            />
          </div>

          {/* Priority Options */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] font-semibold uppercase tracking-wider text-[#37352f]/50">
              Priority
            </label>
            <div className="grid grid-cols-3 gap-2">
              {Object.values(PRIORITIES).map((lvl) => {
                let activeStyle = '';
                if (priority === lvl) {
                  if (lvl === PRIORITIES.LOW) {
                    activeStyle = 'bg-blue-50 text-blue-700 border-blue-200 ring-2 ring-blue-500/10';
                  }
                  if (lvl === PRIORITIES.MEDIUM) {
                    activeStyle = 'bg-amber-50 text-amber-700 border-amber-200 ring-2 ring-amber-500/10';
                  }
                  if (lvl === PRIORITIES.HIGH) {
                    activeStyle = 'bg-red-50 text-red-700 border-red-200 ring-2 ring-red-500/10';
                  }
                } else {
                  activeStyle = 'border-[#37352f]/10 bg-white hover:bg-[#37352f]/5 text-[#37352f]/70';
                }

                return (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setPriority(lvl)}
                    className={`flex h-8 items-center justify-center rounded border text-xs font-medium transition-all ${activeStyle}`}
                  >
                    {lvl}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Completed Checkbox (only when editing) */}
          {todo && (
            <div className="flex items-center gap-2.5 py-1">
              <button
                type="button"
                onClick={() => setCompleted(!completed)}
                className={`flex h-4.5 w-4.5 items-center justify-center rounded border transition-all ${
                  completed
                    ? 'border-emerald-600 bg-emerald-600 text-white'
                    : 'border-[#37352f]/20 bg-white hover:border-[#37352f]/45 hover:bg-[#37352f]/5'
                }`}
              >
                {completed && (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={3}
                    stroke="currentColor"
                    className="h-3 w-3"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </button>
              <span className="text-xs font-medium text-[#37352f]/70">
                Mark as completed
              </span>
            </div>
          )}

          {/* Footer Actions */}
          <div className="flex items-center justify-end gap-2 border-t border-[#37352f]/10 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="h-9 rounded px-4 text-xs font-medium text-[#37352f]/60 hover:bg-[#37352f]/5 hover:text-[#37352f] transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="h-9 rounded bg-[#37352f] hover:bg-[#37352f]/90 text-white px-4 text-xs font-semibold shadow-sm transition-all focus:outline-none"
            >
              {todo ? 'Save Changes' : 'Create Todo'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TodoForm;
