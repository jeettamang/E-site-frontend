import React, { useEffect, useState } from "react";
import { api } from "../../api/axios";
import { toast } from "react-toastify";
import TextFields from "../../components/ui/TextFields";
import { useNavigate } from "react-router-dom";

const AddProduct = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState({
    title: "",
    description: "",
    price: "",
    stock: "",
    category: "",
    image: null,
  });
  const [categories, setCategories] = useState([]);
  const [preview, setPreview] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    if (type === "file") {
      const file = files[0];
      if (file) {
        setProducts({ ...products, [name]: file });
        setPreview(URL.createObjectURL(file));
      }
    } else {
      setProducts({ ...products, [name]: value });
    }
  };

  const handleSubmit = async (evt) => {
    evt.preventDefault();
    const formData = new FormData();
    Object.keys(products).forEach((key) => {
      formData.append(key, products[key]);
    });

    try {
      const res = await api.post("/product/create", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      toast.success(res.data.message || "Product added!");
      setProducts({
        title: "",
        description: "",
        price: "",
        stock: "",
        category: "",
        image: null,
      });
      setPreview(null);
      navigate("/");
    } catch (error) {
      toast.error("Failed to add product");
    }
  };

  useEffect(() => {
    const fetchedCategories = async () => {
      try {
        const res = await api.get("/category/get-all");
        setCategories(res.data);
      } catch (error) {
        console.error("Error fetching categories", error);
      }
    };
    fetchedCategories();
  }, []);

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h2 className="text-3xl font-extrabold text-gray-800 mb-8 text-center">
        Create New Product
      </h2>

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-8 items-start">
        <form
          onSubmit={handleSubmit}
          className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 w-full md:w-3/5 space-y-5"
        >
          <TextFields
            label="Product Title"
            name="title"
            value={products.title}
            onChange={handleChange}
          />
          <TextFields
            label="Description"
            name="description"
            value={products.description}
            onChange={handleChange}
          />

          <div className="grid grid-cols-2 gap-4">
            <TextFields
              label="Price (Rs)"
              type="number"
              name="price"
              value={products.price}
              onChange={handleChange}
            />
            <TextFields
              label="Stock Quantity"
              type="number"
              name="stock"
              value={products.stock}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Category
            </label>
            <select
              name="category"
              value={products.category}
              onChange={handleChange}
              className="w-full border-gray-300 border p-2.5 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              required
            >
              <option value="">Select a category</option>
              {categories.map((cat) => (
                <option key={cat._id} value={cat._id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Upload Image
            </label>
            <input
              type="file"
              name="image"
              accept="image/*"
              onChange={handleChange}
              className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all active:scale-[0.98]"
          >
            Confirm & Save Product
          </button>
        </form>

        <div className="w-full md:w-2/5 sticky top-8">
          <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
            <div className="bg-gray-800 p-3">
              <p className="text-white text-xs font-mono uppercase tracking-widest text-center">
                Live Preview
              </p>
            </div>

            <div className="h-64 bg-gray-200 flex items-center justify-center relative">
              {preview ? (
                <img
                  src={preview}
                  alt="Preview"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="text-gray-400 flex flex-col items-center">
                  <span className="text-4xl mb-2">🖼️</span>
                  <p className="text-sm">No image selected</p>
                </div>
              )}
              {products.category && (
                <span className="absolute top-3 left-3 bg-blue-600 text-white text-[10px] px-2 py-1 rounded-full uppercase font-bold">
                  {products.category}
                </span>
              )}
            </div>

            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-800 truncate">
                {products.title || "Product Title"}
              </h3>
              <p className="text-gray-500 text-sm mt-2 line-clamp-2 h-10">
                {products.description || "No description provided yet..."}
              </p>

              <div className="mt-4 flex justify-between items-center border-t pt-4">
                <div>
                  <p className="text-xs text-gray-400">Price</p>
                  <p className="text-lg font-bold text-green-600">
                    Rs.{products.price || "0.00"}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-400">Stock</p>
                  <p
                    className={`text-sm font-semibold ${products.stock > 0 ? "text-blue-600" : "text-red-500"}`}
                  >
                    {products.stock || "0"} units
                  </p>
                </div>
              </div>
            </div>
          </div>

          <p className="text-center text-gray-400 text-xs mt-4 italic">
            Note: This is how your product will appear in the shop gallery.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AddProduct;
