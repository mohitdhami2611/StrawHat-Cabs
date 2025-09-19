import { FaWhatsapp, FaInstagram } from "react-icons/fa";
import { FiPhone } from "react-icons/fi";
import { BiLogoGmail } from "react-icons/bi";
import { Link } from "react-router-dom";

export default function SocialLinks() {
  return (
    <div className="flex flex-col justify-start items-center min-h-[35vh] bg-gradient-to-b bg-black font-['Roboto_Condensed'] px-6 py-15">
      <ul className="flex flex-wrap justify-center gap-8">
        <li className="list-none group relative">
          <Link
            to="#"
            className="relative block w-[180px] h-[65px] bg-white text-left pl-4 
                       transform rotate-[-30deg] skew-x-[25deg] transition-all duration-500
                       shadow-md group-hover:translate-x-3 group-hover:-translate-y-2 group-hover:shadow-xl 
                       before:content-[''] before:absolute before:top-[8px] before:-left-4 before:h-full before:w-4 before:bg-gray-300 before:skew-y-[-45deg]
                       after:content-[''] after:absolute after:-bottom-4 after:-left-2 after:h-4 after:w-full after:bg-gray-300 after:skew-x-[-45deg]
                       group-hover:bg-[#25D366] group-hover:before:bg-[#1da851] group-hover:after:bg-[#34e37a]"
          >
            <FaWhatsapp className="text-[28px] text-[#262626] leading-[65px] pr-2 transition duration-500 group-hover:text-white" />
            <span className="absolute top-[22px] text-sm text-[#262626] tracking-[2px] transition duration-500 group-hover:text-white">
              Whatsapp
            </span>
          </Link>
        </li>
        <li className="list-none group relative">
          <Link
            to="#"
            className="relative block w-[180px] h-[65px] bg-white text-left pl-4 
                       transform rotate-[-30deg] skew-x-[25deg] transition-all duration-500
                       shadow-md group-hover:translate-x-3 group-hover:-translate-y-2 group-hover:shadow-xl
                       before:content-[''] before:absolute before:top-[8px] before:-left-4 before:h-full before:w-4 before:bg-gray-300 before:skew-y-[-45deg]
                       after:content-[''] after:absolute after:-bottom-4 after:-left-2 after:h-4 after:w-full after:bg-gray-300 after:skew-x-[-45deg]
                       group-hover:bg-[#00aced] group-hover:before:bg-[#097aa5] group-hover:after:bg-[#53b9e0]"
          >
            <FiPhone className="text-[30px] text-[#262626] leading-[65px] pr-2 transition duration-500 group-hover:text-white" />
            <span className="absolute top-[22px] text-sm text-[#262626] tracking-[2px] transition duration-500 group-hover:text-white">
              Phone Call
            </span>
          </Link>
        </li>
        <li className="list-none group relative">
          <Link
            to="#"
            className="relative block w-[180px] h-[65px] bg-white text-left pl-4 
                       transform rotate-[-30deg] skew-x-[25deg] transition-all duration-500
                       shadow-md group-hover:translate-x-3 group-hover:-translate-y-2 group-hover:shadow-xl
                       before:content-[''] before:absolute before:top-[8px] before:-left-4 before:h-full before:w-4 before:bg-gray-300 before:skew-y-[-45deg]
                       after:content-[''] after:absolute after:-bottom-4 after:-left-2 after:h-4 after:w-full after:bg-gray-300 after:skew-x-[-45deg]
                       group-hover:bg-[#dd4b39] group-hover:before:bg-[#b33a2b] group-hover:after:bg-[#e66a5a]"
          >
            <BiLogoGmail className="text-[30px] text-[#262626] leading-[65px] pr-2 transition duration-500 group-hover:text-white" />
            <span className="absolute top-[22px] text-sm text-[#262626] tracking-[2px] transition duration-500 group-hover:text-white">
              Gmail
            </span>
          </Link>
        </li>
        <li className="list-none group relative">
          <Link
            to="#"
            className="relative block w-[180px] h-[65px] bg-white text-left pl-4 
                       transform rotate-[-30deg] skew-x-[25deg] transition-all duration-500
                       shadow-md group-hover:translate-x-3 group-hover:-translate-y-2 group-hover:shadow-xl
                       before:content-[''] before:absolute before:top-[8px] before:-left-4 before:h-full before:w-4 before:bg-gray-300 before:skew-y-[-45deg]
                       after:content-[''] after:absolute after:-bottom-4 after:-left-2 after:h-4 after:w-full after:bg-gray-300 after:skew-x-[-45deg]
                       group-hover:bg-[#e4405f] group-hover:before:bg-[#d81c3f] group-hover:after:bg-[#e46880]"
          >
            <FaInstagram className="text-[30px] text-[#262626] leading-[65px] pr-2 transition duration-500 group-hover:text-white" />
            <span className="absolute top-[22px] text-sm text-[#262626] tracking-[2px] transition duration-500 group-hover:text-white">
              Instagram
            </span>
          </Link>
        </li>
      </ul>
    </div>
  );
}
