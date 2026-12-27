import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useContext } from "react";
import toast from "react-hot-toast";
import { useParams } from "react-router-dom";
import { CartContextProvider } from "../../context/CartContext";
import Loading from "../Loading/Loading";

export default function ProductDetailes() {
  const { id } = useParams();
  const { addProductToCart } = useContext(CartContextProvider);
  function getProductDetailes() {
    return axios.get(`https://ecommerce.routemisr.com/api/v1/products/${id}`);
  }
  const { data, isLoading, isError } = useQuery({
    queryKey: ["productDetailes", id],
    queryFn: getProductDetailes,
  });

  const productDe = data?.data.data;

  async function Cart() {
    const res = await addProductToCart(id);

    if (res) {
      toast.success("Added To Cart", {
        duration: 3000,
        position: "top-center",
      });
    } else {
      toast.error("Error Occurred", {
        duration: 3000,
        position: "top-center",
      });
    }
  }

  if (isLoading) {
    return <Loading />;
  }

  if (isError) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-gray-700">Product Not Found</h1>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-center p-6 md:p-10">
          <div className="bg-gray-50 rounded-2xl flex items-center justify-center p-6 md:p-10 min-h-[350px]">
            <img
              src={productDe.imageCover}
              className="w-full max-w-[400px] h-[350px] object-contain hover:scale-105 transition-transform duration-500"
              alt={productDe.title}
            />
          </div>

          <div className="flex flex-col gap-5">
            <span className="bg-purple-50 text-purple-700 text-sm font-medium px-4 py-2 rounded-full w-fit">
              {productDe.category.name}
            </span>

            <h1 className="text-2xl md:text-3xl font-bold text-gray-800 leading-relaxed">
              {productDe.title}
            </h1>

            <div className="flex items-center gap-2">
              <i className="fa-solid fa-star text-amber-400"></i>

              <span className="text-gray-600 text-sm">
                {productDe.ratingsAverage}
              </span>

              <span className="text-gray-400 text-sm">
                ({productDe.ratingsQuantity} Reviews)
              </span>
            </div>

            <p className="text-gray-500 text-base leading-8">
              {productDe.description}
            </p>

            <div className="border-t border-gray-100"></div>

            <div className="flex flex-wrap justify-between items-center gap-4">
              <div>
                <p className="text-gray-400 text-sm mb-1">Price</p>

                <h3 className="text-2xl font-bold text-purple-700">
                  {productDe.price} EGP
                </h3>
              </div>

              <div>
                <p className="text-gray-400 text-sm mb-1">Available Quantity</p>

                <h3 className="text-lg font-semibold text-gray-700">
                  {productDe.quantity}
                </h3>
              </div>
            </div>

            <button
              onClick={Cart}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-xl font-semibold transition-all duration-300 shadow-sm hover:shadow-lg mt-2 cursor-pointer"
            >
              <i className="fa-solid fa-cart-shopping mr-2"></i>
              Add To Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
