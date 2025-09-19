import {  FaInstagram, FaWhatsapp } from "react-icons/fa";
import { FiPhone, FiMail, FiMapPin } from "react-icons/fi";
import { BiLogoGmail } from "react-icons/bi";
import { TbBrandGmail } from "react-icons/tb";

export default function Footer() {
  return (
    <footer className="bg-gray-300 text-gray-200 py-8 px-5 pb-3">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Company Info */}
        <div>
          <h2 className="text-2xl font-bold text-black">Strawhat Cabs</h2>
          <p className="mt-3 text-sm text-gray-800">
            Safe, Reliable & Affordable rides from Pithoragarh to Delhi and beyond.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-2xl font-semibold text-black">Quick Links</h3>
          <ul className="mt-3 space-y-2 text-sm text-gray-800">
            <li><a href="/" className="hover:text-black">Home</a></li>
            <li><a href="/Booking" className="hover:text-black">Book a Cab</a></li>
            <li><a href="/About" className="hover:text-black">About Us</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold text-black">Contact Us</h3>
          <ul className="mt-3 space-y-2 text-sm text-gray-800">
            <li className="flex items-center gap-2"><FiPhone /> +91 98765 43210</li>
            <li className="flex items-center gap-2"><FiMail /> strawhatcabs@gmail.com</li>
            <li className="flex items-center gap-2"><FiMapPin /> Pithoragarh, Uttarakhand, India</li>
          </ul>
          {/* Social Media */}
          <div className="flex gap-4 mt-4 text-gray-800">
            <a href="#" className="hover:text-pink-700"><FaInstagram size={20} /></a>
            <a href="#" className="hover:text-green-600"><FiPhone size={20}/></a>
            <a href="#" className="hover:text-green-600"><TbBrandGmail size={20}/></a>
            <a href="#" className="hover:text-green-600"><FaWhatsapp size={20}/></a>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-700 mt-8 pt-4 text-center text-sm text-gray-800">
        © {new Date().getFullYear()} Strawhat Cabs. All rights reserved.
      </div>
    </footer>
  );
}
