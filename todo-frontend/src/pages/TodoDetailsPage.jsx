import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Edit2, Trash2, Calendar, CheckSquare, Clock, Tag } from 'lucide-react';
import todoApi from '../services/todoApi';
import NotFound from './NotFound';
import TodoForm from '../components/TodoForm';
import DeleteModal from '../components/DeleteModal';
import toast from 'react-hot-toast';

const TodoDetailsPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const todoId = searchParams.get('id');

  const [todo, setTodo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  // Modal controls
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  // Fetch individual todo details
  const fetchTodoDetails = async () => {
    if (!todoId) {
      setNotFound(true);
      setLoading(false);
      return;
    }

    setLoading(true);
    setNotFound(false);
    try {
      const data = await todoApi.getTodo(todoId);
      setTodo(data);
    } catch (err) {
      console.error('Error fetching single todo:', err);
      setNotFound(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTodoDetails();
  }, [todoId]);

  // Actions
  const handleToggleComplete = async () => {
    if (!todo) return;
    try {
      const updated = await todoApi.updateTodo(todo.id, {
        title: todo.title,
        description: todo.description,
        priority: todo.priority,
        completed: !todo.completed,
      });
      setTodo(updated);
      toast.success(todo.completed ? 'Todo marked as pending' : 'Todo marked as completed');
    } catch (err) {
      console.error('Error toggling completion:', err);
      toast.error('Failed to update status.');
    }
  };

  const handleEditSubmit = async (formData) => {
    if (!todo) return;
    try {
      const updated = await todoApi.updateTodo(todo.id, formData);
      setTodo(updated);
      setIsEditOpen(false);
      toast.success('Todo updated successfully');
    } catch (err) {
      console.error('Error updating todo:', err);
      toast.error(err.response?.data?.message || 'Failed to update todo.');
    }
  };

  const handleDeleteConfirm = async () => {
    if (!todo) return;
    try {
      await todoApi.deleteTodo(todo.id);
      setIsDeleteOpen(false);
      toast.success('Todo deleted successfully');
      navigate('/');
    } catch (err) {
      console.error('Error deleting todo:', err);
      toast.error('Failed to delete todo.');
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return 'N/A';
    return new Date(dateStr).toLocaleString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading) {
    return (
      <div className="mx-auto flex min-h-[50vh] max-w-2xl items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-[#37352f]/20 border-t-[#37352f]" />
          <span className="text-xs text-[#37352f]/60 font-medium">Loading document page...</span>
        </div>
      </div>
    );
  }

  if (notFound || !todo) {
    return <NotFound />;
  }

  return (
    <main className="relative mx-auto w-full max-w-2xl px-4 py-8 sm:px-6 animate-fade-in transition-colors duration-300">
      
      {/* Back navigation */}
      <button
        onClick={() => navigate('/')}
        className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-[#37352f]/60 hover:bg-[#37352f]/5 hover:text-[#37352f] transition-all duration-150"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to workspace</span>
      </button>

      {/* Main page layout */}
      <article className="mt-6 rounded-xl border border-[#37352f]/10 bg-white p-6 sm:p-8 shadow-sm transition-colors duration-300">
        
        {/* Title */}
        <h1 className="text-2xl font-bold tracking-tight text-[#37352f] sm:text-3xl">
          {todo.title}
        </h1>

        {/* Notion property section */}
        <div className="mt-6 space-y-3.5 border-b border-[#37352f]/5 pb-6">
          
          {/* Status Property */}
          <div className="flex items-center text-xs">
            <span className="w-28 font-semibold text-[#37352f]/40 flex items-center gap-1.5">
              <CheckSquare className="h-3.5 w-3.5 text-[#37352f]/30" /> Status
            </span>
            <button
              onClick={handleToggleComplete}
              className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 font-semibold text-[11px] shadow-sm transition-all duration-200 ${
                todo.completed
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-100 hover:bg-emerald-100/50'
                  : 'bg-neutral-100 text-[#37352f]/70 border border-neutral-200 hover:bg-neutral-200/50'
              }`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${todo.completed ? 'bg-emerald-500' : 'bg-neutral-400'}`} />
              {todo.completed ? 'Completed' : 'Pending'}
            </button>
          </div>

          {/* Priority Property */}
          <div className="flex items-center text-xs">
            <span className="w-28 font-semibold text-[#37352f]/40 flex items-center gap-1.5">
              <Tag className="h-3.5 w-3.5 text-[#37352f]/30" /> Priority
            </span>
            <span className={`font-bold uppercase tracking-wider text-[11px] ${
              todo.priority === 'High' ? 'text-red-500' : todo.priority === 'Medium' ? 'text-amber-500' : 'text-blue-500'
            }`}>
              {todo.priority}
            </span>
          </div>

          {/* Created At Property */}
          <div className="flex items-center text-xs">
            <span className="w-28 font-semibold text-[#37352f]/40 flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-[#37352f]/30" /> Created At
            </span>
            <span className="text-[#37352f]/80 font-medium">
              {formatDate(todo.createdAt)}
            </span>
          </div>

          {/* Updated At Property */}
          <div className="flex items-center text-xs">
            <span className="w-28 font-semibold text-[#37352f]/40 flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#37352f]/30" /> Updated At
            </span>
            <span className="text-[#37352f]/80 font-medium">
              {formatDate(todo.updatedAt)}
            </span>
          </div>

        </div>

        {/* Description Block */}
        <div className="py-6">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#37352f]/40 mb-3">
            Description
          </h3>
          {todo.description ? (
            <p className="text-sm text-[#37352f]/80 leading-relaxed whitespace-pre-wrap">
              {todo.description}
            </p>
          ) : (
            <p className="text-xs text-[#37352f]/30 italic">
              No description details provided. Edit this item to add notes.
            </p>
          )}
        </div>

        {/* Action button row */}
        <div className="flex items-center justify-end gap-2 border-t border-[#37352f]/5 pt-6">
          <button
            onClick={() => setIsEditOpen(true)}
            className="inline-flex h-8 items-center gap-1.5 rounded border border-[#37352f]/10 bg-white px-3 text-xs font-medium text-[#37352f]/70 hover:bg-[#37352f]/5 hover:text-[#37352f] transition-all shadow-sm"
          >
            <Edit2 className="h-3.5 w-3.5" />
            <span>Edit details</span>
          </button>
          
          <button
            onClick={() => setIsDeleteOpen(true)}
            className="inline-flex h-8 items-center gap-1.5 rounded bg-red-50 border border-red-100 px-3 text-xs font-medium text-red-600 hover:bg-red-100 transition-all shadow-sm"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Delete item</span>
          </button>
        </div>

      </article>

      {/* Edit Form Modal */}
      <TodoForm
        isOpen={isEditOpen}
        onClose={() => setIsEditOpen(false)}
        onSubmit={handleEditSubmit}
        todo={todo}
      />

      {/* Delete Confirmation Modal */}
      <DeleteModal
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onConfirm={handleDeleteConfirm}
        title={todo.title}
      />
    </main>
  );
};

export default TodoDetailsPage;
