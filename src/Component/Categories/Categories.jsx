import { Link } from "react-router-dom";
import Loading from "../Loading/Loading";
import useCategory from "./../../Custom Hooks/useCategory";

export default function Categories() {
  // function allCategories() {
  //   return axios.get("https://ecommerce.routemisr.com/api/v1/categories");
  // }

  // const { data, isLoading } = useQuery({
  //   queryKey: ["getAllCategories"],
  //   queryFn: allCategories,
  // });

  const { data, isLoading } = useCategory();
  const allCategory = data?.data.data;

  if (isLoading) {
    return <Loading />;
  }

  return (
    <div className="container mx-auto px-4 py-10">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">
          Shop By Category
        </h2>

        <p className="text-gray-500">Explore our wide range of categories</p>

        <div className="w-20 h-1 bg-purple-600 rounded-full mx-auto mt-4"></div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
        {allCategory.map(function (category) {
          return (
            <div
              key={category._id}
              className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer"
            >
              <div className="h-44 md:h-52 overflow-hidden bg-gray-50">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              <Link to="/product" className="p-4 text-center">
                <h3 className="text-base font-semibold text-gray-800 group-hover:text-purple-600 transition-colors duration-300">
                  {category.name}
                </h3>

                <div className="mt-3 flex justify-center">
                  <span className="text-purple-600 text-sm font-medium flex items-center gap-2">
                    Explore Category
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
