# DoZone - Task Management Workspace (Frontend)

Welcome to the frontend repository for the **DoZone Task Management Workspace**. This is a clean, minimalist React + Vite application designed with inspiration from Notion's sleek layout patterns, built with custom state hooks, interactive animations, and a solid white light aesthetic.

It is designed to connect directly with the Node.js + Express backend REST API.

---

## 🚀 Features

- **Minimalist & Clean Design**: High whitespace layouts, rounded corners, soft shadows, and clean typography (Inter).
- **Theme Backdrop**: A flat, solid white workspace background optimized for readability and concentration.
- **Priority-coded Accents**: Todo cards feature a 6px pastel colored top accent strip that changes automatically based on priority (Rose for High, Amber for Medium, Sky Blue for Low).
- **Single-Click Completion**: Checkboxes at the top-left and dedicated green **Mark Done** button badges at the bottom of task cards.
- **Micro-interactions & Celebration**: Completing a task spawns floating pastel balloons that can be clicked to pop with particle bursts.
- **Filters & Sorting**:
  - Filter items by Completed Status (All, Completed, Pending).
  - Filter items by Priority levels (All, Low, Medium, High).
  - Sort items dynamically (Newest first, Oldest first, Alphabetical A-Z).
  - Reset filters dynamically.
- **Search Integration**: Instant keyword search filtering both titles and descriptions.
- **Details Inspection**: Route-based details panel (`/todo?id=<todoId>`) to inspect dates, priority variables, and full descriptions.
- **Modals & Dialogs**: Clean, slide-up modal forms for adding/editing tasks and confirmatory modals for deletions.

---

## 🛠️ Tech Stack

- **Framework**: [React](https://react.dev/) (v19) + [Vite](https://vitejs.dev/) (fast bundler and hot module replacement)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) (utility-first CSS)
- **Icons**: [Lucide React](https://lucide.dev/) (minimalist icon pack)
- **HTTP Gateway**: [Axios](https://axios-http.com/) (clean Promise-based API calls)
- **Routing**: [React Router](https://reactrouter.com/) (single-page navigation switcher)
- **Notifications**: [React Hot Toast](https://react-hot-toast.com/) (rich visual toasts for success/error events)

---

## 📁 Repository Structure

```text
src/
├── components/
│   ├── Celebration.jsx   # Balloon animation & pop particles
│   ├── DeleteModal.jsx   # Confirm delete dialog
│   ├── EmptyState.jsx    # Search/filter fallback illustration
│   ├── FilterBar.jsx     # Status, priority filters & sort selectors
│   ├── Loading.jsx       # Skeleton list cards
│   ├── Navbar.jsx        # Top header container (renders layout spacing)
│   ├── SearchBar.jsx     # Instant filtering search input
│   ├── TodoCard.jsx      # Task card with top accent stripe & actions
│   └── TodoForm.jsx      # Modal form for create / update
├── hooks/
│   └── useTodos.js       # CRUD and local state sync hook
├── pages/
│   ├── NotFound.jsx      # 404 block page
│   ├── TodoDetailsPage.jsx # Individual task properties details view
│   └── TodoListPage.jsx    # Primary workspace list dashboard
├── services/
│   └── todoApi.js        # Axios instance & REST endpoints wrapper
├── utils/
│   └── constants.js      # Priorities, Filters, Sort codes & Base URLs
├── App.jsx               # Navigation routes, layouts & Toast setup
└── main.jsx              # React mounting entry point
```

---

## 💻 Running Locally

Follow these steps to set up and run the frontend application on your local machine:

### Prerequisites

- **Node.js**: Ensure you have Node.js (v18 or higher recommended) installed. You can check your version using:
  ```bash
  node -v
  ```
- **Backend API**: The backend Express server must be running and listening at `http://localhost:5000/api`.

### Setup Steps

1. **Clone or Navigate to the Directory**:
   Open your terminal and navigate to the project directory:
   ```bash
   cd todo-frontend
   ```

2. **Install Dependencies**:
   Install all required npm packages:
   ```bash
   npm install
   ```

3. **Start the Development Server**:
   Launch the Vite local server:
   ```bash
   npm run dev
   ```

4. **Access the Application**:
   Once launched, Vite will print the local host address in your terminal (usually `http://localhost:5173`). Open this link in your browser to access the workspace.

---

## 📦 Build for Production

To create a production-ready bundle and preview it locally:

1. **Compile the Bundle**:
   ```bash
   npm run build
   ```
   This will create a `dist` directory containing optimized, minified HTML, CSS, and JS assets.

2. **Preview the Build**:
   ```bash
   npm run preview
   ```
   This starts a local static server hosting the compiled production app.
