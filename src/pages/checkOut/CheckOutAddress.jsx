import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getUserId } from "../../utils/Token";
import { api } from "../../api/axios";

const CheckOutAddress = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "",
    addressLine: "",
    city: "",
    phone: "",
    pincode: "",
  });
  const userId = getUserId();
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  const handleAddress = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/address/save", {
        userId,
        ...formData,
      });

      if (res.status === 200) {
        navigate("/checkout");
      }
    } catch (error) {
      console.error("Error saving address:", error);
      alert("Failed to save address. Please try again.");
    }
  };
  return (
    <div className="max-w-lg mx-auto mt-10 p-6 bg-white shadow-md rounded-lg">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        Shipping Address
      </h2>
      <form onSubmit={handleAddress} className="space-y-4">
        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          value={formData.fullName}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />
        <input
          type="text"
          name="addressLine"
          placeholder="Address (House No, Street, Area)"
          value={formData.addressLine}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />
        <div className="grid grid-cols-2 gap-4">
          <input
            type="text"
            name="city"
            placeholder="City"
            value={formData.city}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            required
          />
          <input
            type="text"
            name="pincode"
            placeholder="Pincode"
            value={formData.pincode}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            required
          />
        </div>
        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />
        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-2 rounded font-bold hover:bg-indigo-700 transition"
        >
          Deliver to this Address
        </button>
      </form>
    </div>
  );
};

export default CheckOutAddress;
