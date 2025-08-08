import React, { use } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import AOS from "aos";
import "aos/dist/aos.css";
import "swiper/css/effect-flip";
import { Authcontext } from "../contexts/Authprovider";
import { Link } from "react-router";

// Psychological palette: soft green, warm yellow, gentle blue, and white overlays for calm, trust, and energy.
const overlayGradient =
  "linear-gradient(120deg, rgba(34,197,94,0.65) 0%, rgba(253,224,71,0.45) 50%, rgba(59,130,246,0.35) 100%)";

export default function Slider({ slides }) {
  const { darkMood } = use(Authcontext);

  return (
    <div className="flex flex-col lg:flex-row mt-3 mb-3 w-full lg:space-x-8 overflow-hidden">
      <div className="w-full mx-auto">
        <div className="w-full h-[300px] sm:h-[400px] lg:h-[500px] mx-auto">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={20}
            slidesPerView={1}
            navigation
            pagination={{ clickable: true }}
            autoplay={{ delay: 3500, disableOnInteraction: false }}
            loop={true}
            className="w-11/12 rounded-2xl object-cover overflow-hidden shadow-2xl"
          >
            {slides.map((item, index) => (
              <SwiperSlide key={index}>
                <div
                  className="w-full mx-auto h-[300px] sm:h-[400px] lg:h-[500px] flex items-center justify-center relative rounded-2xl overflow-hidden"
                  style={{
                    backgroundImage: `url(${item.imgUrl})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                >
                  {/* Gradient overlay for psychological effect */}
                  <div
                    className="absolute inset-0 z-10"
                    style={{
                      background: overlayGradient,
                      mixBlendMode: "multiply",
                    }}
                  ></div>
                  <div className="absolute inset-0 flex flex-col space-y-7 items-center justify-center z-20">
                    <h2 className="text-white text-center font-sans text-2xl sm:text-3xl lg:text-4xl font-semibold drop-shadow-2xl px-4 tracking-wide">
                      {item.heading}
                    </h2>
                    <Link to="/BrowseTips">
                      <button className="px-8 py-2 rounded-lg font-bold border-2 border-green-500   text-white shadow-lg transition-all duration-200 text-lg backdrop-blur-md hover:scale-105">
                        Explore
                      </button>
                    </Link>
                  </div>
                  {/* Decorative soft blur circles for extra appeal */}
                  <div className="absolute -top-10 -left-10 w-40 h-40 bg-green-300/30 rounded-full blur-2xl z-0"></div>
                  <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-yellow-200/30 rounded-full blur-2xl z-0"></div>
                  <div className="absolute top-1/2 left-1/2 w-32 h-32 bg-blue-200/30 rounded-full blur-2xl z-0"></div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </div>
  );
}