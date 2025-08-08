import React, { use, useState } from "react";
import { Authcontext } from "../contexts/Authprovider";
import { getAuth, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import app from "../firebase/firebase.config";
import { Link, useLocation, useNavigate } from "react-router";
import { ToastContainer, toast } from "react-toastify";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";

export default function Register() {
  const { createUsers, setUser,  updateUserProfile } =
    use(Authcontext);
  const auth = getAuth(app);
  const navigate = useNavigate();
  const provider = new GoogleAuthProvider();
  const location = useLocation();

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
    const name = form.name.value;
    const email = form.email.value;
    const password = form.password.value;
    const photourl = form.photourl.value;

    // Password validation
    const passwordRegex = /^(?=.*[A-Z])(?=.*[a-z]).{6,}$/;
    if (!passwordRegex.test(password)) {
      toast.error(
        "Password must be at least 8 characters long, contain at least one uppercase letter,  one lowercase letter and one Special character."
      );
      return;
    }

    createUsers(email, password)
      .then((result) => {
        const user = result.user;
        updateUserProfile({ displayName: name, photoURL: photourl })
          .then(() => {
            setUser({ ...user, displayName: name, photoURL: photourl });
            form.reset();
            toast.success("Registration successful!");
            navigate("/");
          })
          .catch((error) => {
            toast.error(error.message);
            setUser(user);
          });
      })
      .catch((error) => {
        const errorMessage = error.message;
        toast.error(errorMessage);
      });
  };

  const [showpass, setShowpass] = useState(false);

  return (
    <div
      className={`flex justify-center items-center min-h-screen px-4 py-6 bg-gradient-to-br `}
    >
      <div className="w-full max-w-md flex flex-col py-4 items-center">
        <form
          onSubmit={handleSubmit}
          className={`w-full p-8 rounded-3xl shadow-2xl space-y-7 border border-green-100 $`}
        >
          <h2 className="text-3xl font-extrabold text-center text-green-600 mb-2 tracking-wide font-sans">
            <span className="inline-block animate-bounce">🌱</span> Register
          </h2>

          {/* Name Input */}
          <div className="space-y-2">
            <label
              htmlFor="name"
              className="block text-sm font-semibold text-green-700 dark:text-green-500"
            >
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              className="w-full px-4 py-2 border border-green-200 dark:border-green-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 bg-white/80 dark:bg-green-900/80 text-green-900 dark:text-green-100 placeholder:italic placeholder:text-green-400 dark:placeholder:text-green-300 transition"
              placeholder="John Doe"
            />
          </div>

          {/* Photo URL Input */}
          <div className="space-y-2">
            <label
              htmlFor="photourl"
              className="block text-sm font-semibold text-green-700 dark:text-green-500"
            >
              Photo URL
            </label>
            <input
              type="text"
              name="photourl"
              id="photourl"
              required
              className="w-full px-4 py-2 border border-green-200 dark:border-green-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 bg-white/80 dark:bg-green-900/80 text-green-900 dark:text-green-100 placeholder:italic placeholder:text-green-400 dark:placeholder:text-green-300 transition"
              placeholder="Paste your photo URL"
            />
          </div>

          {/* Email Input */}
          <div className="space-y-2">
            <label
              htmlFor="email"
              className="block text-sm font-semibold text-green-700 dark:text-green-500"
            >
              Email
            </label>
            <input
              type="email"
              name="email"
              id="email"
              required
              className="w-full px-4 py-2 border border-green-200 dark:border-green-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 bg-white/80 dark:bg-green-900/80 text-green-900 dark:text-green-100 placeholder:italic placeholder:text-green-400 dark:placeholder:text-green-300 transition"
              placeholder="you@example.com"
            />
          </div>

          {/* Password Input */}
          <div className="space-y-2">
            <label
              htmlFor="password"
              className="block text-sm font-semibold text-green-700 dark:text-green-500"
            >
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

          {/* Register Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-green-500 to-green-700 hover:from-green-600 hover:to-green-800 text-white font-bold py-2.5 rounded-xl shadow-lg transition-all duration-200 text-lg tracking-wide flex items-center justify-center gap-2"
          >
            Register
          </button>

          {/* Login Link */}
          <p className="text-center text-sm font-semibold text-green-700 dark:text-green-500">
            Already have an account?{" "}
            <Link to="/login" className="text-red-600 hover:underline">
              Login
            </Link>
          </p>
        </form>

        {/* Google Login Button */}
        <button
          onClick={handleGoogleLogin}
          className="w-full bg-white dark:bg-green-800 text-black dark:text-white border-2 border-green-400 shadow-lg font-bold flex justify-center items-center gap-2 mt-5 py-2.5 rounded-xl hover:bg-green-100 dark:hover:bg-green-700 transition-all duration-200 text-lg"
        >
          <FcGoogle size={28} />
          <span>Register with Google</span>
        </button>
        <ToastContainer />
      </div>
    </div>
  );
}
