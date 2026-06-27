/**
 * Router definitions for the Todo API endpoints.
 * Maps routes to their corresponding controller actions.
 */

const express = require('express');
const router = express.Router();
const todoController = require('../controllers/todoController');

// Routes mapping for /api/todos
router.get('/', todoController.getTodos);
router.get('/:id', todoController.getTodoById);
router.post('/', todoController.createTodo);
router.put('/:id', todoController.updateTodo);
router.delete('/:id', todoController.deleteTodo);

module.exports = router;
