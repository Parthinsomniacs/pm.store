import { X, Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "./CartContext";
import { useNavigate } from "react-router-dom";

const CartDrawer = () => {
  const { cartItems, removeFromCart, updateQuantity, clearCart, totalItems, totalPrice, isCartOpen, setIsCartOpen } = useCart();
  const navigate = useNavigate();

  if (!isCartOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-[998]" onClick={() => setIsCartOpen(false)}></div>

      {/* Drawer */}
      <div className="fixed top-0 right-0 h-full w-full sm:w-[420px] bg-white border-l border-gray-100 z-[999] flex flex-col animate-slideIn shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 bg-[#FFE8DD] rounded-full flex items-center justify-center">
              <ShoppingBag className="w-4 h-4 text-[#FF6B35]" />
            </div>
            <h2 className="text-lg font-heading font-bold text-[#1a1a2e]">Cart ({totalItems})</h2>
          </div>
          <button onClick={() => setIsCartOpen(false)} className="p-2 text-gray-400 hover:text-[#1a1a2e] hover:bg-gray-50 rounded-full transition-all">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full space-y-4">
              <div className="w-20 h-20 bg-[#FFF5EE] rounded-full flex items-center justify-center">
                <ShoppingBag className="w-8 h-8 text-[#FF6B35]/30" />
              </div>
              <p className="text-[#4a4a6a]">Your cart is empty</p>
              <button onClick={() => setIsCartOpen(false)} className="px-6 py-2.5 text-sm bg-[#1a1a2e] text-white rounded-full font-medium hover:bg-[#FF6B35] transition-colors">
                Continue Shopping
              </button>
            </div>
          ) : (
            cartItems.map((item) => (
              <div key={item.id} className="flex items-center space-x-4 p-4 bg-[#FAFAFA] rounded-2xl border border-gray-100">
                {/* Image */}
                <div className="w-16 h-16 rounded-xl overflow-hidden bg-white shrink-0">
                  {item.image ? (
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-2xl">📦</div>
                  )}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-semibold text-[#1a1a2e] truncate">{item.name}</h4>
                  <p className="text-xs text-[#4a4a6a]">{item.category}</p>
                  <p className="text-sm font-bold text-[#FF6B35] mt-1">${(item.price * item.quantity).toLocaleString()}</p>
                </div>

                {/* Controls */}
                <div className="flex flex-col items-end space-y-2">
                  <button onClick={() => removeFromCart(item.id)} className="p-1 text-gray-300 hover:text-red-500 transition-colors">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                  <div className="flex items-center space-x-1.5 bg-white border border-gray-200 rounded-full px-1">
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-1.5 text-gray-400 hover:text-[#1a1a2e] transition-colors">
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="text-sm font-semibold text-[#1a1a2e] w-5 text-center">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-1.5 text-gray-400 hover:text-[#1a1a2e] transition-colors">
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div className="p-6 border-t border-gray-100 space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-[#4a4a6a]">Subtotal</span>
                <span className="font-medium text-[#1a1a2e]">${totalPrice.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#4a4a6a]">Shipping</span>
                <span className="font-medium text-green-600">Free</span>
              </div>
              <div className="flex justify-between text-base pt-3 border-t border-gray-100">
                <span className="font-bold text-[#1a1a2e]">Total</span>
                <span className="font-bold text-[#1a1a2e]">${totalPrice.toLocaleString()}</span>
              </div>
            </div>
            <button onClick={() => { setIsCartOpen(false); navigate("/checkout"); }} className="cursor-pointer w-full py-4 bg-[#1a1a2e] text-white rounded-full font-semibold hover:bg-[#FF6B35] transition-colors duration-300">
              Checkout — ${totalPrice.toLocaleString()}
            </button>
            <button onClick={clearCart} className="w-full py-2 text-sm text-[#4a4a6a] hover:text-red-500 transition-colors">
              Clear Cart
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default CartDrawer;
