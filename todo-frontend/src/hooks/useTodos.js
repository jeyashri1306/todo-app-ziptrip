import { useState, useCallback } from 'react';
import todoApi from '../services/todoApi';
import toast from 'react-hot-toast';

export const useTodos = () => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchTodos = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await todoApi.getTodos();
      setTodos(data);
    } catch (err) {
      console.error('Error fetching todos:', err);
      const errMsg = err.response?.data?.message || err.message || 'Failed to fetch todos.';
      setError(errMsg);
      toast.error(errMsg);
    } finally {
      setLoading(false);
    }
  }, []);

  const addTodo = async (todoData) => {
    setLoading(true);
    try {
      const newTodo = await todoApi.createTodo(todoData);
      setTodos((prev) => [...prev, newTodo]);
      toast.success('Todo created successfully');
      return newTodo;
    } catch (err) {
      console.error('Error adding todo:', err);
      const errMsg = err.response?.data?.message || err.message || 'Failed to add todo.';
      toast.error(errMsg);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const editTodo = async (id, todoData) => {
    setLoading(true);
    try {
      const updated = await todoApi.updateTodo(id, todoData);
      setTodos((prev) => prev.map((todo) => (todo.id === id ? updated : todo)));
      toast.success('Todo updated successfully');
      return updated;
    } catch (err) {
      console.error('Error editing todo:', err);
      const errMsg = err.response?.data?.message || err.message || 'Failed to update todo.';
      toast.error(errMsg);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const toggleTodoComplete = async (id, completed, title, description, priority) => {
    try {
      const updated = await todoApi.updateTodo(id, {
        title,
        description,
        priority,
        completed: !completed,
      });
      setTodos((prev) => prev.map((todo) => (todo.id === id ? updated : todo)));
      toast.success(completed ? 'Todo marked as pending' : 'Todo marked as completed');
      return updated;
    } catch (err) {
      console.error('Error toggling todo completion:', err);
      const errMsg = err.response?.data?.message || err.message || 'Failed to update status.';
      toast.error(errMsg);
    }
  };

  const removeTodo = async (id) => {
    setLoading(true);
    try {
      await todoApi.deleteTodo(id);
      setTodos((prev) => prev.filter((todo) => todo.id !== id));
      toast.success('Todo deleted successfully');
    } catch (err) {
      console.error('Error deleting todo:', err);
      const errMsg = err.response?.data?.message || err.message || 'Failed to delete todo.';
      toast.error(errMsg);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    todos,
    loading,
    error,
    fetchTodos,
    addTodo,
    editTodo,
    toggleTodoComplete,
    removeTodo,
  };
};

export default useTodos;
