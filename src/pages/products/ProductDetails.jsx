import React, { useContext } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { CartContext } from "../../context/CartContext";
import { getUserId } from "../../utils/Token";

const ProductDetails = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);
  const handleAddToCart = () => {
    const userId = getUserId();

    addToCart({
      userId,
      productId: state._id,
    });
  };

  if (!state) {
    return (
      <div className="flex flex-col items-center justify-center h-screen">
        <p className="text-xl font-semibold mb-4">No product data found.</p>
        <button
          onClick={() => navigate("/")}
          className="text-blue-500 underline"
        >
          Go back to shop
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-sm overflow-hidden">
        <div className="flex flex-col md:flex-row">
          <div className="md:w-1/2 h-75 md:h-150 bg-gray-100">
            <img
              src={state.image}
              alt={state.title}
              className="w-full h-full object-cover object-center"
            />
          </div>
          <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
            <nav className="mb-4">
              <span className="text-sm text-blue-600 font-medium uppercase tracking-widest">
                Product Details
              </span>
            </nav>

            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {state.title}
            </h1>

            <div className="flex items-center mb-6">
              <span className="text-2xl font-bold text-gray-900">
                Rs.{state.price}
              </span>
              <span className="ml-4 px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full">
                IN STOCK {state.stock}
              </span>
            </div>

            <div className="border-t border-gray-100 pt-6">
              <h3 className="text-sm font-medium text-gray-900 mb-2">
                Description
              </h3>
              <p className="text-gray-600 leading-relaxed mb-8">
                {state.description}
              </p>
            </div>

            <div className="flex gap-4">
              <button
                onClick={handleAddToCart}
                className="flex-1 bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200"
              >
                Add to Cart
              </button>
              <button
                onClick={() => navigate(-1)}
                className="px-6 py-4 border border-gray-200 rounded-2xl font-medium text-gray-600 hover:bg-gray-50 transition-colors"
              >
                Back
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
