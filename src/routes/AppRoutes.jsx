import { Routes, Route } from "react-router-dom";
import Home from "../pages/nav/Home";
import About from "../pages/nav/About";
import Contact from "../pages/nav/Contact";
import Register from "../pages/auth/Register";
import Login from "../pages/auth/Login";
import Products from "../features/admin/Products";
import EditProduct from "../features/admin/EditProduct";
import AddProduct from "../features/admin/AddProduct";
import GetProducts from "../pages/products/GetProducts";
import ProductDetails from "../pages/products/ProductDetails";
import Navbar from "../components/common/Navbar";
import Cart from "../components/ui/Cart";
import CheckOutAddress from "../pages/checkOut/CheckOutAddress";
import CheckOutSummary from "../pages/checkOut/CheckOutSummary";

const AppRoutes = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        {/* public routes */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/products" element={<GetProducts />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/address" element={<CheckOutAddress />} />
        <Route path="/check-out" element={<CheckOutSummary />} />
        <Route path="/product-detail/:id" element={<ProductDetails />} />
        <Route path="/admin">
          <Route path="products" element={<Products />} />
          <Route path="add-product" element={<AddProduct />} />
          <Route path="product-edit/:id" element={<EditProduct />} />
        </Route>
      </Routes>
    </div>
  );
};

export default AppRoutes;
