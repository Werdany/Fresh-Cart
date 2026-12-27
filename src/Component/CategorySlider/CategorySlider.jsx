import Slider from "react-slick";
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";
import useCategory from "../../Custom Hooks/useCategory";

const SlickSlider = Slider?.default ?? Slider;

function CategorySlider() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 6,
    slidesToScroll: 3,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: true,
    responsive: [
      {
        breakpoint: 1280,
        settings: {
          slidesToShow: 5,
          slidesToScroll: 2,
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 2,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 360,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  const { data } = useCategory();
  const categories = data?.data.data;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-gray-800">
            Shop By Category
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Explore our different categories
          </p>
        </div>

        <span className="text-purple-600 text-sm font-semibold">
          Categories
        </span>
      </div>

      <div className="category-slider">
        <SlickSlider {...settings}>
          {categories?.map((category) => {
            return (
              <div key={category._id} className="px-2 pb-5">
                <div className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer">
                  <div className="h-36 sm:h-44 overflow-hidden bg-gray-50">
                    <img
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      src={category.image}
                      alt={category.name}
                    />
                  </div>

                  <div className="p-3 text-center">
                    <h5 className="text-sm font-semibold text-gray-700 group-hover:text-purple-600 transition-colors duration-300 truncate">
                      {category.name}
                    </h5>
                  </div>
                </div>
              </div>
            );
          })}
        </SlickSlider>
      </div>
    </div>
  );
}

export default CategorySlider;
