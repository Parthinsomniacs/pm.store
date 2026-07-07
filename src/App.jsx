import React, { useState, useEffect } from 'react'
import Sidebar from "./components/Layout/Sidebar";
import Header from "./components/Layout/Header";
import Dashboard from './components/Dashboard/Dashboard';

const App = () => {

  const [sideBarCollapsed, SetSidebarCollapsed] = useState(false);
  const [currentPage, SetCurrentPage] = useState("dashboard");
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  return (
    <div className='min-h-screen bg-linear-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 transition-all duration-500'>
      <div className="flex h-screen overflow-hidden">
        <Sidebar collapsed={sideBarCollapsed}
          onToggle={() => SetSidebarCollapsed(!sideBarCollapsed)}
          currentPage={currentPage}
          onPageChange={SetCurrentPage}
        />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header sideBarCollapsed={sideBarCollapsed} onToggleSidebar={() => SetSidebarCollapsed(!sideBarCollapsed)} darkMode={darkMode} onToggleTheme={() => setDarkMode(!darkMode)} />
          <main className='felx-1 overflow-y-auto bg-transparent'>
            <div className="p-6 space-y-6">
              {currentPage === "dashboard" && <Dashboard />}
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}

export default App