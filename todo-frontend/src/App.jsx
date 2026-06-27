import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar';
import TodoListPage from './pages/TodoListPage';
import TodoDetailsPage from './pages/TodoDetailsPage';
import NotFound from './pages/NotFound';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white text-[#37352f] flex flex-col">
        {/* Global navigation header (renders spacing/layout dividers) */}
        <Navbar />
        
        {/* Primary Page Layout Router */}
        <div className="flex-grow w-full">
          <Routes>
            <Route path="/" element={<TodoListPage />} />
            <Route path="/todo" element={<TodoDetailsPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>

        {/* React Hot Toast Notifications Setup */}
        <Toaster
          position="bottom-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: '#ffffff',
              color: '#37352f',
              fontSize: '12px',
              border: '1px solid rgba(55, 53, 47, 0.08)',
              borderRadius: '8px',
              boxShadow: '0 4px 12px rgba(55, 53, 47, 0.05)',
              padding: '8px 12px',
            },
            success: {
              iconTheme: {
                primary: '#059669',
                secondary: '#ffffff',
              },
            },
            error: {
              iconTheme: {
                primary: '#dc2626',
                secondary: '#ffffff',
              },
            },
          }}
        />
      </div>
    </Router>
  );
}

export default App;