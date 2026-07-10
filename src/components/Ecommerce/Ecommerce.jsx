import { useState, useEffect } from "react";
import { ShoppingBag, Package, Users, Search, MoreHorizontal, Star, TrendingUp, Plus, X, Eye, EyeOff } from "lucide-react";

const tabs = [
  { id: "products", label: "Products", icon: Package },
  { id: "orders", label: "Orders", icon: ShoppingBag },
  { id: "customers", label: "Customers", icon: Users },
];

const defaultProducts = [
  { id: 1, name: "MacBook Pro 16\"", category: "Laptops", price: "$2,399", stock: 45, rating: 4.8, sales: 1247, enabled: true },
  { id: 2, name: "iPhone 15 Pro", category: "Phones", price: "$1,199", stock: 120, rating: 4.9, sales: 2156, enabled: true },
  { id: 3, name: "AirPods Pro", category: "Audio", price: "$249", stock: 340, rating: 4.7, sales: 3842, enabled: true },
  { id: 4, name: "iPad Air", category: "Tablets", price: "$599", stock: 85, rating: 4.6, sales: 1583, enabled: true },
  { id: 5, name: "Apple Watch Ultra", category: "Wearables", price: "$799", stock: 62, rating: 4.8, sales: 891, enabled: true },
  { id: 6, name: "Magic Keyboard", category: "Accessories", price: "$299", stock: 200, rating: 4.3, sales: 567, enabled: true },
];

const customersData = [
  { id: 1, name: "John Smith", orders: 12, spent: "$15,480", lastOrder: "2 days ago", status: "vip" },
  { id: 2, name: "Sarah Johnson", orders: 8, spent: "$9,240", lastOrder: "1 week ago", status: "regular" },
  { id: 3, name: "Mike Wilson", orders: 23, spent: "$28,750", lastOrder: "Today", status: "vip" },
  { id: 4, name: "Emily Davis", orders: 5, spent: "$4,120", lastOrder: "3 days ago", status: "regular" },
  { id: 5, name: "Alex Brown", orders: 15, spent: "$18,930", lastOrder: "Yesterday", status: "vip" },
];

const categoryOptions = ["Laptops", "Phones", "Audio", "Wearables", "Tablets", "Accessories", "Displays", "Desktops"];

const getOrderStatus = (status) => {
  switch (status) {
    case "delivered": return "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400";
    case "shipped": return "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400";
    case "processing": return "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400";
    case "cancelled": return "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400";
    default: return "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400";
  }
};

const Ecommerce = ({ activeTab: propTab, onTabChange }) => {
  const [activeTab, setActiveTab] = useState(propTab || "products");
  const [showAddForm, setShowAddForm] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem("pm_admin_products");
    return saved ? JSON.parse(saved) : defaultProducts;
  });
  const [newProduct, setNewProduct] = useState({ name: "", category: "Laptops", price: "", stock: "", description: "", image: "" });

  useEffect(() => {
    if (propTab) setActiveTab(propTab);
  }, [propTab]);

  useEffect(() => {
    localStorage.setItem("pm_admin_products", JSON.stringify(products));
  }, [products]);

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    if (onTabChange) onTabChange(tabId);
  };

  const handleAddProduct = (e) => {
    e.preventDefault();
    const product = {
      id: Date.now(),
      name: newProduct.name,
      category: newProduct.category,
      price: `$${newProduct.price}`,
      priceNum: Number(newProduct.price),
      stock: Number(newProduct.stock),
      rating: 0,
      sales: 0,
      enabled: true,
      description: newProduct.description,
      image: newProduct.image,
      isNew: true,
    };
    setProducts((prev) => [product, ...prev]);
    setNewProduct({ name: "", category: "Laptops", price: "", stock: "", description: "", image: "" });
    setShowAddForm(false);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const toggleProduct = (id) => {
    setProducts((prev) => prev.map((p) => p.id === id ? { ...p, enabled: !p.enabled } : p));
  };

  const orders = JSON.parse(localStorage.getItem("pm_orders") || "[]");

  return (
    <div className="space-y-6">
      {/* Success Popup */}
      {showSuccess && (
        <div className="fixed top-6 right-6 z-[999] bg-emerald-500 text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3 animate-slideIn">
          <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center"><Package className="w-4 h-4" /></div>
          <div>
            <p className="text-sm font-semibold">Product Added Successfully!</p>
            <p className="text-xs text-white/70">It's now visible on the website</p>
          </div>
          <button onClick={() => setShowSuccess(false)} className="cursor-pointer ml-4 text-white/60 hover:text-white"><X className="w-4 h-4" /></button>
        </div>
      )}

      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white">E-commerce</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">Manage products, orders, and customers</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex space-x-2 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-xl p-1 border border-slate-200/50 dark:border-slate-700/50 w-fit">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button key={tab.id} onClick={() => handleTabChange(tab.id)}
              className={`cursor-pointer flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === tab.id ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg" : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"}`}>
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
              {tab.id === "orders" && orders.length > 0 && <span className="w-5 h-5 bg-red-500 text-white text-[10px] rounded-full flex items-center justify-center">{orders.length}</span>}
            </button>
          );
        })}
      </div>

      {/* ═══ PRODUCTS TAB ═══ */}
      {activeTab === "products" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="relative w-64">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input type="text" placeholder="Search products..." className="w-full pl-10 pr-4 py-2 bg-slate-100 dark:bg-slate-800 rounded-lg text-sm text-slate-800 dark:text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <button onClick={() => setShowAddForm(true)} className="cursor-pointer px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl text-sm font-medium hover:shadow-lg transition-all flex items-center gap-2">
              <Plus className="w-4 h-4" /> Add Product
            </button>
          </div>

          {/* Add Product Modal */}
          {showAddForm && (
            <>
              <div className="fixed inset-0 bg-black/30 z-[998]" onClick={() => setShowAddForm(false)}></div>
              <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg bg-white dark:bg-slate-900 rounded-2xl shadow-2xl z-[999] p-6 animate-scaleIn">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold text-slate-800 dark:text-white">Add New Product</h3>
                  <button onClick={() => setShowAddForm(false)} className="cursor-pointer p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"><X className="w-5 h-5 text-slate-400" /></button>
                </div>
                <form onSubmit={handleAddProduct} className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300 block mb-1">Product Name *</label>
                    <input type="text" required value={newProduct.name} onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                      placeholder="e.g. MacBook Pro 14"
                      className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-blue-500" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-slate-700 dark:text-slate-300 block mb-1">Category *</label>
                      <select value={newProduct.category} onChange={(e) => setNewProduct({...newProduct, category: e.target.value})}
                        className="cursor-pointer w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-blue-500">
                        {categoryOptions.map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-slate-700 dark:text-slate-300 block mb-1">Price ($) *</label>
                      <input type="number" required value={newProduct.price} onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
                        placeholder="999"
                        className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-blue-500" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-slate-700 dark:text-slate-300 block mb-1">Stock *</label>
                      <input type="number" required value={newProduct.stock} onChange={(e) => setNewProduct({...newProduct, stock: e.target.value})}
                        placeholder="50"
                        className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-blue-500" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-slate-700 dark:text-slate-300 block mb-1">Image URL</label>
                      <input type="text" value={newProduct.image} onChange={(e) => setNewProduct({...newProduct, image: e.target.value})}
                        placeholder="https://..."
                        className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-blue-500" />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300 block mb-1">Description</label>
                    <textarea rows="2" value={newProduct.description} onChange={(e) => setNewProduct({...newProduct, description: e.target.value})}
                      placeholder="Short product description..."
                      className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-blue-500 resize-none" />
                  </div>
                  <button type="submit" className="cursor-pointer w-full py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-medium hover:shadow-lg transition-all">
                    Add Product
                  </button>
                </form>
              </div>
            </>
          )}

          {/* Products Table */}
          <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-slate-700/50 overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200/50 dark:border-slate-700/50">
                  <th className="text-left p-4 text-sm font-semibold text-slate-600 dark:text-slate-400">Product</th>
                  <th className="text-left p-4 text-sm font-semibold text-slate-600 dark:text-slate-400">Price</th>
                  <th className="text-left p-4 text-sm font-semibold text-slate-600 dark:text-slate-400">Stock</th>
                  <th className="text-left p-4 text-sm font-semibold text-slate-600 dark:text-slate-400">Status</th>
                  <th className="text-left p-4 text-sm font-semibold text-slate-600 dark:text-slate-400">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id} className={`border-b border-slate-200/50 dark:border-slate-700/50 transition-colors ${!product.enabled ? "opacity-50" : "hover:bg-slate-50/50 dark:hover:bg-slate-800/50"}`}>
                    <td className="p-4">
                      <div>
                        <p className="text-sm font-medium text-slate-800 dark:text-white">{product.name}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">{product.category}{product.isNew && " • New"}</p>
                      </div>
                    </td>
                    <td className="p-4"><span className="text-sm font-semibold text-slate-800 dark:text-white">{product.price}</span></td>
                    <td className="p-4"><span className={`text-sm ${product.stock < 20 ? "text-red-500" : "text-slate-700 dark:text-slate-300"}`}>{product.stock} units</span></td>
                    <td className="p-4">
                      <span className={`text-xs font-medium px-2 py-1 rounded-full ${product.enabled ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400" : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"}`}>
                        {product.enabled ? "Active" : "Disabled"}
                      </span>
                    </td>
                    <td className="p-4">
                      <button onClick={() => toggleProduct(product.id)} className={`cursor-pointer p-2 rounded-lg transition-colors ${product.enabled ? "text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20" : "text-slate-400 hover:text-emerald-500 hover:bg-emerald-50 dark:hover:bg-emerald-900/20"}`}
                        title={product.enabled ? "Disable product" : "Enable product"}>
                        {product.enabled ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ═══ ORDERS TAB ═══ */}
      {activeTab === "orders" && (
        <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-slate-700/50 overflow-hidden">
          {orders.length === 0 ? (
            <div className="p-12 text-center">
              <ShoppingBag className="w-10 h-10 text-slate-300 mx-auto mb-3" />
              <p className="text-slate-500">No orders yet</p>
            </div>
          ) : (
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200/50 dark:border-slate-700/50">
                  <th className="text-left p-4 text-sm font-semibold text-slate-600 dark:text-slate-400">Order ID</th>
                  <th className="text-left p-4 text-sm font-semibold text-slate-600 dark:text-slate-400">Customer</th>
                  <th className="text-left p-4 text-sm font-semibold text-slate-600 dark:text-slate-400">Items</th>
                  <th className="text-left p-4 text-sm font-semibold text-slate-600 dark:text-slate-400">Total</th>
                  <th className="text-left p-4 text-sm font-semibold text-slate-600 dark:text-slate-400">Status</th>
                  <th className="text-left p-4 text-sm font-semibold text-slate-600 dark:text-slate-400">Date</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id} className="border-b border-slate-200/50 dark:border-slate-700/50 hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="p-4"><span className="text-sm font-medium text-blue-600">{order.id}</span></td>
                    <td className="p-4"><span className="text-sm text-slate-800 dark:text-white">{order.shipping?.name || "Customer"}</span></td>
                    <td className="p-4"><span className="text-sm text-slate-600 dark:text-slate-300">{order.items?.length || 0} items</span></td>
                    <td className="p-4"><span className="text-sm font-semibold text-slate-800 dark:text-white">${order.total?.toLocaleString()}</span></td>
                    <td className="p-4"><span className={`text-xs font-medium px-2 py-1 rounded-full capitalize ${getOrderStatus(order.status)}`}>{order.status}</span></td>
                    <td className="p-4"><span className="text-sm text-slate-500 dark:text-slate-400">{order.date}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {/* ═══ CUSTOMERS TAB ═══ */}
      {activeTab === "customers" && (
        <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-slate-700/50 overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200/50 dark:border-slate-700/50">
                <th className="text-left p-4 text-sm font-semibold text-slate-600 dark:text-slate-400">Customer</th>
                <th className="text-left p-4 text-sm font-semibold text-slate-600 dark:text-slate-400">Orders</th>
                <th className="text-left p-4 text-sm font-semibold text-slate-600 dark:text-slate-400">Total Spent</th>
                <th className="text-left p-4 text-sm font-semibold text-slate-600 dark:text-slate-400">Last Order</th>
                <th className="text-left p-4 text-sm font-semibold text-slate-600 dark:text-slate-400">Status</th>
              </tr>
            </thead>
            <tbody>
              {customersData.map((customer) => (
                <tr key={customer.id} className="border-b border-slate-200/50 dark:border-slate-700/50 hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors">
                  <td className="p-4"><span className="text-sm font-medium text-slate-800 dark:text-white">{customer.name}</span></td>
                  <td className="p-4"><span className="text-sm text-slate-600 dark:text-slate-300">{customer.orders}</span></td>
                  <td className="p-4"><span className="text-sm font-semibold text-slate-800 dark:text-white">{customer.spent}</span></td>
                  <td className="p-4"><span className="text-sm text-slate-500 dark:text-slate-400">{customer.lastOrder}</span></td>
                  <td className="p-4">
                    <span className={`text-xs font-medium px-2 py-1 rounded-full ${customer.status === "vip" ? "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400" : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400"}`}>{customer.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Ecommerce;
