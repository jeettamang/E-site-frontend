import { createContext, useReducer } from "react";
import { api } from "../api/axios";
export const CartContext = createContext();
const initialState = {
  items: [],
};

const cartReducer = (state, action) => {
  switch (action.type) {
    case "SET_CART":

    case "ADD":

    case "UPDATE":

    case "REMOVE":
      return {
        ...state,
        items: action.payload.items || [],
      };

    default:
      return state;
  }
};

export const CartContextProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const addToCart = async (data) => {
    try {
      const res = await api.post("/cart/add", data);
      dispatch({
        type: "ADD",
        payload: res.data.cart,
      });
    } catch (error) {
      console.error(error);
    }
  };
  const getCart = async (userId) => {
    try {
      const res = await api.get(`/cart/get-all/${userId}`);
      dispatch({
        type: "SET_CART",
        payload: res.data,
      });
    } catch (error) {
      console.error(error);
    }
  };
  const updateCart = async (data) => {
    try {
      const res = await api.put("/cart/update", data);
      dispatch({
        type: "UPDATE",
        payload: res.data.cart,
      });
    } catch (error) {
      console.error(error);
    }
  };
  const removeFromCart = async (data) => {
    try {
      const res = await api.delete("/cart/remove", { data });

      dispatch({
        type: "REMOVE",
        payload: res.data.cart,
      });
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <CartContext.Provider
      value={{ state, addToCart, getCart, updateCart, removeFromCart }}
    >
      {children}
    </CartContext.Provider>
  );
};
