import { createContext, useContext, useState, useEffect } from "react";

const OrdersContext = createContext();
export const useOrders = () => useContext(OrdersContext);

export const OrdersProvider = ({ children }) => {
  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem("pm_orders");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("pm_orders", JSON.stringify(orders));
  }, [orders]);

  const placeOrder = (cartItems, totalPrice, shippingInfo) => {
    const newOrder = {
      id: `ORD-${Date.now().toString().slice(-6)}`,
      items: cartItems,
      total: totalPrice,
      shipping: shippingInfo,
      status: "processing",
      date: new Date().toISOString().split("T")[0],
      createdAt: new Date().toISOString(),
    };
    setOrders((prev) => [newOrder, ...prev]);
    return newOrder;
  };

  const updateOrderStatus = (orderId, status) => {
    setOrders((prev) => prev.map((o) => o.id === orderId ? { ...o, status } : o));
  };

  return (
    <OrdersContext.Provider value={{ orders, placeOrder, updateOrderStatus }}>
      {children}
    </OrdersContext.Provider>
  );
};
