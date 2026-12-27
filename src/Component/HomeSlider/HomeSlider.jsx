import Slider from "react-slick";
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";
import img4 from "../../assets/images/slider-2.jpeg";
import img1 from "../../assets/images/slider-image-1.jpeg";
import img2 from "../../assets/images/slider-image-2.jpeg";
import img3 from "../../assets/images/slider-image-3.jpeg";
const SlickSlider = Slider?.default ?? Slider;

export default function HomeSlider() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    autoplaySpeed: 3000,
    pauseOnHover: true,
  };

  return (
    <div className="container mx-auto px-4 pt-5">
      <div className="overflow-hidden rounded-2xl shadow-lg home-slider">
        <SlickSlider {...settings} autoplay>
          <div>
            <img
              className="w-full h-[220px] sm:h-[320px] md:h-[420px] object-cover"
              src={img1}
              alt="Fashion collection"
            />
          </div>

          <div>
            <img
              className="w-full h-[220px] sm:h-[320px] md:h-[420px] object-cover"
              src={img2}
              alt="Fashion collection"
            />
          </div>

          <div>
            <img
              className="w-full h-[220px] sm:h-[320px] md:h-[420px] object-cover"
              src={img3}
              alt="Fashion collection"
            />
          </div>

          <div>
            <img
              className="w-full h-[220px] sm:h-[320px] md:h-[420px] object-cover"
              src={img4}
              alt="Fashion collection"
            />
          </div>
        </SlickSlider>
      </div>
    </div>
  );
}
