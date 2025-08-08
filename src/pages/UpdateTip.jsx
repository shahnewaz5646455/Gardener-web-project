import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { use } from "react";
import { useLoaderData, useNavigate, useParams } from "react-router";
import Swal from "sweetalert2";
import { Authcontext } from "../contexts/Authprovider";

const UpdateTipPage = () => {
  const data = useLoaderData();
  const { darkMood } = use(Authcontext);
  const { id } = useParams();
  const navigate = useNavigate();
  const updatetips = data.find((item) => item._id == id);

  // Redirect to error page if tip not found
  useEffect(() => {
    if (!updatetips) {
      navigate("/*", { replace: true });
    }
  }, [updatetips, navigate]);

  const handleUpdate = (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const updatedTips = Object.fromEntries(formData.entries());

    fetch(`https://server-eta-three-60.vercel.app/updatetips/${id}`, {
      method: "PUT",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(updatedTips),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.modifiedCount) {
          Swal.fire({
            position: "top-center",
            icon: "success",
            title: "Tips Updated Successfully.",
            showConfirmButton: false,
            timer: 1500,
          });
          navigate("/myTips");
        }
      });
  };

  if (!updatetips) {
    // Optionally render nothing or a loader while redirecting
    return null;
  }

  return (
    <div className={`max-w-4xl mx-auto px-4 py-10`}>
      <h2
        className="text-3xl font-extrabold text-center text-green-500 mb-8 tracking-tight drop-shadow flex items-center justify-center gap-2"
        data-aos="fade-down"
      >
        <span className="inline-block animate-bounce">✏️</span> Update Your
        Garden Tip
      </h2>

      <form
        onSubmit={handleUpdate}
        className={`p-8 rounded-3xl shadow-2xl space-y-7 border border-green-100 `}
        data-aos="fade-up"
      >
        {/* ...existing form fields... */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block mb-1 font-semibold text-green-700 dark:text-green-500">
              Title
            </label>
            <input
              type="text"
              name="title"
              defaultValue={updatetips.title}
              required
              className="w-full border border-green-200 dark:border-green-700 px-4 py-2 rounded-lg bg-white/80 dark:bg-green-900/80 text-green-900 dark:text-green-100 placeholder:text-green-400 dark:placeholder:text-green-300 focus:outline-none focus:ring-2 focus:ring-green-400 transition"
              placeholder="Tip Title"
            />
          </div>
          <div>
            <label className="block mb-1 font-semibold text-green-700 dark:text-green-200">
              Plant Type / Topic
            </label>
            <input
              type="text"
              name="topic"
              defaultValue={updatetips.topic}
              required
              className="w-full border border-green-200 dark:border-green-700 px-4 py-2 rounded-lg bg-white/80 dark:bg-green-900/80 text-green-900 dark:text-green-100 placeholder:text-green-400 dark:placeholder:text-green-300 focus:outline-none focus:ring-2 focus:ring-green-400 transition"
              placeholder="Plant Type or Topic"
            />
          </div>
          <div>
            <label className="block mb-1 font-semibold text-green-700 dark:text-green-200">
              Difficulty Level
            </label>
            <select
              name="difficulty"
              defaultValue={updatetips.difficulty}
              required
              className="w-full border border-green-200 dark:border-green-700 px-4 py-2 rounded-lg bg-white/80 dark:bg-green-900/80 text-green-900 dark:text-green-100 focus:outline-none focus:ring-2 focus:ring-green-400 transition"
            >
              <option>Easy</option>
              <option>Medium</option>
              <option>Hard</option>
            </select>
          </div>
          <div>
            <label className="block mb-1 font-semibold text-green-700 dark:text-green-200">
              Category
            </label>
            <select
              name="category"
              defaultValue={updatetips.category}
              required
              className="w-full border border-green-200 dark:border-green-700 px-4 py-2 rounded-lg bg-white/80 dark:bg-green-900/80 text-green-900 dark:text-green-100 focus:outline-none focus:ring-2 focus:ring-green-400 transition"
            >
              <option>Composting</option>
              <option>Plant Care</option>
              <option>Indoor Gardening</option>
              <option>Vertical Gardening</option>
            </select>
          </div>
          <div>
            <label className="block mb-1 font-semibold text-green-700 dark:text-green-200">
              Availability
            </label>
            <select
              name="availability"
              defaultValue={updatetips.availability}
              required
              className="w-full border border-green-200 dark:border-green-700 px-4 py-2 rounded-lg bg-white/80 dark:bg-green-900/80 text-green-900 dark:text-green-100 focus:outline-none focus:ring-2 focus:ring-green-400 transition"
            >
              <option>Public</option>
              <option>Hidden</option>
            </select>
          </div>
          <div>
            <label className="block mb-1 font-semibold text-green-700 dark:text-green-200">
              Image URL
            </label>
            <input
              type="text"
              name="imageUrl"
              defaultValue={updatetips.imageUrl}
              className="w-full border border-green-200 dark:border-green-700 px-4 py-2 rounded-lg bg-white/80 dark:bg-green-900/80 text-green-900 dark:text-green-100 placeholder:text-green-400 dark:placeholder:text-green-300 focus:outline-none focus:ring-2 focus:ring-green-400 transition"
              placeholder="Paste image URL"
            />
          </div>
          {/* ...rest of your form fields... */}
          {/* (No changes needed here, keep your existing form fields) */}
        </div>
        {/* ...rest of your form... */}
        <div>
          <label className="block mb-1 font-semibold text-green-700 dark:text-green-500">
            Description
          </label>
          <textarea
            name="description"
            rows="5"
            defaultValue={updatetips.description}
            required
            className="w-full border border-green-200 dark:border-green-700 px-4 py-2 rounded-lg bg-white/80 dark:bg-green-900/80 text-green-900 dark:text-green-100 placeholder:text-green-400 dark:placeholder:text-green-300 focus:outline-none focus:ring-2 focus:ring-green-400 transition"
            placeholder="Describe your tip in detail..."
          ></textarea>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
          <div>
            <label className="block mb-1 text-sm text-green-700 dark:text-green-500">
              User Name
            </label>
            <input
              type="text"
              defaultValue={updatetips.name}
              readOnly
              className="w-full border border-green-200 dark:border-green-700 px-4 py-2 rounded-lg bg-gray-100 dark:bg-green-900/60 text-green-900 dark:text-green-100"
            />
          </div>
          <div>
            <label className="block mb-1 text-sm text-green-700 dark:text-green-500">
              User Email
            </label>
            <input
              type="email"
              defaultValue={updatetips.email}
              readOnly
              className="w-full border border-green-200 dark:border-green-700 px-4 py-2 rounded-lg bg-gray-100 dark:bg-green-900/60 text-green-900 dark:text-green-100"
            />
          </div>
        </div>
        <div className="text-center mt-8">
          <button
            type="submit"
            className="bg-gradient-to-r from-green-500 to-green-700 hover:from-green-600 hover:to-green-800 text-white px-8 py-3 rounded-xl font-bold shadow-lg transition-all duration-200 text-lg tracking-wide flex items-center justify-center gap-2"
          >
            ✅ Update Tip
          </button>
        </div>
      </form>
    </div>
  );
};

export default UpdateTipPage;
