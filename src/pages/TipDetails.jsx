import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { useNavigate, useParams } from "react-router";

const TipDetailsPage = () => {
  const { id } = useParams();
  const [tip, setTip] = useState(null);
  const navigate = useNavigate();
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);

  useEffect(() => {
    AOS.init({ duration: 800 });
    const loadTip = async () => {
      try {
        const res = await fetch(
          `https://server-eta-three-60.vercel.app/mytips/${id}`
        );
        if (!res.ok) throw new Error("Failed to fetch tip");
        const data = await res.json();
        setTip(data);
        setLikeCount(data.totalLike || 0);
      } catch (error) {
        setTip(null);
        navigate("/*");
        console.log(error);
      }
    };
    loadTip();
  }, [id,navigate]);

  const toggleLike = async () => {
    if (!tip) return;
    const newLiked = !liked;
    setLiked(newLiked);

    // Update like count locally for instant feedback
    const updatedLikeCount = newLiked
      ? likeCount + 1
      : Math.max(likeCount - 1, 0);
    setLikeCount(updatedLikeCount);

    // Patch to backend
    try {
      await fetch(
        `https://server-nl6ps00up-shahnewaz5646455s-projects.vercel.app//tipslikes/${id}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ totalLike: updatedLikeCount }),
        }
      );
    } catch (err) {
      // Optionally revert like on error
      console.log(err);
      setLiked(!newLiked);
      setLikeCount(likeCount);
    }
  };

  if (!tip)
    return (
      <div className="text-center text-green-500 min-h-screen py-10">
        <span className="loading loading-bars loading-xl"></span>
      </div>
    );

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <div className="p-6 rounded-xl shadow-md space-y-6" data-aos="fade-up">
        <div className="flex flex-col md:flex-row gap-6">
          <img
            src={tip.imageUrl}
            alt={tip.title}
            className="w-full md:w-1/2 h-auto rounded-lg shadow-sm"
          />

          <div className="flex-1 space-y-3">
            <h1 className="text-3xl font-bold text-green-500">{tip.title}</h1>
            <p>
              <strong>Plant Type/Topic:</strong> {tip.topic}
            </p>
            <p>
              <strong>Difficulty:</strong>{" "}
              <span
                className={`inline-block px-3 py-1 text-sm rounded-full ${
                  tip.difficulty === "Easy"
                    ? "bg-green-100 text-green-700"
                    : tip.difficulty === "Medium"
                    ? "bg-yellow-100 text-yellow-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {tip.difficulty}
              </span>
            </p>
            <p>
              <strong>Category:</strong> {tip.category}
            </p>
            <p>
              <strong>Availability:</strong> {tip.availability}
            </p>
            <p>
              <strong>Submitted by:</strong> {tip.name} ({tip.email})
            </p>
            <div className="mt-4 flex items-center gap-4">
              <button
                onClick={toggleLike}
                className="flex font-bold items-center gap-2 text-lg text-red-500 hover:scale-105 transition-all"
              >
                {liked ? <FaHeart /> : <FaRegHeart />}
                {liked ? "Liked" : "Like"}
              </button>
              <span className="text-green-600 font-semibold">
                {likeCount} {likeCount === 1 ? "Like" : "Likes"}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-6">
          <h3 className="text-xl font-semibold mb-2">Description</h3>
          <p className="leading-relaxed">{tip.description}</p>
        </div>
      </div>
    </div>
  );
};

export default TipDetailsPage;
