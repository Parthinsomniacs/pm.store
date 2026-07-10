import { useState, useEffect } from 'react'
import Sidebar from "./components/Layout/Sidebar";
import Header from "./components/Layout/Header";
import Dashboard from './components/Dashboard/Dashboard';
import Analytics from './components/Analytics/Analytics';
import UsersPage from './components/Users/Users';
import Ecommerce from './components/Ecommerce/Ecommerce';
import Inventory from './components/Inventory/Inventory';
import Transactions from './components/Transactions/Transactions';
import Messages from './components/Messages/Messages';
import CalendarPage from './components/Calendar/CalendarPage';
import Reports from './components/Reports/Reports';
import Settings from './components/Settings/Settings';
import Login from './components/Auth/Login';

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem("isLoggedIn") === "true";
  });
  const [sideBarCollapsed, SetSidebarCollapsed] = useState(false);
  const [currentPage, SetCurrentPage] = useState("dashboard");
  const [subPage, setSubPage] = useState("overview");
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

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("user");
    setIsLoggedIn(false);
  };

  // Show Login if not authenticated
  if (!isLoggedIn) {
    return <Login onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <div className='min-h-screen bg-linear-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 transition-all duration-500'>
      <div className="flex h-screen overflow-hidden">
        <Sidebar collapsed={sideBarCollapsed}
          onToggle={() => SetSidebarCollapsed(!sideBarCollapsed)}
          currentPage={currentPage}
          onPageChange={SetCurrentPage}
          onSubPageChange={setSubPage}
        />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header sideBarCollapsed={sideBarCollapsed} onToggleSidebar={() => SetSidebarCollapsed(!sideBarCollapsed)} darkMode={darkMode} onToggleTheme={() => setDarkMode(!darkMode)} currentPage={currentPage} onPageChange={SetCurrentPage} onSubPageChange={setSubPage} onLogout={handleLogout} />
          <main className='flex-1 overflow-y-auto bg-transparent'>
            <div className="p-6 space-y-6">
              {currentPage === "dashboard" && <Dashboard />}
              {currentPage === "analytics" && <Analytics activeTab={subPage} onTabChange={setSubPage} />}
              {currentPage === "users" && <UsersPage activeTab={subPage} onTabChange={setSubPage} />}
              {currentPage === "ecommerce" && <Ecommerce activeTab={subPage} onTabChange={setSubPage} />}
              {currentPage === "inventory" && <Inventory />}
              {currentPage === "transactions" && <Transactions />}
              {currentPage === "messages" && <Messages />}
              {currentPage === "calendar" && <CalendarPage />}
              {currentPage === "reports" && <Reports />}
              {currentPage === "setings" && <Settings />}
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}

export default App
