import React, { useContext, useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { ShoppingCart, Sun } from "lucide-react";
import { api } from "../../api/axios";
import { CartContext } from "../../context/CartContext";
import { getUserId } from "../../utils/Token";

const Navbar = () => {
  const navigate = useNavigate();
  const { state, getCart } = useContext(CartContext);
  const userId = getUserId();
  useEffect(() => {
    if (userId) {
      getCart(userId);
    }
  }, [userId]);
  const cartCount = state.items.reduce((sum, item) => sum + item.quantity, 0);

  const logOut = () => {
    localStorage.removeItem("token");
    setCartCount(0);
    navigate("/login");
  };
  return (
    <nav className="flex justify-between items-center gap-4 px-6 py-4 bg-gray-200 sticky top-0">
      <NavLink to="/">My store</NavLink>

      <div className="relative">
        <NavLink to="/cart">{<ShoppingCart />}</NavLink>
        {cartCount > 0 && (
          <span className="absolute left-5 -top-3 text-sm text-pink-500">
            {cartCount}
          </span>
        )}
      </div>
      <div className="flex justify-center items-center gap-4 text-md font-medium font-serif">
        <NavLink to="/about">About</NavLink>
        <NavLink to="/contact">Contact</NavLink>
        <NavLink to="/products">Products</NavLink>
      </div>
      <div>
        {!userId ? (
          <>
            <NavLink to="/login">Login</NavLink>
            <NavLink to="/register"> Register</NavLink>
          </>
        ) : (
          <button onClick={logOut}>Logout</button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
