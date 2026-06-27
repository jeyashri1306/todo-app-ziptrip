# Todo API Backend

A complete, production-ready RESTful Todo API built using Node.js and Express.js. This application uses a local JSON file for data persistence.

---

## Project Setup

### Prerequisites
- [Node.js](https://nodejs.org/) (v16+ recommended)
- npm (Node Package Manager)

### Installation
1. Clone or extract the project files into a folder named `todo-backend`.
2. Open your terminal in the `todo-backend` directory.
3. Install dependencies by running:
   ```bash
   npm install
   ```

### Run Commands

#### Start Server in Production Mode
```bash
npm start
```
Runs the server with standard `node server.js`.

#### Start Server in Development Mode (Nodemon)
```bash
npm run dev
```
Starts the server with `nodemon server.js` to automatically restart on code modifications.

---

## Folder Structure

```
todo-backend/
│
├── controllers/
│      todoController.js      # Contains CRUD operation logic and request validation
│
├── routes/
│      todoRoutes.js          # Defines routing paths mapping to controller actions
│
├── middleware/
│      errorHandler.js        # Global unhandled error handling middleware
│      notFound.js            # Middleware for 404 Route Not Found handling
│
├── services/
│      fileService.js         # Service handling file reads and writes with fs/promises
│
├── data/
│      todos.json             # Persistent storage file (JSON array)
│
├── utils/
│      response.js            # Reusable success and error API response formatting utilities
│
├── .env                      # Environment configurations (PORT)
├── .gitignore                # Git exclusion specifications
├── package.json              # Project metadata, dependencies, scripts
├── server.js                 # Entry point of the Express.js server
└── README.md                 # Project documentation
```

---

## API Documentation

### 1. Get All Todos
Returns a list of all existing todos.

* **URL**: `/api/todos`
* **Method**: `GET`
* **Headers**: `Content-Type: application/json`
* **Response Status**: `200 OK`

#### Example Response
```json
{
  "success": true,
  "message": "Todos fetched successfully",
  "data": [
    {
      "id": "e8a7bc40-ebc5-43fb-980b-e4453531bfa2",
      "title": "Complete Code Review",
      "description": "Review the pull requests for the backend system.",
      "completed": false,
      "priority": "High",
      "createdAt": "2026-06-27T12:00:00.000Z",
      "updatedAt": "2026-06-27T12:00:00.000Z"
    }
  ]
}
```

---

### 2. Create Todo
Creates a new todo item.

* **URL**: `/api/todos`
* **Method**: `POST`
* **Headers**: `Content-Type: application/json`
* **Body Parameters**:
  * `title` (string, **Required**) - Title of the todo. Must be non-empty.
  * `description` (string, **Optional**) - Descriptive summary of the todo.
  * `completed` (boolean, **Optional**, Defaults to `false`) - Completion status.
  * `priority` (string, **Required**) - Urgency level. Must be one of: `Low`, `Medium`, `High`.
* **Response Status**: `201 Created`

#### Example Request Body
```json
{
  "title": "Write Unit Tests",
  "description": "Add testing suites for controller routes.",
  "priority": "Medium"
}
```

#### Example Success Response
```json
{
  "success": true,
  "message": "Todo created successfully",
  "data": {
    "id": "6c813589-9a2c-4735-a1bb-cf7752e50529",
    "title": "Write Unit Tests",
    "description": "Add testing suites for controller routes.",
    "completed": false,
    "priority": "Medium",
    "createdAt": "2026-06-27T12:05:00.000Z",
    "updatedAt": "2026-06-27T12:05:00.000Z"
  }
}
```

#### Example Validation Error Response (400 Bad Request)
```json
{
  "success": false,
  "message": "Priority must be one of: Low, Medium, High"
}
```

---

### 3. Get Single Todo by ID
Retrieves details of a specific todo item by its UUID.

* **URL**: `/api/todos/:id`
* **Method**: `GET`
* **Headers**: `Content-Type: application/json`
* **URL Params**: `id` - Must be a valid UUID.
* **Response Status**: `200 OK`

#### Example Success Response
```json
{
  "success": true,
  "message": "Todo fetched successfully",
  "data": {
    "id": "6c813589-9a2c-4735-a1bb-cf7752e50529",
    "title": "Write Unit Tests",
    "description": "Add testing suites for controller routes.",
    "completed": false,
    "priority": "Medium",
    "createdAt": "2026-06-27T12:05:00.000Z",
    "updatedAt": "2026-06-27T12:05:00.000Z"
  }
}
```

#### Example Error Response (404 Not Found)
```json
{
  "success": false,
  "message": "Todo not found"
}
```

#### Example Error Response (400 Bad Request)
```json
{
  "success": false,
  "message": "Invalid ID format. Must be a valid UUID."
}
```

---

### 4. Update Todo
Updates an existing todo item by ID.

* **URL**: `/api/todos/:id`
* **Method**: `PUT`
* **Headers**: `Content-Type: application/json`
* **URL Params**: `id` - Must be a valid UUID.
* **Body Parameters**: Same as POST (`title` and `priority` are required; validation rules apply).
* **Response Status**: `200 OK`

#### Example Request Body
```json
{
  "title": "Write and Execute Unit Tests",
  "description": "Run and execute testing suites for controller routes.",
  "completed": true,
  "priority": "High"
}
```

#### Example Success Response
```json
{
  "success": true,
  "message": "Todo updated successfully",
  "data": {
    "id": "6c813589-9a2c-4735-a1bb-cf7752e50529",
    "title": "Write and Execute Unit Tests",
    "description": "Run and execute testing suites for controller routes.",
    "completed": true,
    "priority": "High",
    "createdAt": "2026-06-27T12:05:00.000Z",
    "updatedAt": "2026-06-27T12:10:00.000Z"
  }
}
```

#### Example Error Response (404 Not Found)
```json
{
  "success": false,
  "message": "Todo not found"
}
```

---

### 5. Delete Todo
Deletes a todo item by ID.

* **URL**: `/api/todos/:id`
* **Method**: `DELETE`
* **Headers**: `Content-Type: application/json`
* **URL Params**: `id` - Must be a valid UUID.
* **Response Status**: `200 OK`

#### Example Success Response
```json
{
  "success": true,
  "message": "Todo deleted successfully",
  "data": {}
}
```

#### Example Error Response (404 Not Found)
```json
{
  "success": false,
  "message": "Todo not found"
}
```
