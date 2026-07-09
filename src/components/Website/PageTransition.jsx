import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";

const PageTransition = () => {
  const location = useLocation();
  const [show, setShow] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setShow(true);
    setProgress(0);
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(() => setShow(false), 400);
          return 100;
        }
        return p + 5;
      });
    }, 20);
    return () => clearInterval(interval);
  }, [location.pathname]);

  if (!show) return null;

  return (
    <div className={`fixed inset-0 z-[9999] flex items-center justify-center transition-opacity duration-400 ${progress >= 100 ? "opacity-0 pointer-events-none" : "opacity-100"}`} style={{ background: "#F5F3F0" }}>
      {/* Decorative circles */}
      <div className="absolute top-1/3 left-1/3 w-64 h-64 rounded-full border border-[#1a1a2e]/5 animate-pulse"></div>
      <div className="absolute bottom-1/3 right-1/3 w-40 h-40 rounded-full border border-[#FF6B35]/10 animate-pulse"></div>

      <div className="text-center">
        <p className="font-heading text-lg tracking-[0.3em] uppercase text-[#1a1a2e] font-light mb-6">PM Store</p>
        <div className="w-32 h-[1px] bg-[#1a1a2e]/10 mx-auto overflow-hidden">
          <div className="h-full bg-[#1a1a2e] transition-all duration-100 ease-out" style={{ width: `${progress}%` }}></div>
        </div>
      </div>
    </div>
  );
};

export default PageTransition;
