import React, { useEffect, useState } from "react";
import {
  User,
  Leaf,
  Calendar,
  MapPin,
  ThumbsUp,
  BadgeCheck,
} from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";

const GardenersList = () => {
  const [gardeners, setGardeners] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
    fetch("https://server-eta-three-60.vercel.app/gardener")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch gardeners");
        return res.json();
      })
      .then((data) => setGardeners(data))
      .catch((err) => {
        setGardeners([]);
        console.error("Error fetching gardeners:", err);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="p-2 sm:p-4 md:p-6 min-h-screen bg-gradient-to-br ">
      <h2 className="text-3xl sm:text-4xl font-extrabold mb-8 text-center text-green-500 tracking-tight font-sans drop-shadow">
        <span className="inline-block animate-bounce">🌿</span> Explore
        Gardeners
      </h2>
      {loading ? (
        <div className="flex justify-center items-center min-h-[200px]">
          <span className="loading loading-bars loading-xl text-green-600"></span>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {gardeners.map((gardener, idx) => (
              <div
                key={gardener.id || gardener._id || idx}
                data-aos="fade-up"
                data-aos-delay={idx * 60}
                className=" shadow-2xl rounded-3xl overflow-hidden transition-transform hover:scale-105 hover:shadow-green-300 border border-green-100 dark:border-green-800 flex flex-col"
              >
                <div className="relative">
                  <img
                    src={gardener.image}
                    alt={gardener.name}
                    className="w-full h-44 sm:h-48 object-cover object-center rounded-t-3xl"
                  />
                  {gardener.status === "Active" && (
                    <span className="absolute top-3 right-3 bg-green-500 text-white text-xs px-3 py-1 rounded-full shadow font-semibold animate-pulse">
                      <BadgeCheck size={14} className="inline mr-1" /> Active
                    </span>
                  )}
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <h3 className="text-lg sm:text-xl font-bold text-green-500 flex items-center gap-2">
                      <User size={18} /> {gardener.name}
                    </h3>
                    <div className="text-xs sm:text-sm flex items-center gap-2 text-green-500">
                      <Calendar size={16} /> Age: {gardener.age} •{" "}
                      {gardener.gender}
                    </div>
                    <div className="text-xs sm:text-sm flex items-start gap-2 text-green-500">
                      <Leaf size={16} className="mt-1" /> {gardener.experiences}
                    </div>
                    <div className="text-xs sm:text-sm flex items-center gap-2 text-green-500">
                      <ThumbsUp size={16} /> Tips Shared:{" "}
                      <span className="font-semibold text-green-600">
                        {gardener.sharedTips}
                      </span>
                    </div>
                    {gardener.specialty && (
                      <div className="text-xs sm:text-sm flex items-center gap-2 text-green-500">
                        🌱 <span className="font-semibold">Specialty:</span>{" "}
                        {gardener.specialty}
                      </div>
                    )}
                    {gardener.location && (
                      <div className="text-xs sm:text-sm flex items-center gap-2 text-green-500">
                        <MapPin size={16} /> {gardener.location}
                      </div>
                    )}
                  </div>
                </div>
                <div className="bg-green-800 dark:bg-green-800 px-4 py-2 text-xs text-white  text-center font-medium rounded-b-3xl">
                  {gardener.status === "Active"
                    ? "🌱 Available for tips & advice"
                    : "⏳ Not currently active"}
                </div>
              </div>
            ))}
          </div>
          {gardeners.length === 0 && (
            <div className="text-center text-green-400 mt-16 text-lg font-semibold animate-pulse">
              No gardeners found.
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default GardenersList;
