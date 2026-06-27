/**
 * Service to handle file operations for storing and retrieving todos.
 * Uses async/await with fs/promises.
 */

const fs = require('fs').promises;
const path = require('path');

const FILE_PATH = path.join(__dirname, '../data/todos.json');

/**
 * Ensures the data directory and todos.json file exist.
 * If the file does not exist, it initializes it with an empty JSON array `[]`.
 */
const ensureFileExists = async () => {
  try {
    // Ensure the parent directory exists
    await fs.mkdir(path.dirname(FILE_PATH), { recursive: true });
    // Check if the file is accessible
    await fs.access(FILE_PATH);
  } catch (error) {
    if (error.code === 'ENOENT') {
      // File does not exist, initialize with an empty array
      await fs.writeFile(FILE_PATH, JSON.stringify([], null, 2), 'utf8');
    } else {
      throw error;
    }
  }
};

/**
 * Read todos from the JSON file.
 * 
 * @returns {Promise<Array>} List of todo items.
 */
const readTodos = async () => {
  await ensureFileExists();
  try {
    const data = await fs.readFile(FILE_PATH, 'utf8');
    // Handle empty file contents gracefully
    return JSON.parse(data || '[]');
  } catch (error) {
    console.error('Error reading todos file:', error);
    throw new Error('Database read error');
  }
};

/**
 * Write updated todos list back to the JSON file.
 * 
 * @param {Array} todos - The full list of todo items to save.
 * @returns {Promise<void>}
 */
const writeTodos = async (todos) => {
  await ensureFileExists();
  try {
    await fs.writeFile(FILE_PATH, JSON.stringify(todos, null, 2), 'utf8');
  } catch (error) {
    console.error('Error writing to todos file:', error);
    throw new Error('Database write error');
  }
};

module.exports = {
  readTodos,
  writeTodos
};
