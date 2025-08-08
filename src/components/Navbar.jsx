import { Link, useNavigate, useLocation } from "react-router";
import { Authcontext } from "../contexts/Authprovider";
import { use } from "react";
import { ToastContainer, toast } from "react-toastify";
import {
  FaLeaf,
  FaSignOutAlt,
  FaUserCircle,
  FaMoon,
  FaSun,
} from "react-icons/fa";

export default function Navbar() {
  const { setDarkMode, darkMode } = use(Authcontext);
  const handledark = () => {
    setDarkMode(!darkMode);
  };

  const photolink =
    "https://i.postimg.cc/W16VJtrK/undraw-developer-avatar-f6ac.png";
  const navivgate = useNavigate();
  const { user, logout } = use(Authcontext);

  const handleLogout = () => {
    logout()
      .then(() => {
        navivgate("/");
        window.location.href = "/";
        toast.warning("You have just log out!");
      })
      .catch((error) => {
        const errorMessage = error.message;
        toast.error(errorMessage);
      });
  };
  const location = useLocation();
  const isActive = (path) => location.pathname === path;
  return (
    <div className="navbar bg-gradient-to-r  shadow-lg rounded-b-xl font-sans">
      {/* Navbar Start */}
      <div className="navbar-start">
        <div className="dropdown">
          <div
            tabIndex={0}
            role="button"
            className="btn btn-ghost  text-green-500 hover:bg-green-200 lg:hidden"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </div>
          <ul
            tabIndex={0}
            className={`menu ${darkMode?"bg-gray-50":"bg-[#1d232a]"} menu-sm dropdown-content text-lg rounded-box z-10 mt-3 w-52 p-2 shadow-lg border border-green-100`}
          >
            <li>
              <Link to="/" className="hover:text-green-600">
                Home
              </Link>
            </li>
            <li>
              <Link to="/explore_gardener" className="hover:text-green-600">
                Explore Gardeners
              </Link>
            </li>
            <li>
              <Link to="/BrowseTips" className="hover:text-green-600">
                Browse Tips
              </Link>
            </li>
            <li>
              <Link to="/shareTips" className="hover:text-green-600">
                Share a Garden Tip
              </Link>
            </li>
            <li>
              <Link to="/myTips" className="hover:text-green-600">
                My Tips
              </Link>
            </li>
          </ul>
        </div>
        <Link to="/" className="flex items-center gap-2 ml-2">
          <FaLeaf className="text-green-400 text-2xl drop-shadow" />
          <span className="text-xl hidden md:block myfont text-green-500 tracking-wide logo-font">
            GardenApp
          </span>
        </Link>
      </div>

      {/* Navbar Center */}
      <div className="navbar-center md:hidden hidden lg:flex">
        <ul className="menu menu-horizontal px-1 gap-5 text-lg font-medium">
          <li>
            <Link
              to="/"
              className={`transition ${isActive("/") ? "text-white bg-green-500 rounded px-3 py-1 shadow" : "hover:text-green-400"}`}
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/explore_gardener"
              className={`transition ${isActive("/explore_gardener") ? "text-white bg-green-500 rounded px-3 py-1 shadow" : "hover:text-green-400"}`}
            >
              Explore Gardeners
            </Link>
          </li>
          <li>
           <Link
              to="/BrowseTips"
              className={`transition ${isActive("/BrowseTips") ? "text-white bg-green-500 rounded px-3 py-1 shadow" : "hover:text-green-400"}`}
            >
              Browse Tips
            </Link>
          </li>
          <li>
            <Link
              to="/shareTips"
              className={`transition ${isActive("/shareTips") ? "text-white bg-green-500 rounded px-3 py-1 shadow" : "hover:text-green-400"}`}
            >
              Share a Garden Tip
            </Link>
          </li>
          <li>
            <Link
              to="/myTips"
              className={`transition ${isActive("/myTips") ? "text-white bg-green-500 rounded px-3 py-1 shadow" : "hover:text-green-400"}`}
            >
              My Tips
            </Link>
          </li>
        </ul>
      </div>

      {/* Navbar End */}
      <div className="navbar-end flex items-center gap-2 sm:gap-3 md:gap-4">
        {user ? (
          <div
            className="tooltip tooltip-bottom z-20 flex-shrink-0"
            data-tip={user?.displayName || "Profile"}
          >
            <img
              className="w-9 h-9 sm:w-11 sm:h-11 md:w-12 md:h-12 rounded-full object-cover border-2 border-green-300 shadow-md transition hover:scale-105"
              src={user?.photoURL || photolink}
              alt="User Profile"
              onError={(e) => {
                e.target.src = photolink;
              }}
            />
          </div>
        ) : (
          ""
        )}

        <button
          onClick={handledark}
          className="btn btn-circle btn-sm sm:btn-md bg-green-100 hover:bg-green-200 border-none text-green-700 shadow transition"
          title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
        >
          {darkMode ? (
            <FaMoon className="text-lg" />
          ) : (
            <FaSun className="text-lg" />
          )}
        </button>

        {user ? (
          <button
            className="btn btn-sm sm:btn-md bg-gradient-to-r from-green-400 to-green-600 text-white border-none shadow hover:from-green-500 hover:to-green-700 flex items-center gap-2"
            onClick={handleLogout}
          >
            <FaSignOutAlt className="text-base" />
            <span className="hidden xs:inline">Logout</span>
          </button>
        ) : (
          <>
            <Link
              className="btn btn-sm sm:btn-md bg-green-500 text-white border-none shadow hover:bg-green-600"
              to="/login"
            >
              Login
            </Link>
            <Link
              className="btn btn-sm sm:btn-md bg-green-400 text-white border-none shadow hover:bg-green-500"
              to="/register"
            >
              Register
            </Link>
          </>
        )}
        <ToastContainer />
      </div>
    </div>
  );
}
