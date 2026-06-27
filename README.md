# DoZone - Full-Stack Task Workspace

A full-stack, Notion-inspired task management workspace. This repository features a high-performance **Node.js + Express REST API backend** coupled with a clean, responsive **React + Vite single-page frontend**.

The application is structured to serve as a clean personal workflow dashboard, featuring dynamic filters, interactive task completions, and visual feedback micro-animations.

---

## 🏗️ System Architecture

The following diagram illustrates how the components communicate:

```mermaid
graph TD
    A[React Client] -->|HTTP REST requests| B[Express API Gateway]
    B -->|Routes & Middleware| C[Todo Controller]
    C -->|Reads/Writes| D[File System Data Store]
    A -->|State Hooks| E[useTodos State Engine]
    E -->|Triggers| F[Celebration Balloon System]
```

---

## 🌟 Features & Functionalities

### 1. Frontend Workspace (`todo-frontend/`)
- **Notion Design Language**: Implements clean, spacious layouts with soft border shadows, rounded cards, neutral typography (Inter), and maximum whitespace.
- **Theme Canvas**: A flat, solid white background (`#ffffff`) for a focused user workspace.
- **Pastel Color Accent Strips**: Cards display a 6px top colored strip representing task priority levels:
  - **High**: Soft Rose (`#ffe4e6`)
  - **Medium**: Soft Amber (`#fef3c7`)
  - **Low**: Sky Blue (`#e0f2fe`)
- **Direct Card Actions**: 
  - Standard checkbox toggle in the top-left.
  - Dedicated, highly clickable green **Mark Done** button badge in the bottom actions footer, enabling single-click completions from the main board.
- **Interactive Completion Celebrations**: Completing a task triggers rising, colorful balloons from the bottom of the screen. Clicking any floating balloon pops it with a custom particle burst animation.
- **Responsive Layout**: Fluid CSS design optimized to render across desktop screens, tablets, and mobile devices.
- **Search & Filters**:
  - Instant text filtering matching task titles and descriptions.
  - Category filters for completion status (All, Completed, Pending) and priority levels (Low, Medium, High).
  - Select sorting parameters (Newest first, Oldest first, Alphabetical A-Z).
  - Quick-reset indicator buttons.
- **Document Detail Pages**: Router configuration (`/todo?id=<todoId>`) to inspect dates (created/updated), description contents, and attributes in a dedicated table format.
- **Connection Error Banners**: Detects network or server outages and displays a warning banner with a "Retry Connection" handler.

### 2. Backend REST API (`todo-backend/`)
- **CRUD REST Endpoints**: Routes mapped to controller handlers for comprehensive task management.
- **File Persistence**: Persists task data to a JSON database file, retaining todos across server reboots.
- **Payload Validation**:
  - Validates required fields (e.g. `title` must be non-empty and `priority` must be one of: `Low`, `Medium`, `High`).
  - Validates IDs using standard UUID format checks.
- **CORS Support**: Cross-Origin Resource Sharing enabled, allowing direct frontend API calls from the client port (`http://localhost:5173`).
- **Morgan Logging**: Development logging middleware to record server-side request metrics.

---

## 🛠️ Technology Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | React 19, Vite, Tailwind CSS, React Router, Lucide React, Axios, React Hot Toast |
| **Backend** | Node.js, Express, Cors, Morgan, UUID |
| **Storage** | File-based JSON Persistence |

---

## 📁 Repository Directory Structure

```text
todo-app ziptrip/
├── README.md               # Main GitHub Project Documentation (Recruiter Landing)
├── todo-backend/           # RESTful Database Server
│   ├── data/               # Persistent database storage JSON files
│   ├── routes/             # Express routing mappings
│   ├── controllers/        # Payload verification & CRUD logic handlers
│   ├── services/           # File read/write utilities
│   ├── server.js           # Express main server mount
│   └── package.json        
└── todo-frontend/          # Notion-style Client Workspace
    ├── public/             
    ├── src/                
    │   ├── components/     # UI elements (Cards, Forms, Search/Filters, Confetti)
    │   ├── pages/          # List dashboard, details panel, 404 handler
    │   ├── hooks/          # useTodos state synchronization custom hook
    │   ├── services/       # Axios API client functions
    │   └── utils/          # Priorities, Colors, and API constants
    ├── tailwind.config.js  # Styling setups
    └── package.json        
```

---

## 💻 How to Run Locally

Follow these instructions to spin up the application on your computer:

### Step 1: Start the Backend Server
Open a terminal in the root directory:
```bash
# Navigate to the backend directory
cd todo-backend

# Install dependencies
npm install

# Run the backend (default port is http://localhost:5000)
npm start
```
*Note: For local development auto-reloads, you can run `npm run dev` to start nodemon.*

### Step 2: Start the Frontend Client
Open a second terminal window in the root directory:
```bash
# Navigate to the frontend directory
cd todo-frontend

# Install dependencies
npm install

# Start the Vite local server
npm run dev
```
Once initialized, open `http://localhost:5173` in your browser to interact with the workspace!

---

## 📝 API Endpoint Dictionary

All API requests are prefixed with `http://localhost:5000/api`.

| Method | Endpoint | Description | Request Body |
| :--- | :--- | :--- | :--- |
| **GET** | `/todos` | Fetch all todo items from the database | None |
| **GET** | `/todos/:id` | Fetch details of a single task by ID | None |
| **POST** | `/todos` | Create a new task in the workspace | `{ title, description, priority }` |
| **PUT** | `/todos/:id` | Update attributes of an existing task | `{ title, description, priority, completed }` |
| **DELETE**| `/todos/:id` | Permanently remove a task from the datastore | None |

---

## 📸 Application Screenshots

Here is the complete sequence of screenshots demonstrating all system features and client-server workflows.

### 1. Main Workspace Initial Load (`1.png`)
Description: The initial layout of the dashboard showing a clean state with empty todo tasks list. Includes search bar, status tabs, priority filters, sort selection, and "Add New Todo" buttons.
![Main Workspace Initial Load](Screenshots/1.png)

---

### 2. Create Todo Modal (`2.png`)
Description: Modal form popup layout overlay for adding a new todo item. Includes input boxes for Title and Description, priority selection badges (Low, Medium, High), and form action buttons.
![Create Todo Modal](Screenshots/2.png)

---

### 3. Creating a Low Priority Task (`3.png`)
Description: Filling out the creation form modal with details: Title ("Finish Homework"), Description ("Solve Maths problems."), and Priority ("Low").
![Creating a Low Priority Task](Screenshots/3.png)

---

### 4. Successful Task Creation (`4.png`)
Description: Dashboard showing the newly created Low priority task with a Sky Blue top accent stripe, matching "LOW" tag, and a green success confirmation toast at the bottom right.
![Successful Task Creation](Screenshots/4.png)

---

### 5. Creating a Medium Priority Task (`5.png`)
Description: Opening the creation modal again to fill details for a second task: Title ("Submit Assignment(JAVA)"), Description ("2 coding questions."), and Priority ("Medium").
![Creating a Medium Priority Task](Screenshots/5.png)

---

### 6. Two Tasks on Dashboard (`6.png`)
Description: Workspace showing two cards in the grid: "Submit Assignment(JAVA)" with a yellow Medium priority stripe and "Finish Homework" with a blue Low priority stripe.
![Two Tasks on Dashboard](Screenshots/6.png)

---

### 7. Creating a High Priority Task (`7.png`)
Description: Adding a third task: Title ("Study for OOPS test"), Description ("Module 1 & Module 2"), and Priority ("High").
![Creating a High Priority Task](Screenshots/7.png)

---

### 8. Three Tasks on Dashboard (`8.png`)
Description: Workspace list showing three tasks: High (rose top stripe), Medium (yellow top stripe), and Low (blue top stripe) priorities.
![Three Tasks on Dashboard](Screenshots/8.png)

---

### 9. Fully Populated Grid Dashboard (`9.png`)
Description: Complete list view display rendering six pending tasks of different priorities, proving grid layout wrapping and consistent formatting.
![Fully Populated Grid Dashboard](Screenshots/9.png)

---

### 10. Priority Filtering: Low Priority Tasks (`10.png`)
Description: Filtering the board by clicking the "Low" priority tag. Only "Finish Homework" is displayed, and a "Reset" filters button appears next to the sort select.
![Priority Filtering: Low Priority Tasks](Screenshots/10.png)

---

### 11. Priority Filtering: Medium Priority Tasks (`11.png`)
Description: Filtering the board by clicking the "Medium" priority tag. It displays the three tasks marked with Medium priority: "Design outline", "Create flashcards", and "Submit Assignment(JAVA)".
![Priority Filtering: Medium Priority Tasks](Screenshots/11.png)

---

### 12. Priority Filtering: High Priority Tasks (`12.png`)
Description: Filtering the board by clicking the "High" priority tag. It displays the two tasks marked with High priority: "Prepare the final draft..." and "Study for OOPS test".
![Priority Filtering: High Priority Tasks](Screenshots/12.png)

---

### 13. Sorting Dropdown Options (`13.png`)
Description: Opening the sort select dropdown menu displaying the available options: Newest, Oldest, and Alphabetical.
![Sorting Dropdown Options](Screenshots/13.png)

---

### 14. Sorted by Oldest First (`14.png`)
Description: Sorting active where tasks are ordered by creation date in ascending order (Oldest first), displaying "Finish Homework" first in the list.
![Sorted by Oldest First](Screenshots/14.png)

---

### 15. Sorted Alphabetically A-Z (`15.png`)
Description: Sorting active where tasks are ordered alphabetically by title, starting with "Create flashcards" and ending with "Submit Assignment(JAVA)".
![Sorted Alphabetically A-Z](Screenshots/15.png)

---

### 16. Completion Celebration Animation (`16.png`)
Description: Toggling a task to completed triggers a checklist checkbox checkmark, title strikethrough, bottom "Undo" button, success toast notification, and colorful floating balloons rising up the workspace.
![Completion Celebration Animation](Screenshots/16.png)

---

### 17. Multiple Completed Tasks Grid (`17.png`)
Description: Workspace displaying multiple completed items ("Prepare the final draft..." and "Finish Homework") side-by-side with pending tasks.
![Multiple Completed Tasks Grid](Screenshots/17.png)

---

### 18. Status Filtering: Completed Tasks (`18.png`)
Description: Selecting the "Completed" status tab filters the board to display only the two completed tasks, hiding all pending items.
![Status Filtering: Completed Tasks](Screenshots/18.png)

---

### 19. Status Filtering: Pending Tasks (`19.png`)
Description: Selecting the "Pending" status tab filters the board to display only the four pending tasks, hiding all completed items.
![Status Filtering: Pending Tasks](Screenshots/19.png)

---

### 20. Advanced Filtering: Completed & High Priority (`20.png`)
Description: Filtering by Status "Completed" and Priority "High" combines conditions to return only the single matching task: "Prepare the final draft...".
![Advanced Filtering: Completed & High Priority](Screenshots/20.png)

---

### 21. Empty State: Completed & Medium Priority (`21.png`)
Description: Fallback screen rendering with "No results found" illustration and "Clear Filters" trigger because no Completed tasks have Medium priority.
![Empty State: Completed & Medium Priority](Screenshots/21.png)

---

### 22. Advanced Filtering: Completed & Low Priority (`22.png`)
Description: Filtering by Status "Completed" and Priority "Low" returns the single matching completed low priority task: "Finish Homework".
![Advanced Filtering: Completed & Low Priority](Screenshots/22.png)

---

### 23. Empty State: Pending & Low Priority (`23.png`)
Description: Fallback screen rendering with "No results found" illustration because the single Low priority task has already been completed, leaving 0 pending low tasks.
![Empty State: Pending & Low Priority](Screenshots/23.png)

---

### 24. Advanced Filtering: Pending & Medium Priority (`24.png`)
Description: Filtering by Status "Pending" and Priority "Medium" returns the three matching pending medium priority tasks.
![Advanced Filtering: Pending & Medium Priority](Screenshots/24.png)

---

### 25. Advanced Filtering: Pending & High Priority (`25.png`)
Description: Filtering by Status "Pending" and Priority "High" returns the single matching pending high priority task: "Study for OOPS test".
![Advanced Filtering: Pending & High Priority](Screenshots/25.png)

---

### 26. Task Details Page Inspector (`26.png`)
Description: Inspecting task details on a separate sub-route page layout (`/todo?id=...`) showing title, checklist status ("Pending"), bold priority level ("MEDIUM"), and precise creation/modification timestamps.
![Task Details Page Inspector](Screenshots/26.png)

---

### 27. Editing Task Details (`27.png`)
Description: Open edit modal populated with current task properties. Modifying details: changing title to "Design outline and architecture", adding text to the description, and bumping priority to High.
![Editing Task Details](Screenshots/27.png)

---

### 28. Successful Task Edit Save (`28.png`)
Description: Redirection to dashboard with task successfully updated. Toast confirms "Todo updated successfully" at bottom-right, card color updates to High priority (rose stripe).
![Successful Task Edit Save](Screenshots/28.png)

---

### 29. Updated Task Details Inspection (`29.png`)
Description: Task detail inspector page updated to show the modified title, rose bold "HIGH" priority tag, updated description, and revised modification timestamp.
![Updated Task Details Inspection](Screenshots/29.png)

---

### 30. Delete Confirmation Dialog: Finish Homework (`30.png`)
Description: Safety confirmation modal requesting validation before deleting task "Finish Homework".
![Delete Confirmation Dialog: Finish Homework](Screenshots/30.png)

---

### 31. Delete Confirmation Dialog: Slide Task (`31.png`)
Description: Safety confirmation modal requesting validation before deleting task "Prepare the final draft or presentation slides".
![Delete Confirmation Dialog: Slide Task](Screenshots/31.png)

---

### 32. Successful Task Deletion (`32.png`)
Description: Main dashboard updated after deleting a task. Shows "Todo deleted successfully" toast confirmation, and task card is removed from the grid database.
![Successful Task Deletion](Screenshots/32.png)

---

### 33. Real-Time Instant Search Filtering (`33.png`)
Description: Text search filtering active for the word "study" (indicated by red border). It dynamically matches and highlights "study" inside the title "Study for OOPS test" and the description of "Create flashcards", filtering the display grid.
![Real-Time Instant Search Filtering](Screenshots/33.png)
