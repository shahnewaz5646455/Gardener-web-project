import React, { useEffect, useState } from "react";
import { Eye } from "lucide-react";
import { Link, useLoaderData } from "react-router";
import AOS from "aos";
import "aos/dist/aos.css";

const DIFFICULTY_LEVELS = ["All", "Easy", "Medium", "Hard"];

const BrowseTips = () => {
  const [tips, setTips] = useState([]);
  const [selectedLevel, setSelectedLevel] = useState("All");
  const [loading, setLoading] = useState(false);
  const data = useLoaderData();
  

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
    // Initial load: show all public tips
    const alltips = data.filter((item) => item.availability === "Public");
    setTips(alltips);
  }, [data]);

  // Handle difficulty filter change
  const handleDifficultyChange = async (e) => {
    const level = e.target.value;
    setSelectedLevel(level);
    setLoading(true);

    if (level === "All") {
      // Show all public tips
      const alltips = data.filter((item) => item.availability === "Public");
      setTips(alltips);
      setLoading(false);
    } else {
      // Fetch filtered tips from API
      try {
        const res = await fetch(
          `https://server-eta-three-60.vercel.app/tips-by-difficulty/${level}`
        );
        if (!res.ok) throw new Error("Failed to fetch tips");
        const filtered = await res.json();
        // Only show public tips
        setTips(filtered.filter((item) => item.availability === "Public"));
      } catch (err) {
        setTips([]);
        console.log(err);
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className="p-6 min-h-screen">
      <h2
        className="text-3xl font-bold text-center text-green-500 mb-6"
        data-aos="fade-down"
      >
        📋 Browse Gardening Tips
      </h2>

      {/* Filter Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-end gap-3 mb-6">
        <label className="font-medium text-green-700 flex items-center gap-2">
          <span className="text-xl">🌱</span> Filter by Difficulty:
        </label>
        <div className="relative w-full sm:w-auto">
          <select
            value={selectedLevel}
            onChange={handleDifficultyChange}
            className="appearance-none border border-green-300 rounded-xl px-5 py-2  text-green-500 font-semibold shadow focus:outline-none focus:ring-2 focus:ring-green-400 transition w-full sm:w-48 cursor-pointer"
          >
            {DIFFICULTY_LEVELS.map((level) => (
              <option key={level} value={level}>
                {level}
              </option>
            ))}
          </select>
          <span className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-green-400 text-lg">
            ▼
          </span>
        </div>
      </div>

      <div data-aos="fade-up" className="overflow-x-auto shadow-lg rounded-lg">
        <table className="min-w-full border-none text-sm md:text-base">
          <thead className="bg-green-600">
            <tr>
              <th className="text-left py-3 px-4">Image</th>
              <th className="text-left py-3 px-4">Title</th>
              <th className="text-left py-3 px-4">Category</th>
              <th className="text-center py-3 px-4">Action</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="4" className="text-center py-8">
                  <span className="loading loading-bars loading-lg text-green-600"></span>
                </td>
              </tr>
            ) : tips.length === 0 ? (
              <tr>
                <td colSpan="4" className="text-center py-4 text-gray-500">
                  No public tips available.
                </td>
              </tr>
            ) : (
              tips.map((tip, index) => (
                <tr
                  key={tip._id || tip.id}
                  className="border-b hover:bg-green-500 transition-all duration-150"
                  data-aos-delay={index * 10}
                >
                  <td className="py-3 px-4">
                    <img
                      src={tip.imageUrl}
                      alt={tip.title}
                      className="w-24 h-16 object-cover rounded-md shadow"
                      onError={(e) => {
                        e.target.src =
                          "https://i.ibb.co/6bQ6qkR/plant-placeholder.jpg";
                      }}
                    />
                  </td>
                  <td className="py-3 px-4 font-medium">{tip.title}</td>
                  <td className="py-3 px-4">{tip.category}</td>
                  <td className="py-3 px-4 text-center">
                    <Link to={`/Tipsdetails/${tip._id}`}>
                      <button
                        className="text-green-600 hover:text-white transition"
                        title="View Tip Details"
                      >
                        <Eye size={22} />
                      </button>
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BrowseTips;
