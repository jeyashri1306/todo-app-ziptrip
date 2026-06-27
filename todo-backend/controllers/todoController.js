/**
 * Controller for managing todo operations.
 * Coordinates between routing, payload validation, file persistence, and responses.
 */

const { v4: uuidv4, validate: uuidValidate } = require('uuid');
const fileService = require('../services/fileService');
const { sendSuccess, sendError } = require('../utils/response');

/**
 * Get all todo items.
 * GET /api/todos
 */
const getTodos = async (req, res, next) => {
  try {
    const todos = await fileService.readTodos();
    return sendSuccess(res, 200, 'Todos fetched successfully', todos);
  } catch (error) {
    next(error);
  }
};

/**
 * Get a single todo item by ID.
 * GET /api/todos/:id
 */
const getTodoById = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Validate ID format
    if (!uuidValidate(id)) {
      return sendError(res, 400, 'Invalid ID format. Must be a valid UUID.');
    }

    const todos = await fileService.readTodos();
    const todo = todos.find(t => t.id === id);

    if (!todo) {
      return sendError(res, 404, 'Todo not found');
    }

    return sendSuccess(res, 200, 'Todo fetched successfully', todo);
  } catch (error) {
    next(error);
  }
};

/**
 * Create a new todo item.
 * POST /api/todos
 */
const createTodo = async (req, res, next) => {
  try {
    const { title, description, completed, priority } = req.body;

    // Validate required fields
    if (!title || typeof title !== 'string' || title.trim() === '') {
      return sendError(res, 400, 'Title is required');
    }

    // Validate priority
    if (!priority) {
      return sendError(res, 400, 'Priority is required');
    }

    const allowedPriorities = ['Low', 'Medium', 'High'];
    if (!allowedPriorities.includes(priority)) {
      return sendError(res, 400, 'Priority must be one of: Low, Medium, High');
    }

    // Process optional values
    const isCompleted = typeof completed === 'boolean' ? completed : false;
    const desc = typeof description === 'string' ? description.trim() : '';

    const newTodo = {
      id: uuidv4(),
      title: title.trim(),
      description: desc,
      completed: isCompleted,
      priority,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    const todos = await fileService.readTodos();
    todos.push(newTodo);
    await fileService.writeTodos(todos);

    return sendSuccess(res, 201, 'Todo created successfully', newTodo);
  } catch (error) {
    next(error);
  }
};

/**
 * Update an existing todo item.
 * PUT /api/todos/:id
 */
const updateTodo = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, description, completed, priority } = req.body;

    // Validate ID format
    if (!uuidValidate(id)) {
      return sendError(res, 400, 'Invalid ID format. Must be a valid UUID.');
    }

    const todos = await fileService.readTodos();
    const todoIndex = todos.findIndex(t => t.id === id);

    if (todoIndex === -1) {
      return sendError(res, 404, 'Todo not found');
    }

    const existingTodo = todos[todoIndex];

    // Validate Title if provided
    if (!title || typeof title !== 'string' || title.trim() === '') {
      return sendError(res, 400, 'Title is required');
    }

    // Validate Priority if provided
    if (!priority) {
      return sendError(res, 400, 'Priority is required');
    }

    const allowedPriorities = ['Low', 'Medium', 'High'];
    if (!allowedPriorities.includes(priority)) {
      return sendError(res, 400, 'Priority must be one of: Low, Medium, High');
    }

    // Process updates
    const isCompleted = typeof completed === 'boolean' ? completed : existingTodo.completed;
    const desc = typeof description === 'string' ? description.trim() : existingTodo.description;

    const updatedTodo = {
      ...existingTodo,
      title: title.trim(),
      description: desc,
      completed: isCompleted,
      priority,
      updatedAt: new Date().toISOString()
    };

    todos[todoIndex] = updatedTodo;
    await fileService.writeTodos(todos);

    return sendSuccess(res, 200, 'Todo updated successfully', updatedTodo);
  } catch (error) {
    next(error);
  }
};

/**
 * Delete a todo item.
 * DELETE /api/todos/:id
 */
const deleteTodo = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Validate ID format
    if (!uuidValidate(id)) {
      return sendError(res, 400, 'Invalid ID format. Must be a valid UUID.');
    }

    const todos = await fileService.readTodos();
    const todoIndex = todos.findIndex(t => t.id === id);

    if (todoIndex === -1) {
      return sendError(res, 404, 'Todo not found');
    }

    // Remove item
    todos.splice(todoIndex, 1);
    await fileService.writeTodos(todos);

    return sendSuccess(res, 200, 'Todo deleted successfully', {});
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getTodos,
  getTodoById,
  createTodo,
  updateTodo,
  deleteTodo
};
