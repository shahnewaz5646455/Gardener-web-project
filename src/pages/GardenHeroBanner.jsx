import React from "react";
import { useTypewriter } from "react-simple-typewriter";
import Lottie from "lottie-react";
import treeanimation from '../assets/treeanimation.json';
import { Link } from "react-router";
const GardenHeroBanner = () => {
  const [text] = useTypewriter({
    words: [
      "Grow Green, Live Clean 🌿",
      "Share Your Garden Tips 💬",
      "Discover Expert Gardeners 👩‍🌾"
    ],
    loop: true,
    delaySpeed: 2000,
  });

  return (
    <div className="flex w-11/12 mx-auto flex-col md:flex-row items-center gap-6 px-6 my-6 py-10 rounded-xl shadow-md">
      <div className="flex-1 text-center md:text-left">
        <h1 className="text-4xl font-bold text-green-500 mb-4">
          {text}
        </h1>
        <p className=" mb-6">
          Join our community of nature lovers and contribute your gardening knowledge today!
        </p>
        <Link to="/shareTips">
        <button className="bg-green-400 text-xl hover:bg-green-500 text-white px-6 py-2 rounded-lg font-bold transition">
          Share a Tip 🌿
        </button>
        </Link>
      </div>
      <div className="w-full md:w-1/2">
        <Lottie animationData={treeanimation}></Lottie>
      </div>
    </div>
  );
};

export default GardenHeroBanner;
