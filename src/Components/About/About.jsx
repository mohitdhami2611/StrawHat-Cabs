
import logoo from '../../assets/logoo.png';
import { Link } from "react-router-dom";

export default function About() {
  return (
    <div className="min-h-screen bg-yellow-50 flex flex-col items-center justify-center px-6 py-12">
      <div className="max-w-5xl w-full flex flex-col md:flex-row items-center gap-10 bg-white rounded-2xl shadow-lg p-8">
        
        {/* Text Section */}
        <div className="flex-1">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            StrawHat Cabs
          </h1>
          <p className="text-lg text-gray-700 leading-relaxed mb-6 font-serif">
            Straw Hat Cabs brings you safe, reliable, and comfortable rides 
            between Pithoragarh and Delhi. Inspired by the spirit of adventure, 
            we make every journey smooth, on time, and memorable—because travel 
            should be more than just reaching your destination.
          </p>
          <Link
            to="/Booking"
            className="inline-block bg-yellow-400 text-gray-900 font-semibold px-6 py-3 rounded-lg shadow-md hover:bg-yellow-500 hover:scale-105 transform transition-all duration-200"
          >
            Book Now
          </Link>
        </div>

        {/* Image Section */}
        <div className="flex-1 flex justify-center">
          <img
            src={logoo}
            alt="StrawHat Cabs Logo"
            className="h-70 w-70 object-contain hover:scale-110 transition-transform duration-300"
          />
        </div>
      </div>
    </div>
  );
}
