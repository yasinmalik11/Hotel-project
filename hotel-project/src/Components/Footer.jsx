import React from "react";
// import { Link } from "react-router-dom";
// import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";
// import { FaLocationDot, Fa
// Phone, FaEnvelope } from "react-icons/fa6";
import { CiFacebook } from "react-icons/ci";
import { FaInstagram } from "react-icons/fa";
import { CiLinkedin } from "react-icons/ci";

import { FaTwitter } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { FaPhoneAlt } from "react-icons/fa";
import { FaEnvelope } from "react-icons/fa";


function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-300">

      {/* Newsletter Section */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="bg-gradient-to-r from-orange-500 to-amber-400 rounded-2xl p-10 text-center shadow-xl">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Subscribe Our Newsletter
          </h1>

          <div className="flex flex-col md:flex-row justify-center items-center gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-5 py-3 w-full md:w-96 border-2 border-white rounded-lg outline-none text-black"
            />
            <button className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition duration-300">
              Submit
            </button>
          </div>
        </div>
      </div>

      {/* Footer Content */}
      <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* About */}
        <div>
          <h1 className="text-orange-500 font-bold text-2xl mb-4">
            HOTELIER
          </h1>
          <p className="text-sm leading-6">
            We provide luxury hotel services with comfort and premium
            facilities. Your satisfaction is our priority.
          </p>

          {/* Social Icons */}
          <div className="flex gap-4 mt-6">
            <div className="bg-gray-900 text-white p-2 rounded-full text-2xl hover:bg-blue-700 cursor-pointer transition">
              <CiFacebook />
            </div>
            <div className="bg-gray-900 p-2 rounded-full text-2xl hover:bg-sky-500 cursor-pointer transition">
              <FaTwitter />
            </div>
            <div className="bg-gray-900 p-3 rounded-full hover:bg-pink-800 cursor-pointer transition">
              <FaInstagram />
            </div>
            <div className="bg-gray-900 p-3 rounded-full hover:bg-orange-500 cursor-pointer transition">
              <CiLinkedin />
            </div>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h1 className="text-orange-500 font-bold text-xl mb-4">
            Contact Us
          </h1>
          <div className="space-y-3 text-sm">
            <p className="flex items-center gap-3">
              <FaLocationDot className="text-orange-500" />
              123 Street, Skardu
            </p>
            <p className="flex items-center gap-3">
              <FaPhoneAlt className="text-orange-500" />
              0388-299229
            </p>
            <p className="flex items-center gap-3">
              <FaEnvelope className="text-orange-500" />
              info@gmail.com
            </p>
          </div>
        </div>

        {/* Company */}
        <div>
          <h1 className="text-orange-500 font-bold text-xl mb-4">
            Company
          </h1>
          <ul className="space-y-2 text-sm">
            {/* <li><Link to="/" className="hover:text-orange-500 transition">About Us</Link></li>
            <li><Link to="/" className="hover:text-orange-500 transition">Privacy Policy</Link></li>
            <li><Link to="/" className="hover:text-orange-500 transition">Terms & Conditions</Link></li>
            <li><Link to="/" className="hover:text-orange-500 transition">Support</Link></li> */}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h1 className="text-orange-500 font-bold text-xl mb-4">
            Services
          </h1>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-orange-500 transition cursor-pointer">Room Booking</li>
            <li className="hover:text-orange-500 transition cursor-pointer">Food & Restaurant</li>
            <li className="hover:text-orange-500 transition cursor-pointer">Spa & Fitness</li>
            <li className="hover:text-orange-500 transition cursor-pointer">Event Management</li>
          </ul>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p>© 2026 Built by Yaseen Malik</p>

          <div className="flex gap-6">
            {/* <Link to="/" className="hover:text-orange-500 transition">Home</Link>
            <Link to="/" className="hover:text-orange-500 transition">Cookies</Link>
            <Link to="/" className="hover:text-orange-500 transition">Help</Link>
            <Link to="/" className="hover:text-orange-500 transition">FAQs</Link> */}
          </div>
        </div>
      </div>

    </footer>
  );
}

export default Footer;
