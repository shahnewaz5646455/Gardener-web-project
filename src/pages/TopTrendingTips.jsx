import React, { useEffect, useState } from "react";
import { FaLeaf, FaRegSmileBeam } from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";

const TopTrendingTips = () => {
  const [tips, setTips] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
    fetch("https://server-eta-three-60.vercel.app/mytipslimit")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch trending tips");
        return res.json();
      })
      .then((data) => setTips(data))
      .catch((err) => console.error("Error fetching trending tips:", err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="py-10 px-2 sm:px-4 max-w-7xl mx-auto font-sans">
      <h2 className="text-3xl sm:text-4xl myfont text-center text-green-600 mb-8 tracking-tight drop-shadow flex items-center justify-center gap-2">
        <span className="inline-block animate-bounce">🔥</span> Top Trending
        Tips
      </h2>

      {loading ? (
        <div className="flex justify-center items-center min-h-[200px]">
          <span className="loading loading-bars loading-xl text-green-600"></span>
        </div>
      ) : tips.length === 0 ? (
        <div className="flex flex-col items-center justify-center min-h-[200px] text-green-400 text-lg font-semibold animate-pulse">
          <FaRegSmileBeam className="text-4xl mb-2" />
          No trending tips found.
        </div>
      ) : (
        <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
          {tips.map((tip, idx) => (
            <div
              key={tip._id}
              className="shadow-xl  rounded-xl overflow-hidden hover:shadow-green-200 hover:scale-[1.03] transition-all duration-300 flex flex-col "
              style={{ minHeight: "370px" }}
              data-aos="fade-up"
              data-aos-delay={idx * 60}
            >
              <div className="relative">
                <img
                  src={tip.imageUrl}
                  alt={tip.title}
                  loading="lazy"
                  className="w-full h-40 sm:h-48 object-cover object-center rounded-t-xl bg-green-50"
                  onError={(e) => {
                    e.target.src =
                      "https://i.ibb.co/6bQ6qkR/plant-placeholder.jpg";
                  }}
                />
                <span className="absolute top-3 left-3 bg-green-100 text-green-600 px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 shadow">
                  <FaLeaf className="text-green-400" /> {tip.category}
                </span>
              </div>
              <div className="p-4 flex-1 flex flex-col">
                <h3 className="text-lg sm:text-xl font-bold text-green-500 mb-1 flex items-center gap-2">
                  {tip.title}
                </h3>
                <p className="mt-1 text-sm text-green-500 italic line-clamp-3 flex-1">
                  {tip.description || (
                    <span className="text-green-300 italic">
                      No description provided 🌱
                    </span>
                  )}
                </p>
              </div>
              <div className="bg-green-50 px-4 py-2 text-xs text-green-500 text-center font-medium rounded-b-xl">
                Shared by:{" "}
                <span className="font-semibold">{tip.name || "Anonymous"}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TopTrendingTips;
