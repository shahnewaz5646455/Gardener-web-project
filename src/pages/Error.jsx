import React from "react";
import { Link } from "react-router";
import { FaLeaf, FaHome } from "react-icons/fa";

export default function Error() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-green-50 via-white to-green-100 px-4">
      <div className="bg-white/90 rounded-3xl shadow-2xl p-10 flex flex-col items-center space-y-6 border border-green-100">
        <FaLeaf className="text-green-400 text-7xl animate-bounce drop-shadow-lg" />
        <h1 className="text-6xl font-extrabold text-green-600 drop-shadow text-center">404</h1>
        <h2 className="text-2xl font-bold text-green-700 text-center">Oops! Page Not Found</h2>
        <p className="text-green-500 font-semibold text-center max-w-md">
          The page you are looking for doesn't exist or has been moved.<br />
          Let's get you back to the garden!
        </p>
        <Link to="/" className="mt-4">
          <button className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-green-500 to-green-700 hover:from-green-600 hover:to-green-800 text-white font-bold rounded-xl shadow-lg text-lg transition-all duration-200">
            <FaHome className="text-xl" /> Go Home
          </button>
        </Link>
      </div>
    </div>
  );
}