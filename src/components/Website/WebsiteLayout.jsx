import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import CartDrawer from "./CartDrawer";
import Lenis from "lenis";

const WebsiteLayout = () => {
  const location = useLocation();
  const [loading, setLoading] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Lenis smooth scroll
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.1, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  // Scroll progress
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(h > 0 ? window.scrollY / h : 0);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Page transition
  useEffect(() => {
    setLoading(true);
    window.scrollTo(0, 0);
    const t = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(t);
  }, [location.pathname]);

  // Back to top
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen relative" style={{ background: "var(--bg)" }}>
      {/* Scroll Progress */}
      <div className="scroll-progress" style={{ transform: `scaleX(${scrollProgress})` }}></div>

      {/* Page Transition */}
      {loading && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center" style={{ background: "var(--bg)" }}>
          <div className="text-center">
            <div className="w-8 h-8 border-2 border-[#E5E5E5] border-t-[#E85D04] rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-xs tracking-[0.3em] uppercase text-[#6B7280]">Loading</p>
          </div>
        </div>
      )}

      <Navbar />
      <CartDrawer />
      <main className={`transition-opacity duration-500 ${loading ? "opacity-0" : "opacity-100"}`}>
        <Outlet />
      </main>
      <Footer />

      {/* Back to Top */}
      {showTop && (
        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="cursor-pointer fixed bottom-8 right-8 z-50 w-12 h-12 bg-white border border-[#E5E5E5] rounded-full flex items-center justify-center shadow-lg hover:bg-[#141414] hover:text-white hover:border-transparent transition-all duration-300">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2"><path d="M8 12V4M4 7l4-4 4 4"/></svg>
        </button>
      )}
    </div>
  );
};

export default WebsiteLayout;
