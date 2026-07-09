import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ShoppingBag, Star, Truck, Shield, RotateCcw, Headphones } from "lucide-react";
import { useCart } from "./CartContext";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const products = [
  { id:1, name:"MacBook Pro 16\"", price:2399, displayPrice:"$2,399", image:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80", category:"Laptops" },
  { id:2, name:"iPhone 15 Pro", price:1199, displayPrice:"$1,199", image:"https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&q=80", category:"Phones" },
  { id:3, name:"AirPods Pro", price:249, displayPrice:"$249", image:"https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=600&q=80", category:"Audio" },
  { id:4, name:"Apple Watch Ultra", price:799, displayPrice:"$799", image:"https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=600&q=80", category:"Wearables" },
];
const categories = [
  { name:"Laptops", image:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&q=80", count:"120+" },
  { name:"Phones", image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&q=80", count:"85+" },
  { name:"Audio", image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80", count:"60+" },
];
const reviews = [
  { name:"Sarah K.", text:"Incredible quality and fast delivery. My go-to tech store.", rating:5 },
  { name:"James M.", text:"Premium products at fair prices. Customer service is outstanding.", rating:5 },
  { name:"Emma L.", text:"Beautiful packaging, genuine products. Absolutely love it.", rating:5 },
];

const HomePage = () => {
  const { addToCart } = useCart();
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-h", { y:80, opacity:0, duration:1.2, delay:0.6, ease:"power4.out" });
      gsap.from(".hero-p", { y:30, opacity:0, duration:0.9, delay:1 });
      gsap.from(".hero-btn", { y:20, opacity:0, duration:0.8, delay:1.2 });

      gsap.utils.toArray(".gsap-up").forEach(el => {
        gsap.from(el, { scrollTrigger:{ trigger:el, start:"top 88%" }, y:50, opacity:0, duration:0.9, ease:"power3.out" });
      });
      gsap.utils.toArray(".gsap-stagger").forEach(container => {
        const items = container.querySelectorAll(".gsap-item");
        gsap.from(items, { scrollTrigger:{ trigger:container, start:"top 82%" }, y:40, opacity:0, duration:0.7, stagger:0.12, ease:"power2.out" });
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref}>
      {/* ══════ HERO ══════ */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <img src="https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=1600&q=80" alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60"></div>
        <div className="relative text-center px-6 max-w-3xl">
          <p className="hero-p text-[11px] tracking-[0.4em] uppercase text-white/60 mb-6">New Season 2024</p>
          <h1 className="hero-h font-serif text-[clamp(2.5rem,6vw,5rem)] text-white leading-[1.1] font-medium">
            Technology Designed<br />for <em className="italic text-[#E85D04]">Living</em>
          </h1>
          <p className="hero-p text-white/60 mt-6 text-base max-w-lg mx-auto leading-relaxed">
            A curated collection of premium tech — where innovation meets intentional design.
          </p>
          <div className="hero-btn flex flex-wrap justify-center gap-4 mt-10">
            <Link to="/products" className="cursor-pointer inline-flex items-center gap-2 px-8 py-4 bg-white text-[#141414] text-sm font-medium rounded-full hover:bg-[#E85D04] hover:text-white transition-all duration-400">
              Shop Collection <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/about" className="cursor-pointer inline-flex items-center gap-2 px-8 py-4 border border-white/30 text-white text-sm font-medium rounded-full hover:bg-white/10 transition-all duration-400">
              Our Story
            </Link>
          </div>
        </div>
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="text-[10px] tracking-[0.3em] uppercase text-white/40">Scroll</span>
          <div className="w-[1px] h-8 bg-white/20 relative overflow-hidden"><div className="w-full h-3 bg-white/60 absolute top-0 animate-[float_2s_ease-in-out_infinite]"></div></div>
        </div>
      </section>

      {/* ══════ FEATURES BAR ══════ */}
      <section className="border-b border-[#E5E5E5]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-6 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: Truck, text: "Free Shipping" },
            { icon: Shield, text: "Secure Payment" },
            { icon: RotateCcw, text: "Easy Returns" },
            { icon: Headphones, text: "24/7 Support" },
          ].map((f, i) => (
            <div key={i} className="flex items-center gap-3">
              <f.icon className="w-5 h-5 text-[#6B7280]" strokeWidth={1.5} />
              <span className="text-[13px] text-[#6B7280] font-medium">{f.text}</span>
            </div>
          ))}
        </div>
      </section>


      {/* ══════ CATEGORIES ══════ */}
      <section className="py-24 px-6 lg:px-10">
        <div className="max-w-[1400px] mx-auto">
          <div className="gsap-up flex items-end justify-between mb-12">
            <div>
              <p className="text-[11px] tracking-[0.3em] uppercase text-[#6B7280] mb-2">Browse</p>
              <h2 className="text-3xl sm:text-4xl font-semibold text-[#141414] tracking-tight">Shop by Category</h2>
            </div>
            <Link to="/products" className="cursor-pointer hidden sm:flex items-center gap-1 text-sm font-medium text-[#141414] hover:text-[#E85D04] transition-colors">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="gsap-stagger grid grid-cols-1 md:grid-cols-3 gap-5">
            {categories.map((cat, i) => (
              <Link to="/products" key={i} className="gsap-item cursor-pointer group relative h-[380px] rounded-2xl overflow-hidden">
                <img src={cat.image} alt={cat.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-6 left-6">
                  <p className="text-white/60 text-xs font-medium">{cat.count} Products</p>
                  <h3 className="text-white text-xl font-semibold mt-1">{cat.name}</h3>
                </div>
                <div className="absolute top-5 right-5 w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <ArrowRight className="w-4 h-4 text-white" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ══════ PRODUCTS ══════ */}
      <section className="py-24 px-6 lg:px-10" style={{ background: "var(--bg-alt)" }}>
        <div className="max-w-[1400px] mx-auto">
          <div className="gsap-up text-center mb-14">
            <p className="text-[11px] tracking-[0.3em] uppercase text-[#6B7280] mb-2">Curated</p>
            <h2 className="text-3xl sm:text-4xl font-semibold text-[#141414] tracking-tight">Best Sellers</h2>
          </div>
          <div className="gsap-stagger grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((p) => (
              <div key={p.id} className="gsap-item group bg-white rounded-2xl overflow-hidden border border-[#E5E5E5]/60 hover-lift cursor-pointer">
                <div className="relative aspect-[4/5] overflow-hidden bg-[#F3F2EF]">
                  <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-600" />
                  <button onClick={() => addToCart(p)}
                    className="cursor-pointer absolute bottom-4 left-4 right-4 py-3 bg-[#141414] text-white text-xs font-medium tracking-wide text-center rounded-full opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition-all duration-400 hover:bg-[#E85D04]">
                    Add to Bag
                  </button>
                </div>
                <div className="p-5">
                  <p className="text-[11px] text-[#6B7280] uppercase tracking-wider">{p.category}</p>
                  <h3 className="text-sm font-medium text-[#141414] mt-1">{p.name}</h3>
                  <p className="text-sm font-semibold text-[#141414] mt-2">{p.displayPrice}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="gsap-up text-center mt-12">
            <Link to="/products" className="cursor-pointer inline-flex items-center gap-2 px-7 py-3.5 border border-[#141414] text-[#141414] text-sm font-medium rounded-full hover:bg-[#141414] hover:text-white transition-all duration-300">
              View All Products <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ══════ PROMO BANNER ══════ */}
      <section className="py-24 px-6 lg:px-10">
        <div className="max-w-[1400px] mx-auto">
          <div className="gsap-up relative h-[400px] sm:h-[500px] rounded-3xl overflow-hidden">
            <img src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=1400&q=80" alt="Promo" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-[#141414]/60 flex items-center justify-center text-center px-6">
              <div>
                <p className="text-[11px] tracking-[0.3em] uppercase text-white/50 mb-4">Limited Time</p>
                <h2 className="font-serif text-3xl sm:text-5xl text-white font-medium leading-tight">The New MacBook<br />Pro Collection</h2>
                <Link to="/products" className="cursor-pointer inline-flex items-center gap-2 mt-8 px-8 py-4 bg-white text-[#141414] text-sm font-medium rounded-full hover:bg-[#E85D04] hover:text-white transition-all duration-400">
                  Explore <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════ STATS ══════ */}
      <section className="py-20 px-6 lg:px-10 border-y border-[#E5E5E5]">
        <div className="max-w-[1400px] mx-auto gsap-stagger grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value:"50K+", label:"Happy Customers" },
            { value:"500+", label:"Products" },
            { value:"30+", label:"Countries" },
            { value:"4.9", label:"Avg Rating" },
          ].map((s,i) => (
            <div key={i} className="gsap-item">
              <p className="text-3xl sm:text-4xl font-semibold text-[#141414]">{s.value}</p>
              <p className="text-xs text-[#6B7280] mt-2 tracking-wide">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ══════ TESTIMONIALS ══════ */}
      <section className="py-24 px-6 lg:px-10">
        <div className="max-w-[1400px] mx-auto">
          <div className="gsap-up text-center mb-14">
            <p className="text-[11px] tracking-[0.3em] uppercase text-[#6B7280] mb-2">Reviews</p>
            <h2 className="text-3xl sm:text-4xl font-semibold text-[#141414] tracking-tight">What People Say</h2>
          </div>
          <div className="gsap-stagger grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviews.map((r,i) => (
              <div key={i} className="gsap-item bg-white border border-[#E5E5E5]/60 rounded-2xl p-8 hover-lift">
                <div className="flex gap-0.5 mb-4">
                  {Array.from({length:r.rating}).map((_,j) => <Star key={j} className="w-4 h-4 text-amber-400 fill-amber-400" />)}
                </div>
                <p className="text-[15px] text-[#141414] leading-relaxed mb-6">"{r.text}"</p>
                <p className="text-sm font-medium text-[#141414]">{r.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════ NEWSLETTER ══════ */}
      <section className="py-24 px-6 lg:px-10" style={{ background: "var(--bg-alt)" }}>
        <div className="max-w-xl mx-auto text-center gsap-up">
          <p className="text-[11px] tracking-[0.3em] uppercase text-[#6B7280] mb-2">Stay Updated</p>
          <h2 className="text-2xl sm:text-3xl font-semibold text-[#141414] tracking-tight">Join Our Newsletter</h2>
          <p className="text-[#6B7280] mt-3 mb-8 text-sm">Get exclusive access to new arrivals, special offers, and insider updates.</p>
          <div className="flex gap-3 max-w-md mx-auto">
            <input type="email" placeholder="Your email" className="flex-1 px-5 py-3.5 border border-[#E5E5E5] rounded-full text-sm focus:outline-none focus:border-[#E85D04] bg-white transition-colors" />
            <button className="cursor-pointer px-7 py-3.5 bg-[#141414] text-white text-sm font-medium rounded-full hover:bg-[#E85D04] transition-colors duration-300">Subscribe</button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
