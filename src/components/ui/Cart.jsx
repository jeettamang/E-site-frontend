import React, { useContext, useEffect } from "react";
import { CartContext } from "../../context/CartContext";
import { getUserId } from "../../utils/Token";
import { Trash2, Plus, Minus, ShoppingBag } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const navigate = useNavigate()
  const { state, updateCart, removeFromCart, getCart } = useContext(CartContext);
  const userId = getUserId();

  useEffect(() => {
    if (userId) {
      getCart(userId);
    }
  }, [userId]);

  const handleIncrease = (item) => {
    updateCart({
      userId,
      productId: item.productId._id,
      quantity: item.quantity + 1,
    });
  };

  const handleDecrease = (item) => {
    if (item.quantity === 1) return;
    updateCart({
      userId,
      productId: item.productId._id,
      quantity: item.quantity - 1,
    });
  };

  const handleRemove = (item) => {
    removeFromCart({
      userId,
      productId: item.productId._id,
    });
  };

  const subtotal = state.items.reduce(
    (acc, item) => acc + (item.productId?.price || 0) * item.quantity,
    0
  );

  if (state.items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] p-6 text-center">
        <ShoppingBag size={64} className="text-gray-300 mb-4" />
        <h2 className="text-2xl font-semibold text-gray-800">Your cart is empty</h2>
        <p className="text-gray-500 mt-2">Looks like you haven't added anything yet.</p>
        <button
        onClick={()=>navigate("/products")}
         className="mt-6 px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition">
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Side: Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {state.items.map((item) => (
            <div
              key={item._id}
              className="flex gap-4 bg-white p-4 rounded-xl border border-gray-100 shadow-sm transition hover:shadow-md"
            >
              {/* Product Image */}
              <div className="w-24 h-24 md:w-32 md:h-32 flex-shrink-0 bg-gray-50 rounded-lg overflow-hidden border border-gray-100">
                <img
                  src={item.productId?.image || "https://via.placeholder.com/150"}
                  alt={item.productId?.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Product Info */}
              <div className="flex flex-col justify-between flex-grow">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-bold text-gray-800 line-clamp-1">
                      {item.productId?.title}
                    </h3>
                    <p className="text-sm text-gray-500 capitalize">
                      {item.productId?.brand || "Premium Brand"}
                    </p>
                  </div>
                  <button
                    onClick={() => handleRemove(item)}
                    className="p-2 text-gray-400 hover:text-red-500 transition"
                    title="Remove item"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>

                <div className="flex justify-between items-center mt-4">
                  <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden bg-gray-50">
                    <button
                      onClick={() => handleDecrease(item)}
                      className="p-2 hover:bg-gray-200 text-gray-600 transition"
                    >
                      <Minus size={16} />
                    </button>
                    <span className="w-10 text-center font-medium text-gray-800">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => handleIncrease(item)}
                      className="p-2 hover:bg-gray-200 text-gray-600 transition"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                  <p className="font-bold text-indigo-600 text-lg">
                    Rs.{(item.productId?.price * item.quantity).toLocaleString()}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right Side: Summary Card */}
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm sticky top-6">
            <h2 className="text-xl font-bold text-gray-800 mb-6 border-b pb-4">Order Summary</h2>
            
            <div className="space-y-4">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>Rs.{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span className="text-green-600 font-medium">Free</span>
              </div>
              <div className="flex justify-between text-gray-600 border-b pb-4">
                <span>Estimated Tax</span>
                <span>Rs.0</span>
              </div>
              
              <div className="flex justify-between text-xl font-bold text-gray-900 pt-2">
                <span>Total</span>
                <span>Rs.{subtotal.toLocaleString()}</span>
              </div>
            </div>

            <button className="w-full mt-8 bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 transition shadow-lg shadow-indigo-200">
              Proceed to Checkout
            </button>
            
            <p className="text-xs text-center text-gray-400 mt-4">
              Secure Checkout powered by Stripe
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;