import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Brands from "./Component/Brands/Brands";
import Cart from "./Component/Cart/Cart";
import Categories from "./Component/Categories/Categories";
import Home from "./Component/Home/Home";
import Layout from "./Component/Layout/Layout";
import Login from "./Component/Login/Login";
import NotFound from "./Component/NotFound/NotFound";
import Order from "./Component/Order/Order";
import Product from "./Component/Product/Product";
import ProductDetailes from "./Component/ProductDetailes/ProductDetailes";
import ProtectedRoute from "./Component/ProtectedRoute/ProtectedRoute";
import Register from "./Component/Register/Register";
import UserOrder from "./Component/UserOrder/UserOrder";
import AuthContext from "./context/AuthContext";
import CartContext from "./context/CartContext";

export default function App() {
  const router = createBrowserRouter([
    {
      path: "",
      element: <Layout />,
      children: [
        {
          index: true,
          element: (
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          ),
        },
        {
          path: "home",
          element: (
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          ),
        },
        {
          path: "categories",
          element: (
            <ProtectedRoute>
              <Categories />
            </ProtectedRoute>
          ),
        },
        {
          path: "brands",
          element: (
            <ProtectedRoute>
              <Brands />
            </ProtectedRoute>
          ),
        },
        {
          path: "product",
          element: (
            <ProtectedRoute>
              <Product />
            </ProtectedRoute>
          ),
        },
        {
          path: "cart",
          element: (
            <ProtectedRoute>
              <Cart />
            </ProtectedRoute>
          ),
        },
        {
          path: "order",
          element: (
            <ProtectedRoute>
              <Order />
            </ProtectedRoute>
          ),
        },
        {
          path: "allorders",
          element: (
            <ProtectedRoute>
              <UserOrder />
            </ProtectedRoute>
          ),
        },
        {
          path: "productDetailes/:id",
          element: (
            <ProtectedRoute>
              <ProductDetailes />
            </ProtectedRoute>
          ),
        },
        { path: "register", element: <Register /> },
        { path: "login", element: <Login /> },
        {
          path: "*",
          element: <NotFound />,
        },
      ],
    },
  ]);
  const client = new QueryClient();
  return (
    <>
      <QueryClientProvider client={client}>
        <AuthContext>
          <CartContext>
            <RouterProvider router={router} />
            <Toaster />
          </CartContext>
        </AuthContext>
      </QueryClientProvider>
    </>
  );
}
