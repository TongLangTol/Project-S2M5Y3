import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";
import { FaGithub } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="bg-black text-white py-12">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-10">
          
          {/* Logo & Social */}
          <div>
            <h2 className="text-2xl font-bold mb-6">AMC Anime</h2>

            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-600 flex items-center justify-center hover:bg-blue-500 duration-300"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-600 flex items-center justify-center hover:bg-sky-500 duration-300"
              >
                <FaGithub />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-600 flex items-center justify-center hover:bg-pink-500 duration-300"
              >
                <FaInstagram />
              </a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="uppercase font-bold tracking-wider mb-4">
              Contact Us
            </h3>

            <p className="text-gray-400 mb-2">
              support@amcanimeworld.com
            </p>

            <p className="text-gray-400 mb-2">
              Phnom Penh, Cambodia
            </p>

            <p className="text-gray-400">
              +855 12 345 xxx
            </p>
          </div>

          {/* Subscribe */}
          <div>
            <h3 className="uppercase font-bold tracking-wider mb-4">
              Subscribe
            </h3>

            <p className="text-gray-400 mb-4">
              Get updates about the latest anime releases.
            </p>

            <div className="flex">
              <input
                type="email"
                placeholder="Email"
                className="w-full px-4 py-2 bg-gray-700 text-white outline-none"
              />
              <button className="bg-cyan-500 px-4 hover:bg-cyan-600 duration-300">
                ✉
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Line */}
        <div className="border-t border-gray-600 mt-10 pt-6 text-center text-gray-500 text-sm">
          © 2026 AMCAnimeWorld. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;