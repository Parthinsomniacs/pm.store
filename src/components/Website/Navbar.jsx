import { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, ShoppingBag, Search, User } from "lucide-react";
import { useCart } from "./CartContext";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { totalItems, setIsCartOpen } = useCart();
  const location = useLocation();
  const navigate = useNavigate();
  const searchRef = useRef(null);
  const isHome = location.pathname === "/";

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => { setOpen(false); setSearchOpen(false); setSearchQuery(""); }, [location]);

  // Close search on outside click
  useEffect(() => {
    const fn = (e) => { if (searchRef.current && !searchRef.current.contains(e.target)) setSearchOpen(false); };
    document.addEventListener("mousedown", fn);
    return () => document.removeEventListener("mousedown", fn);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery("");
    }
  };

  const links = [
    { to: "/", label: "Home" },
    { to: "/products", label: "Shop" },
    { to: "/orders", label: "Orders" },
    { to: "/about", label: "About" },
    { to: "/contact", label: "Contact" },
  ];

  const navBg = scrolled || !isHome ? "bg-white/90 backdrop-blur-xl border-b border-[#E5E5E5]/60" : "bg-transparent";
  const textColor = scrolled || !isHome ? "text-[#141414]" : "text-white";

  return (
    <header className={`fixed top-0 inset-x-0 z-[100] transition-all duration-500 ${navBg}`}>
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 flex items-center justify-between h-[72px]">
        {/* Logo */}
        <Link to="/" className={`cursor-pointer font-semibold text-lg tracking-tight ${textColor} transition-colors duration-500`}>
          pm<span className="text-[#E85D04]">.</span>store
        </Link>

        {/* Center Links */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <Link key={l.to} to={l.to}
              className={`cursor-pointer text-[13px] font-medium tracking-wide transition-colors duration-300 ${location.pathname === l.to ? "text-[#E85D04]" : `${textColor} hover:text-[#E85D04]`}`}>
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Right Icons */}
        <div className="flex items-center gap-4">
          <div className="relative" ref={searchRef}>
            <button onClick={() => setSearchOpen(!searchOpen)} className={`cursor-pointer hidden sm:block ${textColor} transition-colors duration-500 hover:text-[#E85D04]`}>
              <Search className="w-[18px] h-[18px]" strokeWidth={1.5} />
            </button>
            {searchOpen && (
              <form onSubmit={handleSearch} className="absolute top-full right-0 mt-3 w-72 animate-fadeIn">
                <div className="bg-white border border-[#E5E5E5] rounded-2xl shadow-xl overflow-hidden">
                  <div className="flex items-center px-4">
                    <Search className="w-4 h-4 text-[#6B7280] shrink-0" />
                    <input
                      type="text"
                      autoFocus
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search products..."
                      className="w-full px-3 py-3.5 text-sm text-[#141414] placeholder-[#6B7280] focus:outline-none"
                    />
                    {searchQuery && (
                      <button type="button" onClick={() => setSearchQuery("")} className="cursor-pointer text-[#6B7280] hover:text-[#141414]">
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                  <div className="border-t border-[#E5E5E5] px-4 py-2.5">
                    <p className="text-[10px] text-[#6B7280] uppercase tracking-wider">Press Enter to search</p>
                  </div>
                </div>
              </form>
            )}
          </div>
          <Link to="/admin" target="_blank" className={`cursor-pointer hidden sm:block ${textColor} transition-colors duration-500 hover:text-[#E85D04]`}>
            <User className="w-[18px] h-[18px]" strokeWidth={1.5} />
          </Link>
          <button onClick={() => setIsCartOpen(true)} className={`cursor-pointer relative ${textColor} transition-colors duration-500 hover:text-[#E85D04]`}>
            <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.5} />
            {totalItems > 0 && <span className="absolute -top-1 -right-2 w-4 h-4 bg-[#E85D04] text-white text-[9px] font-semibold rounded-full flex items-center justify-center">{totalItems}</span>}
          </button>
          <button onClick={() => setOpen(!open)} className={`cursor-pointer md:hidden ${textColor} transition-colors`}>
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile */}
      {open && (
        <div className="md:hidden bg-white border-t border-[#E5E5E5] px-6 py-6 animate-fadeIn">
          {links.map((l) => (
            <Link key={l.to} to={l.to} className="cursor-pointer block py-3 text-sm font-medium text-[#141414] hover:text-[#E85D04] transition-colors">{l.label}</Link>
          ))}
          <Link to="/admin" className="cursor-pointer block py-3 text-sm font-medium text-[#141414] hover:text-[#E85D04]">Admin</Link>
        </div>
      )}
    </header>
  );
};

export default Navbar;
