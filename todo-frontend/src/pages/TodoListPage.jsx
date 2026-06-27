import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, LayoutGrid, AlertCircle } from 'lucide-react';
import useTodos from '../hooks/useTodos';
import SearchBar from '../components/SearchBar';
import FilterBar from '../components/FilterBar';
import TodoCard from '../components/TodoCard';
import TodoForm from '../components/TodoForm';
import DeleteModal from '../components/DeleteModal';
import Loading from '../components/Loading';
import EmptyState from '../components/EmptyState';
import Celebration from '../components/Celebration';
import { FILTERS, SORT_OPTIONS } from '../utils/constants';

const TodoListPage = () => {
  const navigate = useNavigate();

  // Custom hook containing state and actions
  const {
    todos,
    loading,
    error,
    fetchTodos,
    addTodo,
    editTodo,
    toggleTodoComplete,
    removeTodo,
  } = useTodos();

  // Filter, Search, and Sort state
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState(FILTERS.ALL);
  const [filterPriority, setFilterPriority] = useState('All');
  const [sortBy, setSortBy] = useState(SORT_OPTIONS.NEWEST);

  // Modal control states
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedTodo, setSelectedTodo] = useState(null); // Active todo for edit/delete

  // Celebration state
  const [celebrationTrigger, setCelebrationTrigger] = useState(0);

  // Initial fetch
  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  // Intercept completion toggle to launch balloon animation
  const handleToggleComplete = async (id, completed, title, description, priority) => {
    const willComplete = !completed;
    await toggleTodoComplete(id, completed, title, description, priority);
    if (willComplete) {
      setCelebrationTrigger((prev) => prev + 1);
    }
  };

  // Handle resetting filters
  const handleResetFilters = () => {
    setSearchQuery('');
    setFilterStatus(FILTERS.ALL);
    setFilterPriority('All');
    setSortBy(SORT_OPTIONS.NEWEST);
  };

  // Process filters, search, and sort in memory
  const processedTodos = useMemo(() => {
    let result = [...todos];

    // 1. Search Query filtering (title and description)
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (todo) =>
          todo.title.toLowerCase().includes(query) ||
          (todo.description && todo.description.toLowerCase().includes(query))
      );
    }

    // 2. Status filtering
    if (filterStatus === FILTERS.COMPLETED) {
      result = result.filter((todo) => todo.completed === true);
    } else if (filterStatus === FILTERS.PENDING) {
      result = result.filter((todo) => todo.completed === false);
    }

    // 3. Priority filtering
    if (filterPriority !== 'All') {
      result = result.filter((todo) => todo.priority === filterPriority);
    }

    // 4. Sorting
    result.sort((a, b) => {
      if (sortBy === SORT_OPTIONS.NEWEST) {
        return new Date(b.createdAt) - new Date(a.createdAt);
      }
      if (sortBy === SORT_OPTIONS.OLDEST) {
        return new Date(a.createdAt) - new Date(b.createdAt);
      }
      if (sortBy === SORT_OPTIONS.ALPHABETICAL) {
        return a.title.localeCompare(b.title);
      }
      return 0;
    });

    return result;
  }, [todos, searchQuery, filterStatus, filterPriority, sortBy]);

  // Add Action Handlers
  const handleOpenAddForm = () => {
    setSelectedTodo(null);
    setIsFormOpen(true);
  };

  const handleOpenEditForm = (todo) => {
    setSelectedTodo(todo);
    setIsFormOpen(true);
  };

  const handleFormSubmit = async (formData) => {
    try {
      if (selectedTodo) {
        await editTodo(selectedTodo.id, formData);
      } else {
        await addTodo(formData);
      }
      setIsFormOpen(false);
    } catch (err) {
      // Error handled by custom hook (toasts)
    }
  };

  const handleOpenDeleteConfirm = (id) => {
    const todo = todos.find((t) => t.id === id);
    setSelectedTodo(todo);
    setIsDeleteOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!selectedTodo) return;
    try {
      await removeTodo(selectedTodo.id);
      setIsDeleteOpen(false);
    } catch (err) {
      // Error handled by custom hook
    }
  };

  const handleCardView = (id) => {
    navigate(`/todo?id=${id}`);
  };

  // Determine empty states
  const hasActiveFilters = searchQuery !== '' || filterStatus !== FILTERS.ALL || filterPriority !== 'All';
  const showEmptyState = processedTodos.length === 0;

  return (
    <main className="relative mx-auto w-full max-w-5xl px-4 py-8 sm:px-6">
      
      {/* Celebration animation handler */}
      <Celebration trigger={celebrationTrigger} />

      {/* Header section */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-[#37352f]/5 pb-6 mb-6">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            <span className="text-gradient">Personal Workspace Hub</span>
          </h1>
          <p className="mt-2 text-xs text-[#37352f]/60 max-w-lg leading-relaxed">
            Manage your daily tasks, filter by priority levels, track progress, and sort items. All actions sync in real-time. Completion triggers a celebration!
          </p>
        </div>

        <button
          onClick={handleOpenAddForm}
          className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-[#37352f] hover:bg-[#37352f]/95 text-white px-4 text-xs font-semibold shadow-md shadow-indigo-600/10 hover:-translate-y-0.5 active:translate-y-0 transition-all shrink-0 self-start sm:self-auto focus:outline-none"
        >
          <Plus className="h-4 w-4" />
          <span>Add New Todo</span>
        </button>
      </div>

      {/* Main Content Area */}
      {error && !loading && (
        <div className="mb-6 flex items-start gap-3 rounded-lg bg-red-50 p-4 text-sm text-red-800 border border-red-100">
          <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
          <div>
            <h4 className="font-semibold text-red-900">Database Connection Failed</h4>
            <p className="mt-1 text-xs text-red-800/80 leading-relaxed">{error}</p>
            <button 
              onClick={fetchTodos}
              className="mt-3 rounded bg-red-100 hover:bg-red-200 px-3 py-1.5 text-xs font-semibold text-red-900 transition-colors"
            >
              Retry Connection
            </button>
          </div>
        </div>
      )}

      {loading && todos.length === 0 ? (
        <Loading />
      ) : (
        <div className="space-y-6">
          {/* Controls */}
          <div className="space-y-3">
            <SearchBar value={searchQuery} onChange={setSearchQuery} />
            <FilterBar
              filterStatus={filterStatus}
              setFilterStatus={setFilterStatus}
              filterPriority={filterPriority}
              setFilterPriority={setFilterPriority}
              sortBy={sortBy}
              setSortBy={setSortBy}
              onReset={handleResetFilters}
            />
          </div>

          {/* Cards Database List */}
          {showEmptyState ? (
            <EmptyState 
              isFilter={hasActiveFilters} 
              onActionClick={hasActiveFilters ? handleResetFilters : handleOpenAddForm} 
            />
          ) : (
            <div>
              {/* Category Count Info */}
              <div className="mb-3.5 flex items-center justify-between text-xs text-[#37352f]/45 font-medium">
                <span className="flex items-center gap-1.5">
                  <LayoutGrid className="h-3.5 w-3.5 text-[#37352f]/40" />
                  Showing {processedTodos.length} of {todos.length} items
                </span>
              </div>

              {/* Grid List */}
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {processedTodos.map((todo) => (
                  <TodoCard
                    key={todo.id}
                    todo={todo}
                    onToggleComplete={handleToggleComplete}
                    onView={handleCardView}
                    onEdit={handleOpenEditForm}
                    onDelete={handleOpenDeleteConfirm}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Add / Edit Form Modal */}
      <TodoForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleFormSubmit}
        todo={selectedTodo}
      />

      {/* Delete Confirmation Modal */}
      <DeleteModal
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onConfirm={handleDeleteConfirm}
        title={selectedTodo?.title || ''}
      />
      
    </main>
  );
};

export default TodoListPage;
