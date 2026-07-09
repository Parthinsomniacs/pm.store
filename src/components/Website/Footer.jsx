import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="border-t border-[#E5E5E5] bg-white">
    <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-16">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-14">
        <div className="col-span-2 md:col-span-1">
          <Link to="/" className="cursor-pointer text-lg font-semibold text-[#141414] tracking-tight">pm<span className="text-[#E85D04]">.</span>store</Link>
          <p className="text-sm text-[#6B7280] mt-4 leading-relaxed max-w-[240px]">Premium technology products for those who value quality and design.</p>
        </div>
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-[#141414] mb-4">Shop</h4>
          {["All Products", "Laptops", "Phones", "Audio", "Wearables"].map(l => (
            <Link key={l} to="/products" className="cursor-pointer block text-sm text-[#6B7280] mb-2.5 hover:text-[#141414] transition-colors">{l}</Link>
          ))}
        </div>
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-[#141414] mb-4">Company</h4>
          {[{l:"About",to:"/about"},{l:"Contact",to:"/contact"},{l:"Careers",to:"/"},{l:"Press",to:"/"}].map(x => (
            <Link key={x.l} to={x.to} className="cursor-pointer block text-sm text-[#6B7280] mb-2.5 hover:text-[#141414] transition-colors">{x.l}</Link>
          ))}
        </div>
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-[#141414] mb-4">Help</h4>
          {["Shipping","Returns","FAQ","Privacy"].map(l => (
            <span key={l} className="cursor-pointer block text-sm text-[#6B7280] mb-2.5 hover:text-[#141414] transition-colors">{l}</span>
          ))}
        </div>
      </div>
      <div className="pt-8 border-t border-[#E5E5E5] flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-[#6B7280]">&copy; 2024 PM Store. All rights reserved.</p>
        <div className="flex gap-6">
          {["Instagram","Twitter","LinkedIn"].map(s => (
            <span key={s} className="cursor-pointer text-xs text-[#6B7280] hover:text-[#141414] transition-colors">{s}</span>
          ))}
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
