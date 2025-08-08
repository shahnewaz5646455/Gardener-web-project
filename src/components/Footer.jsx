import React from "react";
import { Link } from "react-router";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-base-200 text-base-content px-4 py-10 mt-10  shadow-inner">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        {/* Contact Info */}
        <div className="flex flex-col items-center md:items-start gap-2">
          <h3 className="font-bold text-lg text-green-600 mb-1">Contact Us</h3>
          <p className="text-sm">Email: <a href="mailto:info@gardenapp.com" className="text-green-700 hover:underline">info@gardenapp.com</a></p>
          <p className="text-sm">Phone: <a href="tel:+1234567890" className="text-green-700 hover:underline">+1 234 567 890</a></p>
          <p className="text-sm">123 Garden Lane, Green City</p>
        </div>

        {/* Navigation Links */}
        <nav className="flex flex-col items-center gap-2 md:gap-1">
          <h3 className="font-bold text-lg text-green-600 mb-1">Quick Links</h3>
          <div className="flex flex-wrap justify-center gap-3 text-base font-medium">
            <Link to="/" className="hover:text-green-600 transition">Home</Link>
            <Link to="/explore_gardener" className="hover:text-green-600 transition">Explore Gardeners</Link>
            <Link to="/BrowseTips" className="hover:text-green-600 transition">Browse Tips</Link>
            <Link to="/shareTips" className="hover:text-green-600 transition">Share a Garden Tip</Link>
            <Link to="/myTips" className="hover:text-green-600 transition">My Tips</Link>
            <Link to="/terms" className="hover:text-green-600 transition">Terms</Link>
          </div>
        </nav>

        {/* Social Links */}
        <div className="flex flex-col items-center gap-2">
          <h3 className="font-bold text-lg text-green-600 mb-1">Follow Us</h3>
          <div className="flex gap-4">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook"
              className="bg-green-100 hover:bg-green-500 hover:text-white text-green-600 p-2 rounded-full transition shadow">
              <FaFacebookF size={20} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter"
              className="bg-green-100 hover:bg-green-500 hover:text-white text-green-600 p-2 rounded-full transition shadow">
              <FaTwitter size={20} />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram"
              className="bg-green-100 hover:bg-green-500 hover:text-white text-green-600 p-2 rounded-full transition shadow">
              <FaInstagram size={20} />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-base-300 mt-8 pt-4 text-center text-sm text-gray-500">
        <span>
          &copy; {new Date().getFullYear()} Garden App. All rights reserved.
        </span>
      </div>
    </footer>
  );
}