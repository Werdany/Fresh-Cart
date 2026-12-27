import { useContext } from "react";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import { CartContextProvider } from "../../context/CartContext";
import useProduct from "../../Custom Hooks/useProduct";
import CategorySlider from "./../CategorySlider/CategorySlider";
import HomeSlider from "./../HomeSlider/HomeSlider";
import Loading from "./../Loading/Loading";
export default function Home() {
  // const [products, setUseProducts] = useState(null);
  // function allProducts() {
  //   axios
  //     .get("https://ecommerce.routemisr.com/api/v1/products")
  //     .then(function (response) {
  //       console.log(response.data.data);
  //       setUseProducts(response.data.data);
  //     })
  //     .catch(function (error) {
  //       console.log(error);
  //     });
  // }
  // useEffect(function () {
  //   allProducts();
  // }, []);

  // function allProducts2() {
  //   return axios.get("https://ecommerce.routemisr.com/api/v1/products");
  // }

  // const { data, isLoading } = useQuery({
  //   queryKey: ["allProducts"],
  //   queryFn: allProducts2,
  // });
  const { data, isLoading } = useProduct();
  const products = data?.data.data;

  const { addProductToCart } = useContext(CartContextProvider);

  async function cart(id) {
    const res = await addProductToCart(id);
    if (res) {
      toast.success("Added To Cart", {
        duration: 3000,
        position: "top-center",
      });
    } else {
      toast.error("Error Occoured", {
        duration: 3000,
        position: "top-center",
      });
    }
  }

  if (isLoading) {
    return <Loading />;
  }
  return (
    <>
      <div className="flex flex-col gap-5">
        <HomeSlider />
        <CategorySlider />
      </div>

      <div className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {products.map((product) => (
            <div
              key={product._id}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:-translate-y-1 flex flex-col h-[390px]"
            >
              <Link
                to={`/ProductDetailes/${product._id}`}
                className="relative bg-gray-50 m-2 rounded-xl overflow-hidden h-52 flex items-center justify-center shrink-0"
              >
                <img
                  src={product.imageCover}
                  alt={product.title}
                  className="w-full h-full object-contain p-3 group-hover:scale-105 transition-transform duration-500"
                />
              </Link>

              <div className="px-3 pb-3 pt-1 flex flex-col flex-1">
                <span className="inline-block w-fit bg-purple-50 text-purple-700 text-[11px] font-medium px-3 py-1 rounded-full mb-2">
                  {product.category.name}
                </span>
                <Link to={`/ProductDetailes/${product._id}`}>
                  <h3 className="text-sm font-semibold text-gray-800 line-clamp-2 min-h-10 hover:text-purple-600 transition">
                    {product.title}
                  </h3>
                </Link>
                <div className="flex items-center gap-1.5 mt-2 mb-3">
                  <span className="text-sm text-gray-600">
                    {product.ratingsAverage}
                  </span>
                  <i className="fa-solid fa-star text-amber-400 text-sm"></i>
                </div>
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-sm font-bold text-gray-900">
                    {product.price} EGP
                  </span>
                  <button
                    type="button"
                    onClick={() => cart(product._id)}
                    className="w-10 h-10 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center hover:bg-purple-600 hover:text-white transition-all duration-300"
                  >
                    <i className="fa-solid fa-bag-shopping"></i>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
