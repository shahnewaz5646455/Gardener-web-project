import React, { useEffect, use } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { Authcontext } from "../contexts/Authprovider";
import { toast } from "react-toastify";
import { useNavigate } from "react-router";

const ShareTipForm = () => {
  const { user, darkMode } = use(Authcontext);
  const navigate=useNavigate();

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const handleSubmit = async (e) => {
  e.preventDefault();
  const form = e.target;
  const formData = new FormData(form);
  const newTips = Object.fromEntries(formData.entries());
  newTips.totalLike = 0;

  try {
    const res = await fetch("https://server-eta-three-60.vercel.app/addtips", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(newTips),
    });
    const data = await res.json();
    if (data.insertedId || data._id) {
      toast.success("Tip added!");
      navigate("/myTips");
    } else {
      toast.error("Failed to add tip.");
    }
  } catch (err) {
    toast.error("Error posting tip.");
    console.error(err);
  }
};
  return (
    <div
      className={`max-w-3xl mx-auto p-4 sm:p-8 shadow-2xl rounded-3xl my-10 bg-gradient-to-br ${
        darkMode
          ? "from-gray-100 via-green-100 to-green-300"
          : "from-gray-800 via-gray-700 to-gray-600"
      }`}
      data-aos="fade-up"
    >
      <h2
        className="text-3xl sm:text-4xl font-extrabold text-center text-green-400 mb-8 tracking-tight font-sans"
        data-aos="fade-down"
      >
        <span className="inline-block animate-bounce">🌱</span> Share a Garden
        Tip
      </h2>

      <form
        onSubmit={handleSubmit}
        className="space-y-5"
        data-aos="fade-up"
        data-aos-delay="200"
      >
        <div>
          <label className="block text-sm font-semibold mb-1 text-green-700 dark:text-green-500">
            Title
          </label>
          <input
            type="text"
            name="title"
            placeholder="e.g., How I Grow Tomatoes Indoors"
            className="w-full border border-green-200 dark:border-green-800 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 bg-white/80 dark:bg-green-900/80 text-green-900 dark:text-green-100 placeholder:italic placeholder:text-green-400 dark:placeholder:text-green-300 transition"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-1 text-green-700 dark:text-green-500">
            Plant Type / Topic
          </label>
          <input
            type="text"
            name="topic"
            placeholder="Tomatoes, Herbs, Balcony Plants etc."
            className="w-full border border-green-200 dark:border-green-700 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 bg-white/80 dark:bg-green-900/80 text-green-900 dark:text-green-100 placeholder:italic placeholder:text-green-400 dark:placeholder:text-green-300 transition"
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold mb-1 text-green-700 dark:text-green-500">
              Difficulty Level
            </label>
            <select
              name="difficulty"
              className={`w-full border border-green-200 dark:border-green-700 ${
                darkMode
                  ? "bg-green-900/80 text-green-100"
                  : "bg-white/80 text-green-900"
              } px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 transition`}
            >
              <option>Easy</option>
              <option>Medium</option>
              <option>Hard</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1 text-green-700 dark:text-green-500">
              Category
            </label>
            <select
              name="category"
              className={`w-full border border-green-200 dark:border-green-700 ${
                darkMode
                  ? "bg-green-900/80 text-green-100"
                  : "bg-white/80 text-green-900"
              } px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 transition`}
            >
              <option>Composting</option>
              <option>Plant Care</option>
              <option>Vertical Gardening</option>
              <option>Soil Health</option>
              <option>Urban Gardening</option>
              <option>Hydroponics</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold mb-1 text-green-700 dark:text-green-500">
            Description
          </label>
          <textarea
            name="description"
            placeholder="Describe your tip in detail... 🌸"
            className="w-full border border-green-200 dark:border-green-700 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 bg-white/80 dark:bg-green-900/80 text-green-900 dark:text-green-100 placeholder:italic placeholder:text-green-400 dark:placeholder:text-green-300 transition"
            rows={4}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-1 text-green-700 dark:text-green-500">
            Image URL
          </label>
          <input
            type="url"
            name="imageUrl"
            placeholder="Paste a beautiful garden image URL here 🌿"
            className="w-full border border-green-200 dark:border-green-700 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 bg-white/80 dark:bg-green-900/80 text-green-900 dark:text-green-100 placeholder:italic placeholder:text-green-400 dark:placeholder:text-green-300 transition"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-1 text-green-700 dark:text-green-500">
            Availability
          </label>
          <select
            name="availability"
            className="w-full border border-green-200 dark:border-green-700 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 bg-white/80 dark:bg-green-900/80 text-green-900 dark:text-green-100 transition"
          >
            <option>Public</option>
            <option>Hidden</option>
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold mb-1 text-green-700 dark:text-green-500">
              User Email
            </label>
            <input
              type="email"
              name="email"
              value={user.email}
              readOnly
              className="w-full border border-green-200 dark:border-green-700 px-4 py-2 rounded-lg cursor-not-allowed bg-gray-100 dark:bg-green-900/60 text-green-900 dark:text-green-100"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1 text-green-700 dark:text-green-500">
              User Name
            </label>
            <input
              type="text"
              name="name"
              value={user.displayName}
              readOnly
              className="w-full border border-green-200 dark:border-green-700 px-4 py-2 rounded-lg cursor-not-allowed bg-gray-100 dark:bg-green-900/60 text-green-900 dark:text-green-100"
            />
          </div>
        </div>

        <div className="pt-4">
          <button
            data-aos="fade-right"
            type="submit"
            className="w-full bg-gradient-to-r from-green-500 to-green-700 hover:from-green-600 hover:to-green-800 text-white font-bold py-3 rounded-xl shadow-lg transition-all duration-200 text-lg tracking-wide flex items-center justify-center gap-2"
          >
            <span className="animate-pulse">🌱</span> Share Ti
          </button>
        </div>
      </form>
    </div>
  );
};

export default ShareTipForm;
