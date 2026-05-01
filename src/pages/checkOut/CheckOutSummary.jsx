import React, { useEffect, useState } from "react";
import { getUserId } from "../../utils/Token";
import { api } from "../../api/axios";

const CheckOutSummary = () => {
  const [address, setAddress] = useState(null);
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(false);

  const userId = getUserId();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [cartRes, addressRes] = await Promise.all([
          api.get(`/cart/get-all/${userId}`),
          api.get(`/address/${userId}`),
        ]);
        setCart(cartRes.data);
        const addresses = addressRes.data;
        setAddress(
          addresses.length > 0 ? addresses[addresses.length - 1] : null,
        );
      } catch (error) {
        console.error("Error fetching checkout data:", error);
      } finally {
        setLoading(false);
      }
    };
    if (userId) fetchData();
  }, [userId]);

  if (loading) return <div className="p-10 text-center">Loading summary</div>;
  const totalPrice = cart?.items.reduce(
    (acc, item) => acc + (item.productId?.price || 0) * item.quantity,
    0,
  );
  return (
    <div className="max-w-4xl mx-auto p-6 grid md:grid-cols-2 gap-8">
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h2 className="text-xl font-bold mb-4">Shipping To:</h2>
        {address ? (
          <div className="text-gray-700 space-y-1">
            <p className="font-semibold">{address.fullName}</p>
            <p>{address.addressLine}</p>
            <p>{address.city}</p>
            <p>Phone: {address.phone}</p>
          </div>
        ) : (
          <p className="text-red-500">No address found </p>
        )}
      </div>
      <div className="bg-gray-50 p-6 rounded-lg border">
        <h2 className="text-xl font-bold mb-4">Order Items</h2>
        <div className="space-y-4 mb-6">
          {cart?.items.map((item) => (
            <div key={item._id} className="flex justify-between text-sm">
              <span>
                {item.productId?.title} (x{item.quantity})
              </span>
              <span>Rs.{item.productId?.price * item.quantity}</span>
            </div>
          ))}
        </div>
        <div className="border-t pt-4 flex justify-between font-bold text-lg">
          <span>Total Amount:</span>
          <span className="text-indigo-600">Rs.{totalPrice}</span>
        </div>
        <button className="w-full mt-6 bg-black text-white py-3 rounded-lg font-bold hover:bg-gray-800 transition">
          Confirm Order
        </button>
      </div>
    </div>
  );
};

export default CheckOutSummary;
