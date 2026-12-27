import { initFlowbite } from "flowbite";
import { useContext, useEffect } from "react";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import { CartContextProvider } from "../../context/CartContext";

export default function Cart() {
  const { products, price, updateCart, deleteElement, clearCart } =
    useContext(CartContextProvider);

  async function updateCountCart(id, newCount) {
    const isSucess = await updateCart(id, newCount);
    if (isSucess) {
      toast.success("Iteam Changed Sucssefully", {
        duration: 3000,
        position: "top-center",
      });
    } else {
      toast.error("Error Occurded", {
        duration: 3000,
        position: "top-center",
      });
    }
  }

  async function deleteCartElement(id) {
    const res = await deleteElement(id);
    if (res) {
      toast.success("Iteam deleted Sucssefully", {
        duration: 3000,
        position: "top-center",
      });
    } else {
      toast.error("Error Occurded", {
        duration: 3000,
        position: "top-center",
      });
    }
  }

  async function clearCartElements() {
    const res = await clearCart();
    if (res) {
      toast.success("Iteam deleted Sucssefully", {
        duration: 3000,
        position: "top-center",
      });
    } else {
      toast.error("Error Occurded", {
        duration: 3000,
        position: "top-center",
      });
    }
  }

  useEffect(() => {
    if (products?.length) {
      initFlowbite();
    }
  }, [products]);

  return (
    <div className="container mx-auto p-5">
      <div className="flex justify-between items-center p-5 mb-4 bg-white rounded-2xl shadow-sm border border-gray-100">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Cart</h1>
          <h2 className="text-lg font-semibold text-purple-600">
            Total Cart Price : {price} EGP
          </h2>
        </div>
        <div>
          <button
            onClick={clearCartElements}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-xl transition duration-300 mt-2 cursor-pointer p-3 shadow-md hover:shadow-lg"
          >
            Clear Your Cart
          </button>
        </div>
      </div>

      <div className="relative overflow-x-auto bg-white shadow-md rounded-2xl border border-gray-100">
        <table className="w-full text-sm text-left rtl:text-right text-gray-600">
          <thead className="text-sm text-gray-700 bg-purple-50 border-b border-purple-100">
            <tr>
              <th scope="col" className="px-8 py-4">
                <span className="sr-only">Image</span>
              </th>
              <th scope="col" className="px-6 py-4 font-bold">
                Product
              </th>
              <th scope="col" className="px-6 py-4 font-bold">
                Qty
              </th>
              <th scope="col" className="px-6 py-4 font-bold">
                Price
              </th>
              <th scope="col" className="px-6 py-4 font-bold">
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {products?.map((product) => {
              const inputId = `counter-input-${product._id}`;

              return (
                <tr
                  key={product._id}
                  className="bg-white border-b border-gray-100 hover:bg-purple-50/50 transition duration-200"
                >
                  <td className="p-4">
                    <img
                      src={product.product.imageCover}
                      className="w-16 md:w-24 max-w-full max-h-full rounded-xl object-cover"
                      alt={product.product.title}
                    />
                  </td>
                  <td className="px-6 py-4 font-semibold text-gray-800">
                    {product.product.title}
                  </td>
                  <td className="px-6 py-4">
                    <form className="max-w-xs mx-auto">
                      <label htmlFor={inputId} className="sr-only">
                        Choose quantity:
                      </label>
                      <div className="relative flex items-center gap-2">
                        <button
                          onClick={() => {
                            updateCountCart(
                              product.product._id,
                              product.count - 1,
                            );
                          }}
                          type="button"
                          id={`decrement-button-${product._id}`}
                          data-input-counter-decrement={inputId}
                          className="flex items-center justify-center text-purple-600 bg-purple-50 border border-purple-200 hover:bg-purple-600 hover:text-white rounded-full text-sm focus:outline-none h-7 w-7 transition duration-200"
                        >
                          <svg
                            className="w-3 h-3"
                            aria-hidden="true"
                            xmlns="http://www.w3.org/2000/svg"
                            width={24}
                            height={24}
                            fill="none"
                            viewBox="0 0 24 24"
                          >
                            <path
                              stroke="currentColor"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M5 12h14"
                            />
                          </svg>
                        </button>
                        <input
                          type="text"
                          id={inputId}
                          data-input-counter
                          className="shrink-0 text-gray-800 border border-gray-200 bg-gray-50 rounded-lg text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-purple-300 max-w-[2.5rem] text-center py-1"
                          placeholder=""
                          defaultValue={product.count}
                          required
                        />
                        <button
                          onClick={() => {
                            updateCountCart(
                              product.product._id,
                              product.count + 1,
                            );
                          }}
                          type="button"
                          id={`increment-button-${product._id}`}
                          data-input-counter-increment={inputId}
                          className="flex items-center justify-center text-purple-600 bg-purple-50 border border-purple-200 hover:bg-purple-600 hover:text-white rounded-full text-sm focus:outline-none h-7 w-7 transition duration-200"
                        >
                          <svg
                            className="w-3 h-3"
                            aria-hidden="true"
                            xmlns="http://www.w3.org/2000/svg"
                            width={24}
                            height={24}
                            fill="none"
                            viewBox="0 0 24 24"
                          >
                            <path
                              stroke="currentColor"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M5 12h14m-7 7V5"
                            />
                          </svg>
                        </button>
                      </div>
                    </form>
                  </td>
                  <td className="px-6 py-4 font-bold text-purple-600">
                    {product.price} EGP
                  </td>
                  <td className="px-6 py-4">
                    <a
                      onClick={() => {
                        deleteCartElement(product.product._id);
                      }}
                      className="font-medium text-red-500 hover:text-red-700 hover:underline cursor-pointer transition duration-200"
                    >
                      Remove
                    </a>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {products?.length > 0 ? (
        <Link className="w-full" to="/order">
          <button className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-xl transition duration-300 mt-4 cursor-pointer p-2 shadow-md hover:shadow-lg font-semibold">
            Create Order
          </button>
        </Link>
      ) : (
        ""
      )}
    </div>
  );
}
