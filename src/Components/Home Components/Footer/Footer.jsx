import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaGithub } from "react-icons/fa";
import { useDarkMode } from "../../../Hooks/useDarkMode";

const Footer = () => {
  const { isDark, toggleDarkMode } = useDarkMode();

  return (
    <footer
      className={`mt-20 transition-colors duration-500 ${
        isDark ? " text-gray-100" : " text-gray-700"
      }`}
    >
      {/* TOP SECTION */}
      <div className="container mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* BRAND */}
        <div>
          <h2
            className={`text-2xl font-bold ${
              isDark ? "text-white" : "text-gray-900"
            }`}
          >
            SM-Shop
          </h2>
          <p className="mt-3 text-sm leading-relaxed">
            Discover the latest trends and shop with confidence.
            <br />
            We bring you the best products with premium quality.
          </p>

          {/* Dark Mode Toggle */}
          <button
            onClick={toggleDarkMode}
            className="mt-5 px-4 py-2 rounded-lg shadow-md transition-all duration-300 flex items-center gap-2
              bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:opacity-90"
          >
            {isDark ? "☀ Light Mode" : "🌙 Dark Mode"}
          </button>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h3
            className={`text-lg font-semibold mb-4 ${
              isDark ? "text-gray-100" : "text-gray-900"
            }`}
          >
            Quick Links
          </h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a
                href="/"
                className="hover:text-blue-500 transition-colors duration-300"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="/shop"
                className="hover:text-blue-500 transition-colors duration-300"
              >
                Shop
              </a>
            </li>
            <li>
              <a
                href="/about"
                className="hover:text-blue-500 transition-colors duration-300"
              >
                About Us
              </a>
            </li>
            <li>
              <a
                href="/contact"
                className="hover:text-blue-500 transition-colors duration-300"
              >
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* SOCIAL MEDIA */}
        <div>
          <h3
            className={`text-lg font-semibold mb-4 ${
              isDark ? "text-gray-100" : "text-gray-900"
            }`}
          >
            Follow ME (Arian Abbasian)
          </h3>
          <div className="flex space-x-4">
            <a
              href="/"
              className="w-10 h-10 rounded-full flex items-center justify-center shadow-md transition-transform duration-300 hover:scale-110 bg-blue-600 text-white"
            >
              <FaFacebookF />
            </a>
            <a
              href="/"
              className="w-10 h-10 rounded-full flex items-center justify-center shadow-md transition-transform duration-300 hover:scale-110 bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 text-white"
            >
              <FaInstagram />
            </a>
            <a
              href="/"
              className="w-10 h-10 rounded-full flex items-center justify-center shadow-md transition-transform duration-300 hover:scale-110 bg-sky-500 text-white"
            >
              <FaTwitter />
            </a>
            <a
              href="/"
              className="w-10 h-10 rounded-full flex items-center justify-center shadow-md transition-transform duration-300 hover:scale-110 bg-gray-800 text-white"
            >
              <FaGithub />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
