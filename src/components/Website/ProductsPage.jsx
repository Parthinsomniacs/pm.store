import { useState, useEffect } from "react";
import { Search, Star, ShoppingBag, Heart, SlidersHorizontal } from "lucide-react";
import { useCart } from "./CartContext";
import { useSearchParams } from "react-router-dom";

const allProducts = [
  { id: 1, name: "MacBook Pro 16\"", price: 2399, displayPrice: "$2,399", rating: 4.8, reviews: 1247, image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&q=80", category: "Laptops", description: "M3 Max chip, 36GB RAM, 1TB SSD", badge: "Best Seller" },
  { id: 2, name: "iPhone 15 Pro", price: 1199, displayPrice: "$1,199", rating: 4.9, reviews: 2156, image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400&q=80", category: "Phones", description: "A17 Pro chip, 256GB, Titanium", badge: "New" },
  { id: 3, name: "AirPods Pro", price: 249, displayPrice: "$249", rating: 4.7, reviews: 3842, image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=400&q=80", category: "Audio", description: "Active Noise Cancellation, USB-C", badge: "-17%" },
  { id: 4, name: "Apple Watch Ultra", price: 799, displayPrice: "$799", rating: 4.8, reviews: 891, image: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=400&q=80", category: "Wearables", description: "49mm, Titanium, GPS + Cellular", badge: "Hot" },
  { id: 5, name: "iPad Air", price: 599, displayPrice: "$599", rating: 4.6, reviews: 1583, image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&q=80", category: "Tablets", description: "M2 chip, 10.9-inch, 64GB", badge: null },
  { id: 6, name: "Magic Keyboard", price: 299, displayPrice: "$299", rating: 4.3, reviews: 567, image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&q=80", category: "Accessories", description: "Touch ID, Numeric Keypad", badge: null },
  { id: 7, name: "Studio Display", price: 1599, displayPrice: "$1,599", rating: 4.5, reviews: 342, image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&q=80", category: "Displays", description: "27-inch 5K Retina, A13 Bionic", badge: "Premium" },
  { id: 8, name: "Mac Mini M2", price: 599, displayPrice: "$599", rating: 4.7, reviews: 780, image: "https://images.unsplash.com/photo-1624823183493-ed5832f48f18?w=400&q=80", category: "Desktops", description: "M2 chip, 8GB RAM, 256GB SSD", badge: null },
  { id: 9, name: "HomePod Mini", price: 99, displayPrice: "$99", rating: 4.4, reviews: 2100, image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&q=80", category: "Audio", description: "Full-range driver, Siri built-in", badge: "-23%" },
  { id: 10, name: "MacBook Air M2", price: 1199, displayPrice: "$1,199", rating: 4.8, reviews: 3200, image: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=400&q=80", category: "Laptops", description: "M2 chip, 8GB RAM, 256GB SSD", badge: "Popular" },
  { id: 11, name: "iPhone 15", price: 799, displayPrice: "$799", rating: 4.7, reviews: 4100, image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&q=80", category: "Phones", description: "A16 Bionic, 128GB, Dynamic Island", badge: null },
  { id: 12, name: "AirTag 4-Pack", price: 99, displayPrice: "$99", rating: 4.6, reviews: 4500, image: "https://images.unsplash.com/photo-1625480859498-17d2d tried7b0c?w=400&q=80", category: "Accessories", description: "Precision Finding", badge: null },
];

const categories = ["All", "Laptops", "Phones", "Audio", "Wearables", "Tablets", "Accessories", "Displays", "Desktops"];

const ProductsPage = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("popular");
  const { addToCart } = useCart();
  const [searchParams] = useSearchParams();

  // Read search from URL on load
  useEffect(() => {
    const q = searchParams.get("search");
    if (q) setSearchQuery(q);
  }, [searchParams]);

  // Merge admin-added products + filter disabled ones
  const adminProducts = JSON.parse(localStorage.getItem("pm_admin_products") || "[]");
  const adminNewProducts = adminProducts.filter(p => p.isNew && p.enabled).map(p => ({
    ...p, price: p.priceNum || Number(p.price?.replace("$", "")), displayPrice: p.price, rating: p.rating || 4.5, reviews: p.sales || 0, badge: "New",
  }));

  // Check which default products are disabled in admin
  const disabledNames = adminProducts.filter(p => !p.enabled).map(p => p.name);
  const enabledDefaults = allProducts.filter(p => !disabledNames.includes(p.name));

  const combinedProducts = [...adminNewProducts, ...enabledDefaults];

  let filtered = combinedProducts.filter((p) => {
    const matchCategory = selectedCategory === "All" || p.category === selectedCategory;
    const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  if (sortBy === "price-low") filtered.sort((a, b) => a.price - b.price);
  if (sortBy === "price-high") filtered.sort((a, b) => b.price - a.price);
  if (sortBy === "rating") filtered.sort((a, b) => b.rating - a.rating);

  return (
    <div className="min-h-screen pt-24" style={{ background: "var(--bg-primary)" }}>
      {/* Header */}
      <section className="py-16 text-center">
        <span className="text-sm font-semibold text-[#FF6B35] uppercase tracking-widest">Collection</span>
        <h1 className="font-heading text-4xl sm:text-5xl font-bold text-[#1a1a2e] mt-3">Our Products</h1>
        <p className="text-[#4a4a6a] mt-3 max-w-md mx-auto">Discover premium technology crafted for those who demand excellence</p>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        {/* Filters */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 mb-8 p-4 bg-white rounded-2xl border border-gray-100">
          <div className="relative w-full lg:w-80">
            <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="w-full pl-11 pr-4 py-3 bg-[#FAFAFA] border border-gray-100 rounded-xl text-sm text-[#1a1a2e] placeholder-gray-400 focus:outline-none focus:border-[#FF6B35] transition-colors" />
          </div>
          <div className="flex items-center space-x-3">
            <SlidersHorizontal className="w-4 h-4 text-gray-400" />
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-3 bg-[#FAFAFA] border border-gray-100 rounded-xl text-sm text-[#4a4a6a] focus:outline-none focus:border-[#FF6B35] cursor-pointer">
              <option value="popular">Most Popular</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((cat) => (
            <button key={cat} onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${selectedCategory === cat ? "bg-[#1a1a2e] text-white" : "bg-white border border-gray-200 text-[#4a4a6a] hover:border-[#FF6B35] hover:text-[#FF6B35]"}`}>
              {cat}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((product) => (
            <div key={product.id} className="group bg-white rounded-3xl p-5 border border-gray-100 hover-lift">
              {/* Top */}
              <div className="flex justify-between items-start mb-3">
                {product.badge ? <span className="px-3 py-1 text-[10px] font-bold uppercase bg-[#FFE8DD] text-[#FF6B35] rounded-full">{product.badge}</span> : <span></span>}
                <button className="p-2 text-gray-300 hover:text-[#FF6B35] transition-colors opacity-0 group-hover:opacity-100">
                  <Heart className="w-4 h-4" />
                </button>
              </div>
              {/* Image */}
              <div className="relative h-44 mb-4 overflow-hidden rounded-2xl bg-[#F8F8F8]">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" onError={(e) => { e.target.style.display = "none"; }} />
              </div>
              {/* Info */}
              <span className="text-xs font-medium text-[#7C3AED]">{product.category}</span>
              <h3 className="text-sm font-semibold text-[#1a1a2e] mt-1">{product.name}</h3>
              <p className="text-xs text-[#4a4a6a] mt-0.5">{product.description}</p>
              <div className="flex items-center space-x-1 mt-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={`w-3 h-3 ${i < Math.floor(product.rating) ? "text-amber-400 fill-amber-400" : "text-gray-200"}`} />
                ))}
                <span className="text-xs text-[#4a4a6a] ml-1">({product.reviews})</span>
              </div>
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-50">
                <span className="text-lg font-bold text-[#1a1a2e]">{product.displayPrice}</span>
                <button onClick={() => addToCart(product)} className="w-9 h-9 bg-[#1a1a2e] rounded-full flex items-center justify-center text-white hover:bg-[#FF6B35] transition-colors duration-300 cursor-pointer">
                  <ShoppingBag className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <p className="text-[#4a4a6a]">No products found</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductsPage;
