import axios from "axios";
import { useFormik } from "formik";
import { useContext, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { tokenContext } from "../../context/AuthContext";
import { CartContextProvider } from "../../context/CartContext";

export default function Order() {
  const { cartId, resetCartItems } = useContext(CartContextProvider);
  const { token } = useContext(tokenContext);
  const [isCash, setIsCash] = useState(true);
  const navigate = useNavigate();
  function checkSession(values) {
    axios
      .post(
        `https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=https://fresh-cart-iopzz3kan-werdany.vercel.app`,
        {
          shippingAddress: values,
        },
        {
          headers: {
            token: token,
          },
        },
      )
      .then(function (res) {
        window.open(res.data.session.url, "_self");
      })
      .catch(function (err) {
        console.log(err);
      });
  }

  function createOrder(values) {
    axios
      .post(
        `https://ecommerce.routemisr.com/api/v1/orders/${cartId}`,
        {
          shippingAddress: values,
        },
        {
          headers: {
            token: token,
          },
        },
      )
      .then(function (res) {
        if (res) {
          toast.success("Order Created", {
            duration: 3000,
            position: "top-center",
          });
          resetCartItems();
          navigate("/cart");
        }
      })
      .catch(function (err) {
        console.log(err);
      });
  }

  const orderSubmit = useFormik({
    initialValues: {
      details: "",
      phone: "",
      city: "",
    },
    onSubmit: function (values) {
      if (isCash == true) {
        createOrder(values);
      } else {
        checkSession(values);
      }
    },
  });

  return (
    <>
      <form
        onSubmit={orderSubmit.handleSubmit}
        className="max-w-lg mx-auto my-12 bg-white p-8 sm:p-10 rounded-2xl border border-gray-100 shadow-sm"
      >
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Shipping Details
        </h2>
        <p className="text-sm text-gray-500 mb-8">
          Enter your information to complete your order.
        </p>

        <div className="mb-6">
          <label
            htmlFor="details"
            className="block mb-2 text-sm font-semibold text-gray-700"
          >
            Your Details
          </label>
          <input
            onChange={orderSubmit.handleChange}
            value={orderSubmit.values.details}
            name="details"
            type="text"
            id="details"
            className="bg-gray-50 border border-gray-200 text-gray-800 text-sm rounded-xl focus:ring-2 focus:ring-purple-200 focus:border-purple-500 block w-full px-4 py-3 outline-none transition-all placeholder:text-gray-400"
            placeholder=""
            required
          />
        </div>

        <div className="mb-6">
          <label
            htmlFor="phone"
            className="block mb-2 text-sm font-semibold text-gray-700"
          >
            Your Phone
          </label>
          <input
            onChange={orderSubmit.handleChange}
            value={orderSubmit.values.phone}
            name="phone"
            type="tel"
            id="phone"
            className="bg-gray-50 border border-gray-200 text-gray-800 text-sm rounded-xl focus:ring-2 focus:ring-purple-200 focus:border-purple-500 block w-full px-4 py-3 outline-none transition-all placeholder:text-gray-400"
            required
          />
        </div>

        <div className="mb-8">
          <label
            htmlFor="city"
            className="block mb-2 text-sm font-semibold text-gray-700"
          >
            Your City
          </label>
          <input
            onChange={orderSubmit.handleChange}
            value={orderSubmit.values.city}
            name="city"
            type="text"
            id="city"
            className="bg-gray-50 border border-gray-200 text-gray-800 text-sm rounded-xl focus:ring-2 focus:ring-purple-200 focus:border-purple-500 block w-full px-4 py-3 outline-none transition-all placeholder:text-gray-400"
            required
          />
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={() => setIsCash(true)}
            type="submit"
            className="flex-1 text-white bg-purple-600 hover:bg-purple-700 focus:ring-4 focus:ring-purple-200 shadow-sm font-semibold rounded-xl text-sm px-5 py-3 transition-all duration-200"
          >
            Cash
          </button>

          <button
            onClick={() => setIsCash(false)}
            type="submit"
            className="flex-1 text-purple-700 bg-white border border-purple-200 hover:bg-purple-50 focus:ring-4 focus:ring-purple-100 shadow-sm font-semibold rounded-xl text-sm px-5 py-3 transition-all duration-200"
          >
            Credit Card
          </button>
        </div>
      </form>
    </>
  );
}
