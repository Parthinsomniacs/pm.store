import { Package, AlertTriangle, CheckCircle, Search, Filter } from "lucide-react";

const baseInventoryData = [
  { id: 1, name: "MacBook Pro 16\"", sku: "MBP-16-M3", stock: 45, minStock: 20, category: "Laptops", lastRestocked: "2024-01-10" },
  { id: 2, name: "iPhone 15 Pro", sku: "IP15-PRO-256", stock: 120, minStock: 50, category: "Phones", lastRestocked: "2024-01-12" },
  { id: 3, name: "AirPods Pro", sku: "APP-2ND-GEN", stock: 12, minStock: 50, category: "Audio", lastRestocked: "2024-01-05" },
  { id: 4, name: "iPad Air", sku: "IPA-M2-64", stock: 85, minStock: 30, category: "Tablets", lastRestocked: "2024-01-08" },
  { id: 5, name: "Apple Watch Ultra", sku: "AW-ULTRA-49", stock: 8, minStock: 20, category: "Wearables", lastRestocked: "2024-01-03" },
  { id: 6, name: "Magic Keyboard", sku: "MK-TOUCH-ID", stock: 200, minStock: 40, category: "Accessories", lastRestocked: "2024-01-14" },
  { id: 7, name: "Studio Display", sku: "SD-27-5K", stock: 0, minStock: 10, category: "Displays", lastRestocked: "2023-12-20" },
  { id: 8, name: "Mac Mini M2", sku: "MM-M2-512", stock: 35, minStock: 15, category: "Desktops", lastRestocked: "2024-01-11" },
];

// Reduce stock based on placed orders
const getInventoryData = () => {
  const orders = JSON.parse(localStorage.getItem("pm_orders") || "[]");
  const soldMap = {};
  orders.forEach((order) => {
    order.items?.forEach((item) => {
      const name = item.name;
      soldMap[name] = (soldMap[name] || 0) + (item.quantity || 1);
    });
  });
  return baseInventoryData.map((item) => {
    const sold = soldMap[item.name] || 0;
    const newStock = Math.max(0, item.stock - sold);
    const status = newStock === 0 ? "out-of-stock" : newStock < item.minStock ? "low-stock" : "in-stock";
    return { ...item, stock: newStock, status };
  });
};

const getStockStatus = (status) => {
  switch (status) {
    case "in-stock": return "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400";
    case "low-stock": return "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400";
    case "out-of-stock": return "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400";
    default: return "bg-slate-100 text-slate-700";
  }
};

const Inventory = () => {
  const inventoryData = getInventoryData();
  const totalItems = inventoryData.reduce((acc, item) => acc + item.stock, 0);
  const lowStockItems = inventoryData.filter((item) => item.status === "low-stock").length;
  const outOfStockItems = inventoryData.filter((item) => item.status === "out-of-stock").length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Inventory</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">Track and manage your product stock levels</p>
        </div>
        <button className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl text-sm font-medium hover:shadow-lg transition-all">+ Add Item</button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50">
          <div className="flex items-center space-x-3">
            <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-900/20">
              <Package className="w-5 h-5 text-blue-500" />
            </div>
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">Total Items</p>
              <p className="text-2xl font-bold text-slate-800 dark:text-white">{totalItems}</p>
            </div>
          </div>
        </div>
        <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50">
          <div className="flex items-center space-x-3">
            <div className="p-3 rounded-xl bg-yellow-50 dark:bg-yellow-900/20">
              <AlertTriangle className="w-5 h-5 text-yellow-500" />
            </div>
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">Low Stock</p>
              <p className="text-2xl font-bold text-slate-800 dark:text-white">{lowStockItems}</p>
            </div>
          </div>
        </div>
        <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50">
          <div className="flex items-center space-x-3">
            <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/20">
              <CheckCircle className="w-5 h-5 text-emerald-500" />
            </div>
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">Out of Stock</p>
              <p className="text-2xl font-bold text-slate-800 dark:text-white">{outOfStockItems}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Inventory Table */}
      <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-slate-700/50 overflow-hidden">
        <div className="p-4 flex items-center justify-between border-b border-slate-200/50 dark:border-slate-700/50">
          <div className="relative w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input type="text" placeholder="Search inventory..." className="w-full pl-10 pr-4 py-2 bg-slate-100 dark:bg-slate-800 rounded-lg text-sm text-slate-800 dark:text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <button className="flex items-center space-x-2 px-3 py-2 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 rounded-lg text-sm hover:bg-slate-50 dark:hover:bg-slate-800">
            <Filter className="w-4 h-4" />
            <span>Filter</span>
          </button>
        </div>
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-200/50 dark:border-slate-700/50">
              <th className="text-left p-4 text-sm font-semibold text-slate-600 dark:text-slate-400">Product</th>
              <th className="text-left p-4 text-sm font-semibold text-slate-600 dark:text-slate-400">SKU</th>
              <th className="text-left p-4 text-sm font-semibold text-slate-600 dark:text-slate-400">Stock</th>
              <th className="text-left p-4 text-sm font-semibold text-slate-600 dark:text-slate-400">Category</th>
              <th className="text-left p-4 text-sm font-semibold text-slate-600 dark:text-slate-400">Status</th>
              <th className="text-left p-4 text-sm font-semibold text-slate-600 dark:text-slate-400">Last Restocked</th>
            </tr>
          </thead>
          <tbody>
            {inventoryData.map((item) => (
              <tr key={item.id} className="border-b border-slate-200/50 dark:border-slate-700/50 hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors">
                <td className="p-4"><span className="text-sm font-medium text-slate-800 dark:text-white">{item.name}</span></td>
                <td className="p-4"><span className="text-sm text-slate-500 dark:text-slate-400 font-mono">{item.sku}</span></td>
                <td className="p-4">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-slate-800 dark:text-white">{item.stock}</span>
                    <span className="text-xs text-slate-400">/ {item.minStock} min</span>
                  </div>
                </td>
                <td className="p-4"><span className="text-sm text-slate-600 dark:text-slate-300">{item.category}</span></td>
                <td className="p-4"><span className={`text-xs font-medium px-2 py-1 rounded-full ${getStockStatus(item.status)}`}>{item.status}</span></td>
                <td className="p-4"><span className="text-sm text-slate-500 dark:text-slate-400">{item.lastRestocked}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Inventory;
