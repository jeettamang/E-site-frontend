import React, { useEffect, useState } from "react";
import { api } from "../../api/axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const Products = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchedProducts = async () => {
    try {
      setIsLoading(true);
      const res = await api.get("/product/get-all");
      console.log(res.data.products);
      setProducts(res.data.products);
      setError(null);
    } catch (error) {
      console.error(error);
      setError("Could not load product. Try again later.");
    } finally {
      setIsLoading(false);
    }
  };
  const deleteProduct = async (id, title) => {
    const isConfirm = window.confirm(`Are you sure want to delete ${title}`);
    if (isConfirm) {
      try {
        const res = await api.delete(`/product/delete/${id}`);
        toast.success(res.data.message);
      } catch (error) {
        toast.error("Failed to delete product");
        console.error("Delete failed:", error);
      }
    }
  };
  useEffect(() => {
    fetchedProducts();
  }, []);
  if (isLoading)
    return (
      <div className="text-center font-serif py-10">Loading products....</div>
    );
  if (error)
    return <div className="text-center py-10 text-red-500">{error}</div>;
  return (
    <div className="p-6">
      <h2 className="text-bold text-2xl text-center mb-6">Products List</h2>
      <div className="flex justify-end pr-6 mb-4">
        <button
          onClick={() => navigate("/admin/add-product")}
          className="p-2 px-16 bg-amber-500 text-white hover:bg-amber-700 rounded-xl cursor-pointer font-medium"
        >
          Add Product
        </button>
      </div>
      <div className="overflow-x-auto">
        {
          <table className="min-w-full bg-white border border-gray-200">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-2 border-b text-left">Image</th>
                <th className="px-4 py-2 border-b text-left">Title</th>
                <th className="px-4 py-2 border-b text-left">Category</th>
                <th className="px-4 py-2 border-b text-left">Price</th>
                <th className="px-4 py-2 border-b text-left">Stock</th>
                <th className="px-4 py-2 border-b text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {products.length > 0 ? (
                products.map((product) => (
                  <tr
                    key={product._id}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-4 py-2 border-b">
                      <img
                        className="w-16 h-16 object-cover rounded"
                        src={product.image}
                        alt={product.title}
                      />
                    </td>
                    <td className="px-4 py-2 border-b font-medium">
                      {product.title}
                    </td>
                    <td className="px-4 py-2 border-b font-medium">
                      {product.category.name}
                    </td>
                    <td className="px-4 py-2 border-b">Rs.{product.price}</td>
                    <td className="px-4 py-2 border-b">{product.stock}</td>
                    <td className="px-4 py-2 border-b text-center">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() =>
                            navigate(`/admin/product-edit/${product._id}`, {
                              state: product,
                            })
                          }
                          className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 transition"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() =>
                            deleteProduct(product._id, product.title)
                          }
                          className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center py-4">
                    No products found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        }
      </div>
    </div>
  );
};

export default Products;
