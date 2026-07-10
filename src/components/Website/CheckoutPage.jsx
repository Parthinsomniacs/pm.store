import { useState } from "react";
import { useCart } from "./CartContext";
import { useOrders } from "./OrdersContext";
import { Link } from "react-router-dom";
import { ShoppingBag, CreditCard, Truck, Shield, ChevronLeft, Check, Package } from "lucide-react";

const validators = {
  firstName: (v) => !v.trim() ? "Enter your first name" : "",
  lastName: (v) => !v.trim() ? "Enter your last name" : "",
  email: (v) => !v.trim() ? "Enter your email address" : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "Enter a valid email address" : "",
  phone: (v) => !v.trim() ? "Enter your phone number" : !/^\+?[\d\s-]{8,15}$/.test(v) ? "Enter a valid phone number" : "",
  address: (v) => !v.trim() ? "Enter your street address" : "",
  city: (v) => !v.trim() ? "Enter your city" : "",
  state: (v) => !v.trim() ? "Enter your state" : "",
  zip: (v) => !v.trim() ? "Enter your ZIP/postal code" : !/^[\d\w\s-]{3,10}$/.test(v) ? "Enter a valid ZIP code" : "",
  country: (v) => !v.trim() ? "Enter your country" : "",
  cardName: (v) => !v.trim() ? "Enter the name on card" : "",
  cardNumber: (v) => !v.trim() ? "Enter your card number" : !/^[\d\s]{13,19}$/.test(v.replace(/\s/g, "")) ? "Enter a valid card number (13-19 digits)" : "",
  expiry: (v) => !v.trim() ? "Enter expiry date" : !/^(0[1-9]|1[0-2])\/\d{2}$/.test(v) ? "Enter valid expiry (MM/YY)" : "",
  cvv: (v) => !v.trim() ? "Enter CVV" : !/^\d{3,4}$/.test(v) ? "Enter a valid CVV (3-4 digits)" : "",
};

const InputField = ({ label, name, type = "text", placeholder, value, onChange, error, required = true }) => (
  <div>
    <label className="text-sm font-medium text-[#141414] block mb-1.5">
      {label}{required && <span className="text-[#E85D04]">*</span>}
    </label>
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className={`w-full px-4 py-3 border rounded-xl text-sm text-[#141414] placeholder-[#9CA3AF] focus:outline-none transition-colors ${error ? "border-red-500 bg-red-50/50 focus:border-red-500" : "border-[#E5E5E5] bg-[#FAFAF9] focus:border-[#E85D04]"}`}
    />
    {error && <p className="mt-1.5 text-xs font-medium text-red-600 bg-red-600 text-white px-2 py-0.5 rounded inline-block">{error}</p>}
  </div>
);

const CheckoutPage = () => {
  const { cartItems, totalPrice, clearCart } = useCart();
  const { placeOrder } = useOrders();
  const [step, setStep] = useState(1);
  const [orderPlaced, setOrderPlaced] = useState(null);
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({
    firstName: "", lastName: "", email: "", phone: "",
    address: "", city: "", state: "", zip: "", country: "India",
    cardName: "", cardNumber: "", expiry: "", cvv: "",
  });

  const updateField = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error on type
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const validateStep1 = () => {
    const fields = ["firstName", "lastName", "email", "phone", "address", "city", "state", "zip", "country"];
    const newErrors = {};
    fields.forEach((f) => { newErrors[f] = validators[f](formData[f]); });
    setErrors(newErrors);
    return !Object.values(newErrors).some((e) => e);
  };

  const validateStep2 = () => {
    const fields = ["cardName", "cardNumber", "expiry", "cvv"];
    const newErrors = {};
    fields.forEach((f) => { newErrors[f] = validators[f](formData[f]); });
    setErrors((prev) => ({ ...prev, ...newErrors }));
    return !Object.values(newErrors).some((e) => e);
  };

  const handleContinue = () => {
    // Validation disabled for now
    // if (validateStep1()) setStep(2);
    setStep(2);
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    // Validation disabled for now
    // if (!validateStep2()) return;
    const order = placeOrder(cartItems, totalPrice, {
      name: `${formData.firstName} ${formData.lastName}`,
      email: formData.email,
      phone: formData.phone,
      address: `${formData.address}, ${formData.city}, ${formData.state} ${formData.zip}, ${formData.country}`,
    });
    setOrderPlaced(order);
    clearCart();
  };

  // Order Success
  if (orderPlaced) {
    return (
      <div className="min-h-screen pt-24 pb-20" style={{ background: "var(--bg)" }}>
        <div className="max-w-2xl mx-auto px-4 text-center py-16">
          <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="w-10 h-10 text-emerald-500" />
          </div>
          <h1 className="text-3xl font-semibold text-[#141414] mb-3">Order Placed!</h1>
          <p className="text-[#6B7280] mb-2">Thank you for your purchase. Your order is being processed.</p>
          <p className="text-sm font-medium text-[#141414] mb-8">Order ID: <span className="text-[#E85D04] font-semibold">{orderPlaced.id}</span></p>

          <div className="bg-white border border-[#E5E5E5] rounded-2xl p-8 mb-8 text-left">
            <h3 className="font-semibold text-[#141414] mb-6">Order Status</h3>
            <div className="space-y-5">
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
                    <p className="text-xs text-[#6B7280]">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-[#E5E5E5] rounded-2xl p-6 mb-8 text-left">
            <h3 className="font-semibold text-[#141414] mb-4">Items Ordered</h3>
            {orderPlaced.items.map((item) => (
              <div key={item.id} className="flex items-center justify-between py-3 border-b border-[#E5E5E5] last:border-0">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#F3F2EF] rounded-lg overflow-hidden shrink-0">
                    {item.image && <img src={item.image} alt="" className="w-full h-full object-cover" />}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#141414]">{item.name}</p>
                    <p className="text-xs text-[#6B7280]">Qty: {item.quantity}</p>
                  </div>
                </div>
                <p className="text-sm font-semibold text-[#141414]">${(item.price * item.quantity).toLocaleString()}</p>
              </div>
            ))}
            <div className="flex justify-between mt-4 pt-4 border-t border-[#E5E5E5]">
              <span className="font-semibold">Total</span>
              <span className="font-semibold text-[#E85D04]">${Math.round(orderPlaced.total * 1.08).toLocaleString()}</span>
            </div>
          </div>

          <Link to="/" className="cursor-pointer inline-flex items-center px-8 py-3.5 bg-[#141414] text-white rounded-full font-medium hover:bg-[#E85D04] transition-colors">
            Continue Shopping
          </Link>
          <Link to="/orders" className="cursor-pointer inline-flex items-center px-8 py-3.5 ml-3 border border-[#E5E5E5] text-[#141414] rounded-full font-medium hover:bg-[#F3F2EF] transition-colors">
            View All Orders
          </Link>
        </div>
      </div>
    );
  }

  // Empty Cart
  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center" style={{ background: "var(--bg)" }}>
        <div className="text-center px-4">
          <div className="w-20 h-20 bg-[#F3F2EF] rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="w-8 h-8 text-[#6B7280]" />
          </div>
          <h1 className="text-2xl font-semibold text-[#141414] mb-3">Your cart is empty</h1>
          <p className="text-[#6B7280] mb-6">Add products to proceed with checkout.</p>
          <Link to="/products" className="cursor-pointer px-8 py-3.5 bg-[#141414] text-white rounded-full font-medium hover:bg-[#E85D04] transition-colors">
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-20" style={{ background: "var(--bg)" }}>
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <Link to="/products" className="cursor-pointer inline-flex items-center text-sm text-[#6B7280] hover:text-[#E85D04] transition-colors mb-2">
              <ChevronLeft className="w-4 h-4 mr-1" /> Continue Shopping
            </Link>
            <h1 className="text-2xl font-semibold text-[#141414]">Checkout</h1>
          </div>
          <div className="hidden sm:flex items-center gap-3">
            {["Shipping", "Payment"].map((s, i) => (
              <div key={i} className="flex items-center">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold ${step > i + 1 ? "bg-emerald-500 text-white" : step === i + 1 ? "bg-[#E85D04] text-white" : "bg-[#E5E5E5] text-[#6B7280]"}`}>
                  {step > i + 1 ? <Check className="w-3.5 h-3.5" /> : i + 1}
                </div>
                <span className={`ml-2 text-sm ${step === i + 1 ? "text-[#141414] font-medium" : "text-[#6B7280]"}`}>{s}</span>
                {i === 0 && <div className="w-10 h-px bg-[#E5E5E5] mx-3"></div>}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <form onSubmit={handlePlaceOrder} noValidate>
              {/* Step 1 */}
              {step === 1 && (
                <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E5E5E5]">
                  <h2 className="text-base font-semibold text-[#141414] mb-6 flex items-center gap-2">
                    <Truck className="w-5 h-5 text-[#E85D04]" /> Shipping Details
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <InputField label="First Name" name="firstName" value={formData.firstName} onChange={(e) => updateField("firstName", e.target.value)} error={errors.firstName} />
                    <InputField label="Last Name" name="lastName" value={formData.lastName} onChange={(e) => updateField("lastName", e.target.value)} error={errors.lastName} />
                    <InputField label="Email Address" name="email" type="email" placeholder="you@example.com" value={formData.email} onChange={(e) => updateField("email", e.target.value)} error={errors.email} />
                    <InputField label="Phone Number" name="phone" type="tel" placeholder="+91 98765 43210" value={formData.phone} onChange={(e) => updateField("phone", e.target.value)} error={errors.phone} />
                    <div className="md:col-span-2">
                      <InputField label="Street Address" name="address" placeholder="123 Main Street" value={formData.address} onChange={(e) => updateField("address", e.target.value)} error={errors.address} />
                    </div>
                    <InputField label="City" name="city" value={formData.city} onChange={(e) => updateField("city", e.target.value)} error={errors.city} />
                    <InputField label="State" name="state" value={formData.state} onChange={(e) => updateField("state", e.target.value)} error={errors.state} />
                    <InputField label="ZIP Code" name="zip" placeholder="380001" value={formData.zip} onChange={(e) => updateField("zip", e.target.value)} error={errors.zip} />
                    <InputField label="Country" name="country" value={formData.country} onChange={(e) => updateField("country", e.target.value)} error={errors.country} />
                  </div>
                  <button type="button" onClick={handleContinue} className="cursor-pointer mt-8 w-full py-4 bg-[#141414] text-white rounded-full font-medium hover:bg-[#E85D04] transition-colors duration-300">
                    Continue to Payment
                  </button>
                </div>
              )}

              {/* Step 2 */}
              {step === 2 && (
                <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E5E5E5]">
                  <h2 className="text-base font-semibold text-[#141414] mb-6 flex items-center gap-2">
                    <CreditCard className="w-5 h-5 text-[#E85D04]" /> Payment Details
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="md:col-span-2">
                      <InputField label="Name on Card" name="cardName" value={formData.cardName} onChange={(e) => updateField("cardName", e.target.value)} error={errors.cardName} />
                    </div>
                    <div className="md:col-span-2">
                      <InputField label="Card Number" name="cardNumber" placeholder="1234 5678 9012 3456" value={formData.cardNumber} onChange={(e) => updateField("cardNumber", e.target.value)} error={errors.cardNumber} />
                    </div>
                    <InputField label="Expiry Date" name="expiry" placeholder="MM/YY" value={formData.expiry} onChange={(e) => updateField("expiry", e.target.value)} error={errors.expiry} />
                    <InputField label="CVV" name="cvv" placeholder="123" value={formData.cvv} onChange={(e) => updateField("cvv", e.target.value)} error={errors.cvv} />
                  </div>
                  <div className="mt-6 p-4 bg-emerald-50 rounded-xl flex items-center gap-3">
                    <Shield className="w-5 h-5 text-emerald-600 shrink-0" />
                    <p className="text-sm text-emerald-700">Your payment is secured with 256-bit SSL encryption</p>
                  </div>
                  <div className="flex gap-3 mt-8">
                    <button type="button" onClick={() => setStep(1)} className="cursor-pointer px-6 py-4 border border-[#E5E5E5] text-[#6B7280] rounded-full font-medium hover:bg-[#F3F2EF] transition-colors">
                      Back
                    </button>
                    <button type="submit" className="cursor-pointer flex-1 py-4 bg-[#E85D04] text-white rounded-full font-medium hover:bg-[#141414] transition-colors duration-300">
                      Place Order — ${Math.round(totalPrice * 1.08).toLocaleString()}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-2xl border border-[#E5E5E5] sticky top-28">
              <h3 className="text-base font-semibold text-[#141414] mb-5">Order Summary</h3>
              <div className="space-y-3 mb-5 max-h-60 overflow-y-auto">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl overflow-hidden bg-[#F3F2EF] shrink-0">
                      {item.image ? <img src={item.image} alt="" className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-lg">📦</div>}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-[#141414] truncate">{item.name}</p>
                      <p className="text-xs text-[#6B7280]">Qty: {item.quantity}</p>
                    </div>
                    <p className="text-sm font-semibold text-[#141414]">${(item.price * item.quantity).toLocaleString()}</p>
                  </div>
                ))}
              </div>
              <div className="space-y-2 pt-4 border-t border-[#E5E5E5]">
                <div className="flex justify-between text-sm"><span className="text-[#6B7280]">Subtotal</span><span className="text-[#141414]">${totalPrice.toLocaleString()}</span></div>
                <div className="flex justify-between text-sm"><span className="text-[#6B7280]">Shipping</span><span className="text-emerald-600">Free</span></div>
                <div className="flex justify-between text-sm"><span className="text-[#6B7280]">Tax (8%)</span><span className="text-[#141414]">${Math.round(totalPrice * 0.08).toLocaleString()}</span></div>
                <div className="flex justify-between pt-3 mt-2 border-t border-[#E5E5E5]">
                  <span className="font-semibold text-[#141414]">Total</span>
                  <span className="font-semibold text-[#E85D04] text-lg">${Math.round(totalPrice * 1.08).toLocaleString()}</span>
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
