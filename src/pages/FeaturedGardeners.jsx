import React, { useEffect, useState } from "react";
import { FaLeaf, FaStar } from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";

const FeaturedGardeners = () => {
  const [gardeners, setGardeners] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
    fetch("https://server-eta-three-60.vercel.app/active")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch gardeners");
        return res.json();
      })
      .then((data) => setGardeners(data))
      .catch((err) => console.error("Failed to fetch gardeners", err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="py-10 px-2 sm:px-6 w-full max-w-7xl mx-auto font-sans">
      <h2 className="text-3xl sm:text-4xl myfont text-center text-green-600 mb-8 tracking-tight drop-shadow flex items-center justify-center gap-2">
        <FaLeaf className="text-green-400 animate-bounce" /> Featured Gardeners
      </h2>
      {loading ? (
        <div className="flex justify-center items-center min-h-[200px]">
          <span className="loading loading-bars loading-xl text-green-600"></span>
        </div>
      ) : (
        <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-8">
          {gardeners.map((gardener, index) => (
            <div
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 80}
              className="  rounded-3xl shadow-xl p-6 text-center transition hover:shadow-green-200 hover:scale-[1.04] duration-300 border border-green-100 dark:border-green-800 flex flex-col items-center"
            >
              <div className="relative w-full">
                <img
                  src={gardener.image}
                  alt={gardener.name}
                  className="w-full h-44 sm:h-48 object-cover object-center rounded-2xl mb-4 border-2 border-green-100 shadow"
                  onError={(e) => {
                    e.target.src =
                      "https://i.ibb.co/6bQ6qkR/plant-placeholder.jpg";
                  }}
                />
                <FaStar
                  className="absolute top-3 right-3 text-yellow-400 bg-white/80 rounded-full p-1 text-xl shadow"
                  title="Featured"
                />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-green-500 mb-1 flex items-center justify-center gap-2">
                {gardener.name}
              </h3>
              <p className="text-green-500 text-sm mb-2 italic">
                {gardener.specialty}
              </p>
              <span
                className={`inline-block mt-2 px-3 py-1 text-xs rounded-full font-semibold shadow-sm ${
                  gardener.status === "Active"
                    ? "bg-green-100 text-green-600"
                    : "bg-red-100 text-red-600"
                }`}
              >
                {gardener.status}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FeaturedGardeners;
