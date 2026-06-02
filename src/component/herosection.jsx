// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper modules (Pagination and Autoplay)
import { Pagination, Autoplay } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

// Import banner images
import Bannerimg1 from "../assets/slider-01.webp";
import Bannerimg2 from "../assets/slide3.webp";
import Bannerimg3 from "../assets/slide2.webp";

function HeroSlider() {
 
  const sliderData = [
    {
      id: 1,
      image: Bannerimg1,
      season: "SUMMER 2026",
      title: "New Arrival Collection",
      alignmentClass: "justify-center text-center md:justify-start md:text-left md:pl-[12%] lg:pl-[15%]", 
    },
    {
      id: 2,
      image: Bannerimg2, 
      season: "NEW SEASON",
      title: "Lookbook Collection",
      alignmentClass: "justify-center text-center md:justify-end md:text-right md:pr-[12%] lg:pr-[15%]", 
    },
    {
      id: 3,
      image: Bannerimg3, 
      season: "SUMMER SALE",
      title: "Save up to 70%",
      alignmentClass: "justify-center text-center md:justify-start md:text-left md:pl-[12%] lg:pl-[15%]", 
    },
  ];

  return (

    <div className="w-full h-[450px] sm:h-[550px] md:h-[650px] lg:h-[700px]">
      <Swiper
        modules={[Pagination, Autoplay]}
        slidesPerView={1}
        pagination={{ clickable: true }}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        className="h-full"
      >
        {sliderData.map((slide) => (
          <SwiperSlide key={slide.id}>
            
            <div
              style={{ backgroundImage: `url(${slide.image})` }}
              className={`bg-cover bg-center h-full flex items-center w-full px-6 md:px-0 transition-all duration-300 ${slide.alignmentClass}`}
            >
              <div className="max-w-xs sm:max-w-xl md:max-w-2xl lg:max-w-3xl px-2">
                
                <p className="text-gray-800 tracking-wide text-sm sm:text-lg md:text-lg lg:text-2xl font-semibold uppercase">
                  {slide.season}
                </p>
                
               
                <h1 className="text-gray-800 tracking-tight leading-tight sm:tracking-wide text-xl sm:text-4xl md:text-3xl lg:text-[55px] font-semibold pb-3 sm:pb-4">
                  {slide.title}
                </h1>
                
                <a
                  href="#"
                  className="inline-block bg-black text-white text-xs sm:text-sm md:text-base py-2.5 px-6 sm:py-3 sm:px-8 rounded-full hover:bg-blue-500 transition duration-300 font-medium tracking-wider uppercase shadow-sm"
                >
                  Explore now
                </a>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

export default HeroSlider;