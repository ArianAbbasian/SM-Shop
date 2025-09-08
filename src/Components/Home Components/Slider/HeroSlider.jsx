// src/Components/HeroSlider/HeroSlider.jsx
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import MainBtn from "../../Common/Buttons/MainBtn";

const HeroSlider = () => {
  const slides = [
    {
      id: 1,
      image:
        "https://static.nike.com/a/images/w_2880,h_1410,c_fill,f_auto/93d92363-fd2d-4027-8506-5964c116ca1c/image.jpg",
      title: "Summer Collection",
      subtitle: "Discover the latest trends",
      cta: "Shop Now",
    },
    {
      id: 2,
      image:
        "https://static.nike.com/a/images/f_auto/dpr_1.3,cs_srgb/h_2278,c_limit/ecb8901f-5b7e-48c3-a4f8-93dd04c36e7b/men-s-shoes-clothing-accessories.jpg",
      title: "New Arrivals",
      subtitle: "Fresh styles for everyone",
      cta: "Explore",
    },
    {
      id: 3,
      image:
        "https://static.nike.com/a/images/f_auto/dpr_1.3,cs_srgb/h_1837,c_limit/5bc68dec-291c-47bc-98a0-68191ae05a7b/nike-just-do-it.png",
      title: "Special Offers",
      subtitle: "Up to 50% off",
      cta: "View Deals",
    },
  ];

  return (
    <div className="w-full h-96 md:h-[500px] lg:h-[600px] relative">
      <Swiper
        spaceBetween={0}
        centeredSlides={true}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
          dynamicBullets: true,
        }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
        className="w-[98%] h-full rounded-3xl"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="relative w-full h-full">
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                <div className="text-center text-white px-4">
                  <h2 className="text-3xl md:text-5xl font-bold mb-4">
                    {slide.title}
                  </h2>
                  <p className="text-lg md:text-xl mb-6">{slide.subtitle}</p>

                  <MainBtn title={slide.cta} />
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default HeroSlider;
