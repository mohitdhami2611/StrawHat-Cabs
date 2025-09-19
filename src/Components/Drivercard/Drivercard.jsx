import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";

const DriverCard = [
  {
    id: 1,
    name: "Rajesh Sharma",
    car: "Maruti Ertiga",
    carNumber: "UK05TA1234",
    phone: "+91 9876543210",
    whatsapp: "+91 9876543210",
    color: "bg-green-600",
    route: "Pithoragarh ⇆ Delhi",
  },
  {
    id: 2,
    name: "Anil Kumar",
    car: "Maruti Ertiga",
    carNumber: "UK05TA2234",
    phone: "+91 9876501234",
    whatsapp: "+91 9876501234",
    color: "bg-purple-600",
    route: "Pithoragarh ⇆ Delhi",
  },
  {
    id: 3,
    name: "Mohit Verma",
    car: "Maruti Ertiga",
    carNumber: "UK05TA3234",
    phone: "+91 9876512345",
    whatsapp: "+91 9876512345",
    color: "bg-blue-600",
    route: "Pithoragarh ⇆ Dehradun",
  },
  {
    id: 4,
    name: "Sandeep Singh",
    car: "Maruti Ertiga",
    carNumber: "UK05TA4234",
    phone: "+91 9876523456",
    whatsapp: "+91 9876523456",
    color: "bg-pink-600",
    route: "Pithoragarh ⇆ Dehradun",
  },
];

export default function DriverCards() {
  return (
    <div className="p-6 mt-4 bg-gray-100">
      <h2 className="text-2xl font-extrabold text-center mb-8">
        Our Trusted Drivers
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {DriverCard.map((driver) => (
          <div
            key={driver.id}
            className="bg-red-50 rounded-2xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-1 overflow-hidden flex flex-col min-h-[340px] p-4"
          >
            {/* Driver Image */}
            <div className="flex justify-center mt-6 mb-4">
              <img
                src={`https://i.pravatar.cc/150?img=${driver.id + 10}`}
                alt={driver.name}
                className="w-28 h-28 rounded-full border-4 border-white shadow-md object-cover"
              />
            </div>

            {/* Driver Details */}
            <div className="p-4 text-center flex-1">
              <h3 className="text-lg font-bold text-gray-800">
                {driver.name}
              </h3>
              <p className="text-sm text-gray-600">{driver.car}</p>
              <p className="text-sm font-semibold text-gray-700">
                {driver.carNumber}
              </p>
              {/* Route */}
              <p className="text-sm text-gray-800 font-medium mt-2">
                {driver.route}
              </p>
            </div>

            {/* Footer with contact buttons */}
            <div
              className={`${driver.color} text-white py-4 px-3 text-center rounded-b-2xl`}
            >
              <div className="flex justify-center gap-6">
                <a
                  href={`tel:${driver.phone}`}
                  className="flex items-center gap-2 text-sm hover:underline"
                >
                  <FaPhoneAlt /> Call
                </a>
                <a
                  href={`https://wa.me/${driver.whatsapp.replace("+", "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm hover:underline"
                >
                  <FaWhatsapp /> WhatsApp
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
