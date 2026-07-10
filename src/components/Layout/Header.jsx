import { useState, useRef, useEffect } from 'react'
import { Bell, ChevronDown, Filter, Menu, Moon, Plus, Search, Settings, Sun, User, LogOut, X } from 'lucide-react'
import hero from '../../assets/hero.png'

const pageTitles = {
  dashboard: { title: "Dashboard", subtitle: "Welcome back, Parth! Here's what's happening today" },
  analytics: { title: "Analytics", subtitle: "Track your website performance" },
  users: { title: "Users", subtitle: "Manage your team members" },
  ecommerce: { title: "E-commerce", subtitle: "Manage products and orders" },
  inventory: { title: "Inventory", subtitle: "Track stock levels" },
  transactions: { title: "Transactions", subtitle: "Monitor financial activity" },
  messages: { title: "Messages", subtitle: "Chat with your team" },
  calendar: { title: "Calendar", subtitle: "Manage your schedule" },
  reports: { title: "Reports", subtitle: "View generated reports" },
  setings: { title: "Settings", subtitle: "Manage your preferences" },
};

const searchablePages = [
  { id: "dashboard", label: "Dashboard" },
  { id: "analytics", label: "Analytics" },
  { id: "users", label: "Users" },
  { id: "ecommerce", label: "E-commerce" },
  { id: "inventory", label: "Inventory" },
  { id: "transactions", label: "Transactions" },
  { id: "messages", label: "Messages" },
  { id: "calendar", label: "Calendar" },
  { id: "reports", label: "Reports" },
  { id: "setings", label: "Settings" },
];

const Header = ({ onToggleSidebar, darkMode, onToggleTheme, currentPage, onPageChange, onSubPageChange, onLogout }) => {
  const pageInfo = pageTitles[currentPage] || pageTitles.dashboard;
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [showNewMenu, setShowNewMenu] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const searchRef = useRef(null);
  const newMenuRef = useRef(null);
  const profileRef = useRef(null);
  const notifRef = useRef(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClick = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) setShowSearch(false);
      if (newMenuRef.current && !newMenuRef.current.contains(e.target)) setShowNewMenu(false);
      if (profileRef.current && !profileRef.current.contains(e.target)) setShowProfileMenu(false);
      if (notifRef.current && !notifRef.current.contains(e.target)) setShowNotifications(false);
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const filteredPages = searchablePages.filter(p =>
    p.label.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Real orders from localStorage
  const realOrders = JSON.parse(localStorage.getItem("pm_orders") || "[]");
  const notifications = realOrders.slice(0, 5).map((order, i) => ({
    id: order.id,
    title: "New order received",
    desc: `${order.id} from ${order.shipping?.name || "Customer"} — $${order.total?.toLocaleString()}`,
    time: order.date || "Recently",
  }));
  const notifCount = realOrders.length;

  return (
    <div className='bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-200/50 dark:border-slate-700/50 px-6 py-4 relative z-50'>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button className='p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors'
            onClick={onToggleSidebar}
          >
            <Menu className='w-5 h-5' />
          </button>
          <div className="hidden md:block">
            <h1 className='text-2xl font-black text-slate-800 dark:text-white'>{pageInfo.title}</h1>
            <p className='text-sm text-slate-500 dark:text-slate-400'>{pageInfo.subtitle}</p>
          </div>
        </div>

        {/* Center - Search */}
        <div className="flex-1 max-w-md mx-8 relative" ref={searchRef}>
          <div className="relative">
            <Search className='w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400' />
            <input
              type="text"
              placeholder='Search pages...'
              value={searchQuery}
              onChange={(e) => { setSearchQuery(e.target.value); setShowSearch(true); }}
              onFocus={() => setShowSearch(true)}
              className='w-full pl-10 pr-10 py-2.5 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-800 dark:text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all'
            />
            {searchQuery && (
              <button onClick={() => { setSearchQuery(""); setShowSearch(false); }} className='absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-slate-600'>
                <X className='w-4 h-4' />
              </button>
            )}
          </div>
          {/* Search Results Dropdown */}
          {showSearch && searchQuery && (
            <div className="absolute top-full mt-2 w-full bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 shadow-xl z-[999] overflow-hidden">
              {filteredPages.length > 0 ? filteredPages.map((page) => (
                <button key={page.id} onClick={() => { onPageChange(page.id); setSearchQuery(""); setShowSearch(false); }}
                  className="w-full text-left px-4 py-3 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex items-center space-x-3">
                  <Search className="w-3 h-3 text-slate-400" />
                  <span>{page.label}</span>
                </button>
              )) : (
                <div className="px-4 py-3 text-sm text-slate-500">No results found</div>
              )}
            </div>
          )}
        </div>

        {/* Right */}
        <div className="flex items-center space-x-3">
          {/* Quick Action - +New */}
          <div className="relative" ref={newMenuRef}>
            <button onClick={() => setShowNewMenu(!showNewMenu)}
              className="hidden lg:flex items-center space-x-2 py-2 px-4 bg-linear-to-r from-blue-500 to-purple-600 text-white rounded-xl hover:shadow-lg hover:shadow-blue-500/25 transition-all">
              <Plus className='w-4 h-4' />
              <span className='text-sm font-medium'>New</span>
            </button>
            {showNewMenu && (
              <div className="absolute top-full right-0 mt-2 w-48 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 shadow-xl z-[999] overflow-hidden">
                <button onClick={() => { onPageChange("ecommerce"); setShowNewMenu(false); }} className="w-full text-left px-4 py-3 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">New Product</button>
                <button onClick={() => { onPageChange("users"); setShowNewMenu(false); }} className="w-full text-left px-4 py-3 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">New User</button>
                <button onClick={() => { onPageChange("calendar"); setShowNewMenu(false); }} className="w-full text-left px-4 py-3 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">New Event</button>
                <button onClick={() => { onPageChange("messages"); setShowNewMenu(false); }} className="w-full text-left px-4 py-3 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">New Message</button>
              </div>
            )}
          </div>

          {/* Theme Toggle */}
          <button className='p-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors'
            onClick={onToggleTheme}
          >
            {darkMode ? <Sun className='w-5 h-5' /> : <Moon className='w-5 h-5' />}
          </button>

          {/* Notifications */}
          <div className="relative" ref={notifRef}>
            <button onClick={() => setShowNotifications(!showNotifications)}
              className='relative p-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors'>
              <Bell className='w-5 h-5' />
              <span className='absolute -top-0.5 -right-0.5 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center'>{notifCount || 0}</span>
            </button>
            {showNotifications && (
              <div className="absolute top-full right-0 mt-2 w-80 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 shadow-xl z-[999] overflow-hidden">
                <div className="p-4 border-b border-slate-200 dark:border-slate-700">
                  <h4 className="text-sm font-bold text-slate-800 dark:text-white">Notifications</h4>
                </div>
                {notifications.map((n) => (
                  <div key={n.id} className="px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors border-b border-slate-100 dark:border-slate-800">
                    <p className="text-sm font-medium text-slate-800 dark:text-white">{n.title}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{n.desc}</p>
                    <p className="text-xs text-slate-400 mt-1">{n.time}</p>
                  </div>
                ))}
                <button onClick={() => { setShowNotifications(false); onPageChange("ecommerce"); if(onSubPageChange) onSubPageChange("orders"); }} className="cursor-pointer w-full p-3 text-sm text-blue-600 font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">View All Orders</button>
              </div>
            )}
          </div>

          {/* Settings */}
          <button onClick={() => onPageChange("setings")}
            className='p-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors'>
            <Settings className='w-5 h-5' />
          </button>

          {/* Profile */}
          <div className="relative" ref={profileRef}>
            <div onClick={() => setShowProfileMenu(!showProfileMenu)} className="flex items-center space-x-3 pl-3 border-l border-slate-200 dark:border-slate-700 cursor-pointer">
              <img src={hero} alt="user" className='w-9 h-9 rounded-full ring-2 ring-blue-500 object-cover object-top' />
              <div className="hidden md:block">
                <p className='text-sm font-medium text-slate-800 dark:text-white'>Parth Makwana</p>
                <p className='text-xs text-slate-500 dark:text-slate-400'>Administrator</p>
              </div>
              <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${showProfileMenu ? "rotate-180" : ""}`} />
            </div>
            {showProfileMenu && (
              <div className="absolute top-full right-0 mt-2 w-56 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 shadow-xl z-[999] overflow-hidden">
                <div className="p-4 border-b border-slate-200 dark:border-slate-700">
                  <p className="text-sm font-bold text-slate-800 dark:text-white">Parth Makwana</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">parth@example.com</p>
                </div>
                <button onClick={() => { onPageChange("setings"); setShowProfileMenu(false); }}
                  className="w-full text-left px-4 py-3 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex items-center space-x-3">
                  <User className="w-4 h-4" />
                  <span>My Profile</span>
                </button>
                <button onClick={() => { onPageChange("setings"); setShowProfileMenu(false); }}
                  className="w-full text-left px-4 py-3 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex items-center space-x-3">
                  <Settings className="w-4 h-4" />
                  <span>Settings</span>
                </button>
                <div className="border-t border-slate-200 dark:border-slate-700">
                  <button onClick={() => { setShowProfileMenu(false); onLogout(); }} className="w-full text-left px-4 py-3 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors flex items-center space-x-3">
                    <LogOut className="w-4 h-4" />
                    <span>Logout</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Header
