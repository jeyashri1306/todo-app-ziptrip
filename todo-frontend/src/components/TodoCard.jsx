import React from 'react';
import { Calendar, Eye, Edit2, Trash2, Check, RotateCcw } from 'lucide-react';

const TodoCard = ({ todo, onToggleComplete, onView, onEdit, onDelete }) => {
  const { id, title, description, completed, priority, createdAt } = todo;

  // Format date
  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  // Determine top stripe color (pastel, light mode only)
  let accentStripe = '';
  if (priority === 'High') {
    accentStripe = 'bg-[#ffe4e6] border-b border-rose-200/50';
  } else if (priority === 'Medium') {
    accentStripe = 'bg-[#fef3c7] border-b border-amber-200/50';
  } else {
    accentStripe = 'bg-[#e0f2fe] border-b border-sky-200/50';
  }

  return (
    <div 
      className={`group relative flex flex-col justify-between overflow-hidden rounded-xl border border-[#37352f]/10 bg-white pt-7 px-5 pb-5 shadow-sm transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-lg hover:border-[#37352f]/20 ${
        completed ? 'bg-emerald-50/10 border-emerald-200/30 shadow-none' : ''
      }`}
    >
      {/* Top Accent Stripe - Color strip at the top alone */}
      <div className={`absolute left-0 top-0 h-2 w-full ${accentStripe}`} />

      <div>
        {/* Header - Checkbox & Title & Priority */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            {/* Custom Checkbox */}
            <button
              onClick={() => onToggleComplete(id, completed, title, description, priority)}
              className={`mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded border transition-all ${
                completed
                  ? 'border-emerald-600 bg-emerald-600 text-white'
                  : 'border-[#37352f]/20 bg-white hover:border-[#37352f]/45 hover:bg-[#37352f]/5'
              }`}
              title={completed ? 'Mark as pending' : 'Mark as completed'}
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

            {/* Title */}
            <h3 
              onClick={() => onView(id)}
              className={`cursor-pointer text-sm font-semibold leading-snug text-[#37352f] transition-all hover:text-indigo-600 ${
                completed ? 'line-through text-[#37352f]/45 decoration-[#37352f]/30' : ''
              }`}
            >
              {title}
            </h3>
          </div>

          {/* Priority word only - Bold, Top Right */}
          <span className={`shrink-0 text-[10px] font-bold uppercase tracking-wider ${
            priority === 'High' ? 'text-rose-500' : priority === 'Medium' ? 'text-amber-500' : 'text-sky-500'
          }`}>
            {priority}
          </span>
        </div>

        {/* Description */}
        {description && (
          <p className={`mt-2.5 pl-7 text-xs text-[#37352f]/60 line-clamp-2 leading-relaxed ${completed ? 'text-[#37352f]/45' : ''}`}>
            {description}
          </p>
        )}
      </div>

      {/* Footer - Date & Action Buttons & Done Trigger */}
      <div className="mt-5 flex items-center justify-between border-t border-[#37352f]/5 pt-3.5 pl-7">
        <div className="flex items-center gap-1.5 text-[10px] text-[#37352f]/40">
          <Calendar className="h-3.5 w-3.5" />
          <span>{formatDate(createdAt)}</span>
        </div>

        <div className="flex items-center gap-2">
          {/* Easy Mark Done/Undo Button at the Bottom */}
          <button
            onClick={() => onToggleComplete(id, completed, title, description, priority)}
            className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-semibold shadow-sm transition-all duration-200 ${
              completed
                ? 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                : 'bg-emerald-600 text-white hover:bg-emerald-700 hover:shadow-emerald-600/20 hover:shadow-md'
            }`}
          >
            {completed ? (
              <>
                <RotateCcw className="h-3 w-3" />
                <span className="text-[10px]">Undo</span>
              </>
            ) : (
              <>
                <Check className="h-3 w-3" />
                <span className="text-[10px]">Mark Done</span>
              </>
            )}
          </button>

          {/* Navigation Action icons */}
          <div className="flex items-center gap-0.5">
            <button
              onClick={() => onView(id)}
              className="rounded p-1.5 text-[#37352f]/50 hover:bg-[#37352f]/5 hover:text-[#37352f] transition-colors"
              title="View details"
            >
              <Eye className="h-3.5 w-3.5" />
            </button>
            
            <button
              onClick={() => onEdit(todo)}
              className="rounded p-1.5 text-[#37352f]/50 hover:bg-[#37352f]/5 hover:text-[#37352f] transition-colors"
              title="Edit todo"
            >
              <Edit2 className="h-3.5 w-3.5" />
            </button>
            
            <button
              onClick={() => onDelete(id)}
              className="rounded p-1.5 text-red-500/70 hover:bg-red-50 hover:text-red-600 transition-colors"
              title="Delete todo"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TodoCard;
