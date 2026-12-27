import axios from "axios";
import { createContext, useContext, useEffect, useState } from "react";
import { tokenContext } from "./AuthContext";

export const CartContextProvider = createContext();

export default function CartContext({ children }) {
  const [products, setProducts] = useState(null);
  const [numOfProducts, setnumOfProducts] = useState(0);
  const [price, setPrice] = useState(0);

  const { token } = useContext(tokenContext);

  const [cartId, setCartId] = useState(null);
  async function addProductToCart(id) {
    const res = await axios
      .post(
        "https://ecommerce.routemisr.com/api/v1/cart",
        {
          productId: id,
        },
        {
          headers: {
            token: token,
          },
        },
      )
      .then(function (res) {
        console.log(res.data.cartId);

        setCartId(res.data.cartId);
        // setProducts(res.data.data.products);
        // setPrice(res.data.data.totalCartPrice);
        // setnumOfProducts(res.data.numOfCartItems);
        getCartInfo();
        return true;
      })
      .catch(function (err) {
        return false;
      });
    return res;
  }

  function getCartInfo() {
    axios
      .get("https://ecommerce.routemisr.com/api/v1/cart", {
        headers: {
          token: token,
        },
      })
      .then(function (res) {
        console.log(res.data.data.products);
        console.log(res.data.data.totalCartPrice);
        console.log(res.data.numOfCartItems);
        console.log(res.data.cartId);
        setCartId(res.data.cartId);
        setProducts(res.data.data.products);
        setPrice(res.data.data.totalCartPrice);
        setnumOfProducts(res.data.numOfCartItems);
      })
      .catch(function (err) {
        console.log(err);
      });
  }

  async function updateCart(id, newCount) {
    const res = await axios
      .put(
        `https://ecommerce.routemisr.com/api/v1/cart/${id}`,
        { count: newCount },
        {
          headers: {
            token: token,
          },
        },
      )
      .then(function (res) {
        console.log(res);
        setProducts(res.data.data.products);
        setPrice(res.data.data.totalCartPrice);
        setnumOfProducts(res.data.numOfCartItems);
        return true;
      })
      .catch(function (err) {
        console.log(err);
        return false;
      });
    return res;
  }

  async function deleteElement(id) {
    const res = await axios
      .delete(`https://ecommerce.routemisr.com/api/v1/cart/${id}`, {
        headers: { token },
      })
      .then(function (res) {
        setProducts(res.data.data.products);
        setPrice(res.data.data.totalCartPrice);
        setnumOfProducts(res.data.numOfCartItems);
        console.log(res);
        return true;
      })
      .catch(function (err) {
        console.log(err);
        return false;
      });
    return res;
  }

  async function clearCart() {
    const res = await axios
      .delete(`https://ecommerce.routemisr.com/api/v1/cart`, {
        headers: { token },
      })
      .then(function (res) {
        resetCartItems();
        return true;
      })
      .catch(function (err) {
        return false;
      });
    return res;
  }

  function resetCartItems() {
    setProducts(null);
    setPrice(0);
    setnumOfProducts(0);
  }
  useEffect(
    function () {
      if (token) {
        getCartInfo();
      }
    },
    [token],
  );
  return (
    <CartContextProvider.Provider
      value={{
        addProductToCart,
        numOfProducts,
        products,
        price,
        updateCart,
        deleteElement,
        clearCart,
        cartId,
        resetCartItems,
      }}
    >
      {children}
    </CartContextProvider.Provider>
  );
}
