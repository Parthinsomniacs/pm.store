import { useState, useEffect } from "react";
import {
  ShoppingBag,
  Package,
  Users,
  Search,
  MoreHorizontal,
  Star,
  TrendingUp,
} from "lucide-react";

const tabs = [
  { id: "products", label: "Products", icon: Package },
  { id: "orders", label: "Orders", icon: ShoppingBag },
  { id: "customers", label: "Customers", icon: Users },
];

const productsData = [
  { id: 1, name: "MacBook Pro 16\"", category: "Laptops", price: "$2,399", stock: 45, rating: 4.8, sales: 1247 },
  { id: 2, name: "iPhone 15 Pro", category: "Phones", price: "$1,199", stock: 120, rating: 4.9, sales: 2156 },
  { id: 3, name: "AirPods Pro", category: "Audio", price: "$249", stock: 340, rating: 4.7, sales: 3842 },
  { id: 4, name: "iPad Air", category: "Tablets", price: "$599", stock: 85, rating: 4.6, sales: 1583 },
  { id: 5, name: "Apple Watch Ultra", category: "Wearables", price: "$799", stock: 62, rating: 4.8, sales: 891 },
  { id: 6, name: "Magic Keyboard", category: "Accessories", price: "$299", stock: 200, rating: 4.3, sales: 567 },
];

const ordersData = [
  { id: "#ORD-3847", customer: "John Smith", products: 3, total: "$4,299", status: "delivered", date: "2024-01-15" },
  { id: "#ORD-3848", customer: "Sarah Johnson", products: 1, total: "$1,199", status: "shipped", date: "2024-01-15" },
  { id: "#ORD-3849", customer: "Mike Wilson", products: 2, total: "$548", status: "processing", date: "2024-01-14" },
  { id: "#ORD-3850", customer: "Emily Davis", products: 1, total: "$599", status: "cancelled", date: "2024-01-14" },
  { id: "#ORD-3851", customer: "Alex Brown", products: 4, total: "$3,246", status: "delivered", date: "2024-01-13" },
  { id: "#ORD-3852", customer: "Lisa Chen", products: 2, total: "$1,498", status: "shipped", date: "2024-01-13" },
];

const customersData = [
  { id: 1, name: "John Smith", orders: 12, spent: "$15,480", lastOrder: "2 days ago", status: "vip" },
  { id: 2, name: "Sarah Johnson", orders: 8, spent: "$9,240", lastOrder: "1 week ago", status: "regular" },
  { id: 3, name: "Mike Wilson", orders: 23, spent: "$28,750", lastOrder: "Today", status: "vip" },
  { id: 4, name: "Emily Davis", orders: 5, spent: "$4,120", lastOrder: "3 days ago", status: "regular" },
  { id: 5, name: "Alex Brown", orders: 15, spent: "$18,930", lastOrder: "Yesterday", status: "vip" },
  { id: 6, name: "Rachel Green", orders: 3, spent: "$2,340", lastOrder: "2 weeks ago", status: "new" },
];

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

  useEffect(() => {
    if (propTab) setActiveTab(propTab);
  }, [propTab]);

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    if (onTabChange) onTabChange(tabId);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white">E-commerce</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">Manage your products, orders, and customers</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex space-x-2 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-xl p-1 border border-slate-200/50 dark:border-slate-700/50 w-fit">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button key={tab.id} onClick={() => handleTabChange(tab.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === tab.id ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg" : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"}`}>
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Products Tab */}
      {activeTab === "products" && (
        <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-slate-700/50 overflow-hidden">
          <div className="p-4 flex items-center justify-between border-b border-slate-200/50 dark:border-slate-700/50">
            <div className="relative w-64">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input type="text" placeholder="Search products..." className="w-full pl-10 pr-4 py-2 bg-slate-100 dark:bg-slate-800 rounded-lg text-sm text-slate-800 dark:text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <button className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl text-sm font-medium">+ Add Product</button>
          </div>
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200/50 dark:border-slate-700/50">
                <th className="text-left p-4 text-sm font-semibold text-slate-600 dark:text-slate-400">Product</th>
                <th className="text-left p-4 text-sm font-semibold text-slate-600 dark:text-slate-400">Price</th>
                <th className="text-left p-4 text-sm font-semibold text-slate-600 dark:text-slate-400">Stock</th>
                <th className="text-left p-4 text-sm font-semibold text-slate-600 dark:text-slate-400">Rating</th>
                <th className="text-left p-4 text-sm font-semibold text-slate-600 dark:text-slate-400">Sales</th>
                <th className="text-left p-4 text-sm font-semibold text-slate-600 dark:text-slate-400">Actions</th>
              </tr>
            </thead>
            <tbody>
              {productsData.map((product) => (
                <tr key={product.id} className="border-b border-slate-200/50 dark:border-slate-700/50 hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors">
                  <td className="p-4">
                    <div>
                      <p className="text-sm font-medium text-slate-800 dark:text-white">{product.name}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{product.category}</p>
                    </div>
                  </td>
                  <td className="p-4"><span className="text-sm font-semibold text-slate-800 dark:text-white">{product.price}</span></td>
                  <td className="p-4"><span className={`text-sm ${product.stock < 50 ? "text-red-500" : "text-slate-700 dark:text-slate-300"}`}>{product.stock} units</span></td>
                  <td className="p-4">
                    <div className="flex items-center space-x-1">
                      <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                      <span className="text-sm text-slate-700 dark:text-slate-300">{product.rating}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center space-x-1">
                      <TrendingUp className="w-3 h-3 text-emerald-500" />
                      <span className="text-sm text-slate-700 dark:text-slate-300">{product.sales}</span>
                    </div>
                  </td>
                  <td className="p-4"><button className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800"><MoreHorizontal className="w-4 h-4 text-slate-400" /></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Orders Tab */}
      {activeTab === "orders" && (
        <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-slate-700/50 overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200/50 dark:border-slate-700/50">
                <th className="text-left p-4 text-sm font-semibold text-slate-600 dark:text-slate-400">Order ID</th>
                <th className="text-left p-4 text-sm font-semibold text-slate-600 dark:text-slate-400">Customer</th>
                <th className="text-left p-4 text-sm font-semibold text-slate-600 dark:text-slate-400">Products</th>
                <th className="text-left p-4 text-sm font-semibold text-slate-600 dark:text-slate-400">Total</th>
                <th className="text-left p-4 text-sm font-semibold text-slate-600 dark:text-slate-400">Status</th>
                <th className="text-left p-4 text-sm font-semibold text-slate-600 dark:text-slate-400">Date</th>
              </tr>
            </thead>
            <tbody>
              {/* Website Orders (from localStorage) */}
              {JSON.parse(localStorage.getItem("pm_orders") || "[]").map((order) => (
                <tr key={order.id} className="border-b border-slate-200/50 dark:border-slate-700/50 hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors bg-blue-50/30 dark:bg-blue-900/10">
                  <td className="p-4"><span className="text-sm font-medium text-blue-600">{order.id}</span></td>
                  <td className="p-4"><span className="text-sm text-slate-800 dark:text-white">{order.shipping?.name || "Website Customer"}</span></td>
                  <td className="p-4"><span className="text-sm text-slate-600 dark:text-slate-300">{order.items?.length || 0} items</span></td>
                  <td className="p-4"><span className="text-sm font-semibold text-slate-800 dark:text-white">${order.total?.toLocaleString()}</span></td>
                  <td className="p-4"><span className={`text-xs font-medium px-2 py-1 rounded-full ${getOrderStatus(order.status)}`}>{order.status}</span></td>
                  <td className="p-4"><span className="text-sm text-slate-500 dark:text-slate-400">{order.date}</span></td>
                </tr>
              ))}
              {/* Static Orders */}
              {ordersData.map((order) => (
                <tr key={order.id} className="border-b border-slate-200/50 dark:border-slate-700/50 hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors">
                  <td className="p-4"><span className="text-sm font-medium text-blue-600">{order.id}</span></td>
                  <td className="p-4"><span className="text-sm text-slate-800 dark:text-white">{order.customer}</span></td>
                  <td className="p-4"><span className="text-sm text-slate-600 dark:text-slate-300">{order.products} items</span></td>
                  <td className="p-4"><span className="text-sm font-semibold text-slate-800 dark:text-white">{order.total}</span></td>
                  <td className="p-4"><span className={`text-xs font-medium px-2 py-1 rounded-full ${getOrderStatus(order.status)}`}>{order.status}</span></td>
                  <td className="p-4"><span className="text-sm text-slate-500 dark:text-slate-400">{order.date}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Customers Tab */}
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
                    <span className={`text-xs font-medium px-2 py-1 rounded-full ${customer.status === "vip" ? "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400" : customer.status === "new" ? "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400" : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400"}`}>{customer.status}</span>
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
