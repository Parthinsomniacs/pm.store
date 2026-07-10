import { useState } from "react";
import { useOrders } from "./OrdersContext";
import { Link } from "react-router-dom";
import { Package, Truck, Check, Clock, Search, ShoppingBag } from "lucide-react";

const OrderStatusPage = () => {
  const { orders } = useOrders();
  const [searchId, setSearchId] = useState("");

  const filteredOrders = searchId
    ? orders.filter((o) => o.id.toLowerCase().includes(searchId.toLowerCase()))
    : orders;

  const getStatusSteps = (status) => {
    const steps = [
      { label: "Order Placed", icon: Check, done: true },
      { label: "Processing", icon: Package, done: status !== "placed" },
      { label: "Shipped", icon: Truck, done: status === "shipped" || status === "delivered" },
      { label: "Delivered", icon: Check, done: status === "delivered" },
    ];
    return steps;
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "processing": return "bg-yellow-100 text-yellow-700";
      case "shipped": return "bg-blue-100 text-blue-700";
      case "delivered": return "bg-emerald-100 text-emerald-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  if (orders.length === 0) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center" style={{ background: "var(--bg)" }}>
        <div className="text-center px-4">
          <div className="w-20 h-20 bg-[#F3F2EF] rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="w-8 h-8 text-[#6B7280]" />
          </div>
          <h1 className="text-2xl font-semibold text-[#141414] mb-3">No Orders Yet</h1>
          <p className="text-[#6B7280] mb-6">You haven't placed any orders yet.</p>
          <Link to="/products" className="cursor-pointer px-8 py-3.5 bg-[#141414] text-white rounded-full font-medium hover:bg-[#E85D04] transition-colors inline-block">
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-20" style={{ background: "var(--bg)" }}>
      <div className="max-w-[900px] mx-auto px-4 sm:px-6">
        <div className="mb-10">
          <h1 className="text-2xl font-semibold text-[#141414] mb-2">My Orders</h1>
          <p className="text-sm text-[#6B7280]">Track your orders and view history</p>
        </div>

        {/* Search */}
        <div className="relative mb-8">
          <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-[#6B7280]" />
          <input type="text" value={searchId} onChange={(e) => setSearchId(e.target.value)}
            placeholder="Search by Order ID..."
            className="w-full pl-11 pr-4 py-3 bg-white border border-[#E5E5E5] rounded-xl text-sm text-[#141414] placeholder-[#9CA3AF] focus:outline-none focus:border-[#E85D04] transition-colors" />
        </div>

        {/* Orders List */}
        <div className="space-y-6">
          {filteredOrders.map((order) => (
            <div key={order.id} className="bg-white border border-[#E5E5E5] rounded-2xl overflow-hidden">
              {/* Order Header */}
              <div className="p-5 border-b border-[#E5E5E5] flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-[#141414]">{order.id}</p>
                  <p className="text-xs text-[#6B7280] mt-0.5">{order.date}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`text-xs font-medium px-3 py-1 rounded-full capitalize ${getStatusColor(order.status)}`}>{order.status}</span>
                  <span className="text-sm font-semibold text-[#141414]">${Math.round(order.total * 1.08).toLocaleString()}</span>
                </div>
              </div>

              {/* Status Track */}
              <div className="p-5">
                <div className="flex items-center justify-between mb-4">
                  {getStatusSteps(order.status).map((step, i) => {
                    const Icon = step.icon;
                    return (
                      <div key={i} className="flex flex-col items-center flex-1 relative">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step.done ? "bg-emerald-500 text-white" : "bg-[#F3F2EF] text-[#6B7280]"}`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <span className={`text-[10px] mt-1.5 ${step.done ? "text-[#141414] font-medium" : "text-[#6B7280]"}`}>{step.label}</span>
                        {i < 3 && <div className={`absolute top-4 left-[55%] w-full h-[2px] -z-10 ${step.done ? "bg-emerald-500" : "bg-[#E5E5E5]"}`}></div>}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Items */}
              <div className="px-5 pb-5">
                <div className="space-y-2">
                  {order.items?.map((item, i) => (
                    <div key={i} className="flex items-center gap-3 py-2">
                      <div className="w-10 h-10 bg-[#F3F2EF] rounded-lg overflow-hidden shrink-0">
                        {item.image && <img src={item.image} alt="" className="w-full h-full object-cover" />}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-[#141414]">{item.name}</p>
                        <p className="text-xs text-[#6B7280]">Qty: {item.quantity}</p>
                      </div>
                      <p className="text-sm font-medium text-[#141414]">${(item.price * item.quantity).toLocaleString()}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OrderStatusPage;
