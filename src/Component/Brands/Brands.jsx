import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { Link } from "react-router-dom";
import Loading from "../Loading/Loading";

export default function Brands() {
  function getAllBrans() {
    return axios.get("https://ecommerce.routemisr.com/api/v1/brands");
  }
  const { data, isLoading } = useQuery({
    queryKey: ["allBrands"],
    queryFn: getAllBrans,
  });
  if (isLoading) {
    return <Loading />;
  }
  const brands = data?.data.data;
  console.log(brands);
  return (
    <div className="container mx-auto px-4 py-10">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Shop By Brand</h2>

        <p className="text-gray-500">Explore our wide range of brands</p>

        <div className="w-20 h-1 bg-purple-600 rounded-full mx-auto mt-4"></div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
        {brands.map(function (brand) {
          return (
            <div
              key={brand._id}
              className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer"
            >
              <div className="h-44 md:h-52 overflow-hidden bg-gray-50">
                <img
                  src={brand.image}
                  alt={brand.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              <Link to="/product" className="p-4 text-center">
                <h3 className="text-base font-semibold text-gray-800 group-hover:text-purple-600 transition-colors duration-300">
                  {brand.name}
                </h3>

                <div className="mt-3 flex justify-center">
                  <span className="text-purple-600 text-sm font-medium flex items-center gap-2">
                    Explore brand
                    <i className="fa-solid fa-arrow-right text-xs"></i>
                  </span>
                </div>
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
