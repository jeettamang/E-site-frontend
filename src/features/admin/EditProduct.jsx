import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { api } from "../../api/axios";
import { toast } from "react-toastify";
import TextFields from "../../components/ui/TextFields";

const EditProduct = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(state?.image || "");
  const [categories, setCategories] = useState([]);
  const [formData, setFormData] = useState({
    title: state?.title || "",
    description: state?.description || "",
    price: state?.price || "",
    stock: state?.stock || "",
    category: state?.category || "",
  });

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await api.get("/category/get-all");
        setCategories(res.data.categories || res.data);
      } catch (error) {
        toast.error("Could not load categories");
      }
    };
    fetchCategories();
  }, []);

  // FIX 1: Split handleChange into two functions or add conditional logic
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0]; // Access files from the input
    if (file) {
      setSelectedFile(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // FIX 2: You MUST send 'data' (FormData), not 'formData' (JSON object)
    const data = new FormData();
    data.append("title", formData.title);
    data.append("description", formData.description);
    data.append("price", formData.price);
    data.append("stock", formData.stock);
    data.append("category", formData.category._id || formData.category);

    if (selectedFile) {
      data.append("image", selectedFile);
    }

    try {
      // FIX 3: Pass 'data' here, not 'formData'
      await api.put(`/product/update/${state._id}`, data, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      toast.success("Product updated successfully!");
      navigate("/admin/products");
    } catch (error) {
      console.error(error);
      toast.error("Update failed");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <form
        onSubmit={handleSubmit}
        className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg flex flex-col md:flex-row overflow-hidden"
      >
        {/* Left Side: Image Preview & Hidden Input */}
        <div className="md:w-1/2 bg-gray-100 p-8 flex flex-col items-center justify-center">
          <div className="relative group w-full h-[400px] bg-white rounded-xl shadow-inner overflow-hidden">
            <img
              src={preview}
              className="w-full h-full object-contain p-4"
              alt="Product"
            />
            <label className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
              <span className="bg-white px-4 py-2 rounded-lg font-bold">
                Change Image
              </span>
              <input
                type="file"
                className="hidden"
                onChange={handleFileChange}
                accept="image/*"
              />
            </label>
          </div>
          <p className="mt-4 text-gray-400 text-sm italic italic">
            Hover image to change
          </p>
        </div>

        {/* Right Side: Inputs */}
        <div className="md:w-1/2 p-8 space-y-5">
          <h2 className="text-2xl font-bold text-gray-800">Edit Details</h2>

          <TextFields
            label="Title"
            name="title"
            value={formData.title}
            onChange={handleChange}
          />

          <div className="flex flex-col">
            <label className="text-sm font-semibold text-gray-600 mb-1 uppercase">
              Category
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none"
            >
              <option value="">Select a category</option>
              {categories.map((cat) => (
                <option key={cat._id} value={cat._id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <TextFields
              label="Price"
              name="price"
              type="number"
              value={formData.price}
              onChange={handleChange}
            />
            <TextFields
              label="Stock"
              name="stock"
              type="number"
              value={formData.stock}
              onChange={handleChange}
            />
          </div>

          <div className="flex flex-col">
            <label className="text-sm font-semibold text-gray-600 mb-1 uppercase">
              Description
            </label>
            <textarea
              name="description"
              rows="4"
              className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl"
              value={formData.description}
              onChange={handleChange}
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition-all"
          >
            Update Product
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditProduct;
