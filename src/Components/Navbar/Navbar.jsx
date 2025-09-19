import { FaHome, FaCar, FaUser } from "react-icons/fa";
import { RiCoinsFill } from "react-icons/ri";
import { MdOutlineLogout } from "react-icons/md";
import { IoMdCall,IoMdSettings,IoMdContact } from "react-icons/io";
import { IoClose } from "react-icons/io5";
import logoo from "../../assets/logoo.png";
import { Link } from "react-router-dom";
import { useContext, useState, useEffect, useRef } from "react";
import { useAuth0 } from "@auth0/auth0-react";
import { StrawcoinContext } from "../StrawCoin/StrawcoinContext";


export default function Navbar() {
  const { coins } = useContext(StrawcoinContext);
  const { user, loginWithRedirect, isAuthenticated, logout } = useAuth0();

  const [showDropdown, setShowDropdown] = useState(false);
  const [hasPaid, setHasPaid] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    if (isAuthenticated) {
      const fetchPaymentStatus = async () => {
        try {
          // TODO: Replace with real API
          const response = { paid: true };
          setHasPaid(response.paid);
        } catch (err) {
          console.error("Error checking payment status", err);
        }
      };
      fetchPaymentStatus();
    } else {
      setHasPaid(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header className="flex items-center justify-between px-9 py-2 bg-white shadow-md h-14">
      {/* Logo */}
      <img
        src={logoo}
        alt="logo"
        className="h-22 w-auto cursor-pointer transition-transform duration-300 ease-in-out hover:scale-110"
      />


      {/* Navigation */}
      <nav>

        <ul className="flex space-x-2 items-center">
          {/* Home */}
          <li>
            <Link
              to="/"
              className="flex items-center gap-2 text-gray-600 font-semibold px-4 py-2 rounded-lg hover:scale-105 transition"
            >
              <FaHome className="text-lg" />
              <span>Home</span>
            </Link>
          </li>

          {/* Book Ride */}
          <li>
            <Link
              to="/Booking"
              className="flex items-center gap-2 text-gray-600 font-semibold px-4 py-2 rounded-lg hover:scale-105 transition"
            >
              <FaCar className="text-lg" />
              <span>Book Ride</span>
            </Link>
          </li>

          {/* Coins */}
          <li>
            <Link
              to="/Strawcoins"
              className="relative flex items-center gap-2 text-gray-600 font-semibold px-4 py-2 rounded-lg hover:scale-105 transition"
            >
              <RiCoinsFill className="text-lg" />
              <span className="relative">
                Coins
                {isAuthenticated && hasPaid && coins > 0 && (
                  <span className="absolute -top-3 -right-5 bg-red-500 text-gray-600 text-[10px] font-bold w-6 h-6 flex items-center justify-center rounded-full shadow-md">
                    {coins}
                  </span>
                )}
              </span>
            </Link>
          </li>

          {/* Profile / Login */}
          <li className="relative" ref={dropdownRef}>
            {isAuthenticated ? (
              <div className="flex items-center gap-2 relative">
                {/* Profile Picture */}
                <button
                  onClick={() => setShowDropdown((prev) => !prev)}
                  className="focus:outline-none"
                >
                  <img
                    src={user.picture}
                    alt={user.name}
                    className="w-9 h-9 rounded-full border cursor-pointer hover:ring-2 hover:ring-yellow-400"
                  />
                </button>

                {/* Logout */}
                <button
                  onClick={() =>
                    logout({ logoutParams: { returnTo: window.location.origin } })
                  }
                  className="flex items-center gap-1 text-gray-600 font-semibold px-4 py-2 rounded-lg hover:scale-105 transition"
                >
                  <MdOutlineLogout size={18} />
                  <span>Logout</span>
                </button>

                {/* Dropdown - placed right below profile pic */}
                {showDropdown && (
                  <div className="absolute top-full right-0 mt-2 w-64 bg-white border rounded-xl shadow-lg p-4 text-sm z-50">
                    <div className="flex justify-between items-center mb-3 border-b pb-2">
                      <h3 className="font-semibold text-gray-800">Profile</h3>
                      <button
                        onClick={() => setShowDropdown(false)}
                        className="text-gray-500 hover:text-gray-800"
                      >
                        <IoClose size={20} />
                      </button>
                    </div>
                    <div className="flex flex-col gap-1 mb-3">
                      <p className="font-medium text-gray-900">{user.name}</p>
                      <p className="text-gray-800 text-xs">{user.email}</p>
                    </div>
                    <ul className="flex flex-col gap-2 text-gray-700 text-sm">
                      <li>
                        <Link to="/my-rides" className="hover:text-yellow-500 flex">
                          <FaCar /> My Rides
                        </Link>
                      </li>
                      <li>
                        <Link to="/support" className="hover:text-yellow-500 flex">
                          <IoMdCall /> Customer Support
                        </Link>
                      </li>
                      <li>
                        <Link to="/settings" className="hover:text-yellow-500 flex">
                          <IoMdSettings /> Account Settings
                        </Link>
                      </li>
                    </ul>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={() => loginWithRedirect()}
                className="flex items-center gap-2 text-gray-600 font-semibold px-4 py-2 rounded-lg hover:scale-105 transition cursor-pointer"
              >
                <FaUser className="text-sm" />
                <span>Login</span>
              </button>
            )}
          </li>
        </ul>
      </nav>
    </header>
  );
}
