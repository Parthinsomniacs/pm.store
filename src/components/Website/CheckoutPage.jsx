import { useState } from "react";
import { useCart } from "./CartContext";
import { useOrders } from "./OrdersContext";
import { Link } from "react-router-dom";
import { ShoppingBag, CreditCard, Truck, Shield, ChevronLeft, Check, Package, Clock } from "lucide-react";

const CheckoutPage = () => {
  const { cartItems, totalPrice, clearCart } = useCart();
  const { placeOrder } = useOrders();
  const [step, setStep] = useState(1);
  const [orderPlaced, setOrderPlaced] = useState(null);
  const [formData, setFormData] = useState({
    firstName: "", lastName: "", email: "", phone: "",
    address: "", city: "", state: "", zip: "", country: "India",
    cardName: "", cardNumber: "", expiry: "", cvv: "",
  });

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    const order = placeOrder(cartItems, totalPrice, {
      name: `${formData.firstName} ${formData.lastName}`,
      email: formData.email,
      phone: formData.phone,
      address: `${formData.address}, ${formData.city}, ${formData.state} ${formData.zip}, ${formData.country}`,
    });
    setOrderPlaced(order);
    clearCart();
  };

  if (orderPlaced) {
    return (
      <div className="min-h-screen pt-24 pb-20" style={{ background: "var(--bg-primary)" }}>
        <div className="max-w-2xl mx-auto px-4 text-center py-16">
          <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="w-10 h-10 text-emerald-500" />
          </div>
          <h1 className="font-heading text-3xl font-bold text-[#141414] mb-3">Order Placed!</h1>
          <p className="text-[#6B7280] mb-2">Thank you for your purchase. Your order is being processed.</p>
          <p className="text-sm font-medium text-[#141414] mb-8">Order ID: <span className="text-[#E85D04]">{orderPlaced.id}</span></p>

          {/* Order Status Tracker */}
          <div className="bg-white border border-[#E5E5E5] rounded-2xl p-8 mb-8 text-left">
            <h3 className="font-semibold text-[#141414] mb-6">Order Status</h3>
            <div className="space-y-6">
              {[
                { label: "Order Placed", desc: "Your order has been confirmed", done: true, icon: Check },
                { label: "Processing", desc: "We're preparing your order", done: true, icon: Package },
                { label: "Shipped", desc: "Your order is on its way", done: false, icon: Truck },
                { label: "Delivered", desc: "Package delivered to you", done: false, icon: Check },
              ].map((s, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${s.done ? "bg-emerald-500 text-white" : "bg-[#F3F2EF] text-[#6B7280]"}`}>
                    <s.icon className="w-4 h-4" />
                  </div>
                  <div>
                    <p className={`text-sm font-medium ${s.done ? "text-[#141414]" : "text-[#6B7280]"}`}>{s.label}</p>
                    <p className="text-xs text-[#6B7280] mt-0.5">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Order Items */}
          <div className="bg-white border border-[#E5E5E5] rounded-2xl p-6 mb-8 text-left">
            <h3 className="font-semibold text-[#141414] mb-4">Items Ordered</h3>
            <div className="space-y-3">
              {orderPlaced.items.map((item) => (
                <div key={item.id} className="flex items-center justify-between py-2 border-b border-[#E5E5E5] last:border-0">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#F3F2EF] rounded-lg overflow-hidden">
                      {item.image && <img src={item.image} alt="" className="w-full h-full object-cover" />}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-[#141414]">{item.name}</p>
                      <p className="text-xs text-[#6B7280]">Qty: {item.quantity}</p>
                    </div>
                  </div>
                  <p className="text-sm font-medium text-[#141414]">${(item.price * item.quantity).toLocaleString()}</p>
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-4 pt-4 border-t border-[#E5E5E5]">
              <span className="font-semibold text-[#141414]">Total</span>
              <span className="font-semibold text-[#E85D04]">${Math.round(orderPlaced.total * 1.08).toLocaleString()}</span>
            </div>
          </div>

          <Link to="/" className="cursor-pointer inline-flex items-center px-8 py-3.5 bg-[#141414] text-white rounded-full font-medium hover:bg-[#E85D04] transition-colors duration-300">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center" style={{ background: "var(--bg-primary)" }}>
        <div className="text-center max-w-md mx-auto px-4">
          <div className="w-20 h-20 bg-[#FFF5EE] rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="w-8 h-8 text-[#FF6B35]/40" />
          </div>
          <h1 className="font-heading text-2xl font-bold text-[#1a1a2e] mb-3">Your cart is empty</h1>
          <p className="text-[#4a4a6a] mb-6">Add some products to your cart to proceed with checkout.</p>
          <Link to="/products" className="cursor-pointer inline-flex items-center px-8 py-3.5 bg-[#1a1a2e] text-white rounded-full font-medium hover:bg-[#FF6B35] transition-colors duration-300">
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-20" style={{ background: "var(--bg-primary)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <Link to="/products" className="cursor-pointer inline-flex items-center text-sm text-[#4a4a6a] hover:text-[#FF6B35] transition-colors mb-2">
              <ChevronLeft className="w-4 h-4 mr-1" /> Continue Shopping
            </Link>
            <h1 className="font-heading text-3xl font-bold text-[#1a1a2e]">Checkout</h1>
          </div>
          {/* Steps */}
          <div className="hidden sm:flex items-center space-x-3">
            {["Shipping", "Payment"].map((s, i) => (
              <div key={i} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${step > i + 1 ? "bg-emerald-500 text-white" : step === i + 1 ? "bg-[#FF6B35] text-white" : "bg-gray-100 text-[#4a4a6a]"}`}>
                  {step > i + 1 ? <Check className="w-4 h-4" /> : i + 1}
                </div>
                <span className={`ml-2 text-sm font-medium ${step === i + 1 ? "text-[#1a1a2e]" : "text-[#4a4a6a]"}`}>{s}</span>
                {i === 0 && <div className="w-8 h-px bg-gray-200 mx-3"></div>}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handlePlaceOrder}>
              {/* Step 1: Shipping */}
              {step === 1 && (
                <div className="bg-white p-8 rounded-3xl border border-gray-100">
                  <h2 className="font-heading text-lg font-bold text-[#1a1a2e] mb-6 flex items-center">
                    <Truck className="w-5 h-5 text-[#FF6B35] mr-3" /> Shipping Details
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="text-sm font-medium text-[#4a4a6a] block mb-2">First Name</label>
                      <input type="text" required value={formData.firstName} onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                        className="w-full px-4 py-3 bg-[#FAFAFA] border border-gray-100 rounded-xl text-sm text-[#1a1a2e] focus:outline-none focus:border-[#FF6B35] transition-colors" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-[#4a4a6a] block mb-2">Last Name</label>
                      <input type="text" required value={formData.lastName} onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                        className="w-full px-4 py-3 bg-[#FAFAFA] border border-gray-100 rounded-xl text-sm text-[#1a1a2e] focus:outline-none focus:border-[#FF6B35] transition-colors" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-[#4a4a6a] block mb-2">Email</label>
                      <input type="email" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 bg-[#FAFAFA] border border-gray-100 rounded-xl text-sm text-[#1a1a2e] focus:outline-none focus:border-[#FF6B35] transition-colors" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-[#4a4a6a] block mb-2">Phone</label>
                      <input type="tel" required value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 bg-[#FAFAFA] border border-gray-100 rounded-xl text-sm text-[#1a1a2e] focus:outline-none focus:border-[#FF6B35] transition-colors" />
                    </div>
                    <div className="md:col-span-2">
                      <label className="text-sm font-medium text-[#4a4a6a] block mb-2">Address</label>
                      <input type="text" required value={formData.address} onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                        className="w-full px-4 py-3 bg-[#FAFAFA] border border-gray-100 rounded-xl text-sm text-[#1a1a2e] focus:outline-none focus:border-[#FF6B35] transition-colors" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-[#4a4a6a] block mb-2">City</label>
                      <input type="text" required value={formData.city} onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        className="w-full px-4 py-3 bg-[#FAFAFA] border border-gray-100 rounded-xl text-sm text-[#1a1a2e] focus:outline-none focus:border-[#FF6B35] transition-colors" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-[#4a4a6a] block mb-2">State</label>
                      <input type="text" required value={formData.state} onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                        className="w-full px-4 py-3 bg-[#FAFAFA] border border-gray-100 rounded-xl text-sm text-[#1a1a2e] focus:outline-none focus:border-[#FF6B35] transition-colors" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-[#4a4a6a] block mb-2">ZIP Code</label>
                      <input type="text" required value={formData.zip} onChange={(e) => setFormData({ ...formData, zip: e.target.value })}
                        className="w-full px-4 py-3 bg-[#FAFAFA] border border-gray-100 rounded-xl text-sm text-[#1a1a2e] focus:outline-none focus:border-[#FF6B35] transition-colors" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-[#4a4a6a] block mb-2">Country</label>
                      <input type="text" value={formData.country} onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                        className="w-full px-4 py-3 bg-[#FAFAFA] border border-gray-100 rounded-xl text-sm text-[#1a1a2e] focus:outline-none focus:border-[#FF6B35] transition-colors" />
                    </div>
                  </div>
                  <button type="button" onClick={() => setStep(2)} className="cursor-pointer mt-8 w-full py-4 bg-[#1a1a2e] text-white rounded-full font-medium hover:bg-[#FF6B35] transition-colors duration-300">
                    Continue to Payment
                  </button>
                </div>
              )}

              {/* Step 2: Payment */}
              {step === 2 && (
                <div className="bg-white p-8 rounded-3xl border border-gray-100">
                  <h2 className="font-heading text-lg font-bold text-[#1a1a2e] mb-6 flex items-center">
                    <CreditCard className="w-5 h-5 text-[#FF6B35] mr-3" /> Payment Details
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="md:col-span-2">
                      <label className="text-sm font-medium text-[#4a4a6a] block mb-2">Name on Card</label>
                      <input type="text" required value={formData.cardName} onChange={(e) => setFormData({ ...formData, cardName: e.target.value })}
                        className="w-full px-4 py-3 bg-[#FAFAFA] border border-gray-100 rounded-xl text-sm text-[#1a1a2e] focus:outline-none focus:border-[#FF6B35] transition-colors" />
                    </div>
                    <div className="md:col-span-2">
                      <label className="text-sm font-medium text-[#4a4a6a] block mb-2">Card Number</label>
                      <input type="text" required placeholder="1234 5678 9012 3456" value={formData.cardNumber} onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                        className="w-full px-4 py-3 bg-[#FAFAFA] border border-gray-100 rounded-xl text-sm text-[#1a1a2e] placeholder-gray-400 focus:outline-none focus:border-[#FF6B35] transition-colors" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-[#4a4a6a] block mb-2">Expiry Date</label>
                      <input type="text" required placeholder="MM/YY" value={formData.expiry} onChange={(e) => setFormData({ ...formData, expiry: e.target.value })}
                        className="w-full px-4 py-3 bg-[#FAFAFA] border border-gray-100 rounded-xl text-sm text-[#1a1a2e] placeholder-gray-400 focus:outline-none focus:border-[#FF6B35] transition-colors" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-[#4a4a6a] block mb-2">CVV</label>
                      <input type="text" required placeholder="123" value={formData.cvv} onChange={(e) => setFormData({ ...formData, cvv: e.target.value })}
                        className="w-full px-4 py-3 bg-[#FAFAFA] border border-gray-100 rounded-xl text-sm text-[#1a1a2e] placeholder-gray-400 focus:outline-none focus:border-[#FF6B35] transition-colors" />
                    </div>
                  </div>

                  {/* Security */}
                  <div className="mt-6 p-4 bg-emerald-50 rounded-xl flex items-center space-x-3">
                    <Shield className="w-5 h-5 text-emerald-600" />
                    <p className="text-sm text-emerald-700">Your payment is secured with 256-bit SSL encryption</p>
                  </div>

                  <div className="flex gap-3 mt-8">
                    <button type="button" onClick={() => setStep(1)} className="cursor-pointer px-6 py-4 border border-gray-200 text-[#4a4a6a] rounded-full font-medium hover:bg-gray-50 transition-colors">
                      Back
                    </button>
                    <button type="submit" className="cursor-pointer flex-1 py-4 bg-[#FF6B35] text-white rounded-full font-medium hover:bg-[#1a1a2e] transition-colors duration-300">
                      Place Order — ${totalPrice.toLocaleString()}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-3xl border border-gray-100 sticky top-28">
              <h3 className="font-heading text-lg font-bold text-[#1a1a2e] mb-5">Order Summary</h3>

              <div className="space-y-4 mb-6 max-h-64 overflow-y-auto">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex items-center space-x-3">
                    <div className="w-14 h-14 rounded-xl overflow-hidden bg-[#FAFAFA] shrink-0">
                      {item.image ? (
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-xl">📦</div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-[#1a1a2e] truncate">{item.name}</p>
                      <p className="text-xs text-[#4a4a6a]">Qty: {item.quantity}</p>
                    </div>
                    <p className="text-sm font-bold text-[#1a1a2e]">${(item.price * item.quantity).toLocaleString()}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-3 pt-4 border-t border-gray-100">
                <div className="flex justify-between text-sm">
                  <span className="text-[#4a4a6a]">Subtotal</span>
                  <span className="text-[#1a1a2e] font-medium">${totalPrice.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#4a4a6a]">Shipping</span>
                  <span className="text-emerald-600 font-medium">Free</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#4a4a6a]">Tax</span>
                  <span className="text-[#1a1a2e] font-medium">${Math.round(totalPrice * 0.08).toLocaleString()}</span>
                </div>
                <div className="flex justify-between pt-3 border-t border-gray-100">
                  <span className="font-heading font-bold text-[#1a1a2e]">Total</span>
                  <span className="font-heading font-bold text-[#FF6B35] text-lg">${Math.round(totalPrice * 1.08).toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
