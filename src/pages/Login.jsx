import React, { use, useRef, useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link, useLocation, useNavigate } from "react-router";
import { ToastContainer, toast } from "react-toastify";
import { getAuth, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import app from "../firebase/firebase.config";
import { Authcontext } from "../contexts/Authprovider";

const auth = getAuth(app);

export default function Login() {
  const location = useLocation();
  const navigate = useNavigate();
  const emailref = useRef();
  const provider = new GoogleAuthProvider();
  const { login, setUser} = use(Authcontext);
  const [showpass, setShowpass] = useState(false);

  const handleGoogleLogin = () => {
    signInWithPopup(auth, provider)
      .then((result) => {
        const user = result.user;
        setUser(user);
        navigate(location.state || "/");
        toast.success("Login successful!");
      })
      .catch((error) => {
        const errorMessage = error.message;
        toast.error(errorMessage);
      });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;
    login(email, password)
      .then((result) => {
        const user = result.user;
        setUser(user);
        navigate(location.state || "/");
        toast.success("Login successful!");
      })
      .catch((error) => {
        const errorMessage = error.message;
        toast.error(errorMessage);
      });
  };

  return (
    <div className={`flex justify-center items-center min-h-screen px-4 py-6 bg-gradient-to-br $`}>
      <div className="w-full max-w-md flex flex-col items-center">
        <form
          onSubmit={handleSubmit}
          className={`w-full p-8 rounded-3xl shadow-2xl space-y-7 border border-green-100 `}
          data-aos="fade-up"
        >
          <h2 className="text-3xl font-extrabold text-center text-green-500 mb-2 tracking-wide font-sans">
            <span className="inline-block animate-bounce">🌱</span> Login
          </h2>

          {/* Email Input */}
          <div className="space-y-2">
            <label htmlFor="email" className="block text-sm font-semibold text-green-500 dark:text-green-500">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              ref={emailref}
              required
              className="w-full px-4 py-2 border border-green-200 dark:border-green-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 bg-white/80 dark:bg-green-900/80 text-green-900 dark:text-green-100 placeholder:italic placeholder:text-green-400 dark:placeholder:text-green-300 transition"
              placeholder="you@example.com"
            />
          </div>

          {/* Password Input */}
          <div className="space-y-2">
            <label htmlFor="password" className="block text-sm font-semibold text-green-700 dark:text-green-500">
              Password
            </label>
            <div className="relative">
              <input
                type={showpass ? "text" : "password"}
                name="password"
                id="password"
                pattern="^(?=.*[A-Z])(?=.*[a-z])(?=.*[!@#$%^&*]).{8,}$"
                required
                className="w-full px-4 py-2 border border-green-200 dark:border-green-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 bg-white/80 dark:bg-green-900/80 text-green-900 dark:text-green-100 placeholder:italic placeholder:text-green-400 dark:placeholder:text-green-300 transition"
                placeholder="••••••••"
              />
              {showpass ? (
                <FaEyeSlash
                  onClick={() => setShowpass(!showpass)}
                  className="absolute top-3.5 right-4 cursor-pointer text-green-400"
                  title="Hide Password"
                />
              ) : (
                <FaEye
                  onClick={() => setShowpass(!showpass)}
                  className="absolute top-3.5 right-4 cursor-pointer text-green-400"
                  title="Show Password"
                />
              )}
            </div>
            <p className="text-red-500 text-xs">
              Password must be at least 8 characters, contain at least one
              uppercase, one lowercase letter and a special character.
            </p>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-green-500 to-green-700 hover:from-green-600 hover:to-green-800 text-white font-bold py-2.5 rounded-xl shadow-lg transition-all duration-200 text-lg tracking-wide flex items-center justify-center gap-2"
          >
            Login
          </button>

          {/* Register and Forgot Password Links */}
          <p className="text-center text-sm font-semibold text-green-700 dark:text-green-500">
            Don't have an account?{" "}
            <Link to="/register" className="text-red-600 hover:underline">
              Register
            </Link>
          </p>
        </form>

        {/* Google Login Button */}
        <button
          onClick={handleGoogleLogin}
          className="w-full bg-white dark:bg-green-800 text-black dark:text-white border-2 border-green-400 shadow-lg font-bold flex justify-center items-center gap-2 mt-5 py-2.5 rounded-xl hover:bg-green-100 dark:hover:bg-green-700 transition-all duration-200 text-lg"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <FcGoogle size={28} />
          <span>Login with Google</span>
        </button>
      </div>
      <ToastContainer />
    </div>
  );
}