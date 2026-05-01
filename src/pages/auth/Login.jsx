import React from "react";
import { useState } from "react";
import { api } from "../../api/axios";
import { toast } from "react-toastify";
import TextFields from "../../components/ui/TextFields";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post("/auth/login", formData);
      localStorage.setItem("token", res.data.token);
      toast.success(res.data.message);
      setTimeout(() => {
        navigate("/");
      }, 1000);
      console.log(res.data);
    } catch (error) {
      toast.error(error.response?.data?.message);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="flex min-h-screen bg-gray-100 items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="p-8 bg-white max-w-md rounded-2xl w-full shadow-lg"
      >
        <h2 className="text-2xl font-bold mb-6 text-center">Login Account</h2>
        <TextFields
          label="Email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter your registered email"
        />
        <TextFields
          label="Password"
          name="password"
          type="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Enter your registered email"
          required
        />
        <button
          type="submit"
          disabled={loading}
          className={`p-2 w-full rounded-xl text-white text-center font-serif text-xl transition-all ${
            loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-500 hover:bg-blue-700"
          }`}
        >
          {loading ? "Login..." : "Login"}
        </button>
      </form>
    </div>
  );
};

export default Login;
