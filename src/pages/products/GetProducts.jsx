import React, { useEffect, useState } from "react";
import { api } from "../../api/axios";
import { useNavigate } from "react-router-dom";

const GetProducts = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [categoryList, setCategoryList] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");

  const loadProducts = async () => {
    try {
      setLoading(true);
      const res = await api.get(
        `/product/get-all?search=${search}&category=${selectedCategory}`,
      );
      setProducts(res.data.products || []);
    } catch (error) {
      console.error("Failed to fetch products", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, [search, selectedCategory]);

  useEffect(() => {
    const fetchedCategory = async () => {
      try {
        const res = await api.get("/category/get-all");
        setCategoryList(res.data.categories || res.data);
      } catch (error) {
        console.error("Failed to fetch categories", error);
      }
    };
    fetchedCategory();
  }, []);

  return (
    <div className="p-6">
      <div className="flex gap-4 mb-6 justify-center">
        <input
          type="text"
          value={search}
          placeholder="Search products..."
          onChange={(e) => setSearch(e.target.value)}
          className="p-2 border rounded-md w-full max-w-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="p-2 border rounded-md bg-white cursor-pointer"
        >
          <option value="">All Categories</option>
          {categoryList.map((cat) => (
            <option key={cat._id} value={cat._id}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="text-center py-10">Loading...</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.length > 0 ? (
            products.map((product) => (
              <div
                onClick={() =>
                  navigate(`/product-detail/${product._id}`, { state: product })
                }
                key={product._id}
                className="border p-4 rounded-lg shadow-sm hover:shadow-md hover:cursor-pointer"
              >
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-64 object-contain mb-2 rounded-t-2xl"
                />
                <h3 className="font-bold">{product.title}</h3>
                <span className="text-green-600 font-medium">
                  Rs. {product.price}
                </span>
                <p className="line-clamp-3">{product.description}...</p>
              </div>
            ))
          ) : (
            <p className="col-span-full text-center text-gray-500">
              No products found.
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default GetProducts;
