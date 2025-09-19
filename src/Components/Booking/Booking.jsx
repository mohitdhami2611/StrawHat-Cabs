import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

const Booking = () => {
  const {
    register,
    handleSubmit,
    watch,
    setError,
    setValue,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate();

  const [availableCoins] = useState(100); // Default available coins
  const [appliedCoins, setAppliedCoins] = useState(0);

  useEffect(() => {
    const today = new Date();
    const nextDay = new Date(today);
    nextDay.setDate(today.getDate() + 1);
    const formattedDate = nextDay.toISOString().split("T")[0];
    setValue("date", formattedDate);
  }, [setValue]);

  const seatPrices = {
    firstRow: 2500,
    secondRow1: 2000,
    secondRow2: 2000,
    secondRow3: 2000,
    lastRow1: 1500,
    lastRow2: 1500,
  };

  const passengers = parseInt(watch("passengers", 0), 10);
  const watchedSeats = watch("seats", []);
  const selectedSeats = Array.isArray(watchedSeats)
    ? watchedSeats
    : watchedSeats
      ? [watchedSeats]
      : [];

  const fareBeforeDiscount = selectedSeats.reduce(
    (total, seat) => total + (seatPrices[seat] || 0),
    0
  );

  const maxApplicableCoins = Math.min(availableCoins, fareBeforeDiscount);
  const totalPrice = Math.max(fareBeforeDiscount - appliedCoins, 0);

  const onSubmit = () => {
    if (selectedSeats.length !== passengers) {
      setError("seats", {
        type: "manual",
        message: `Please select exactly ${passengers} seat(s).`,
      });
      return;
    }

    alert("✅ Booking submitted successfully! Redirecting to Payment...");
    navigate("/payment", {
      state: {
        selectedSeats,
        totalFare: totalPrice,
        discount: appliedCoins,
        originalFare: fareBeforeDiscount,
      },
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#d9feff] bg-aqua-blue-radial py-12 px-4">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white shadow-xl rounded-xl p-6 w-full max-w-lg border border-gray-200"
      >
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Book Your Ride
        </h2>

        {/* Passenger Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            placeholder="First Name"
            className="w-full p-2.5 border rounded-md bg-white focus:ring-2 focus:ring-blue-400"
            {...register("firstName", { required: "First name is required" })}
          />
          <input
            placeholder="Last Name"
            className="w-full p-2.5 border rounded-md bg-white focus:ring-2 focus:ring-blue-400"
            {...register("lastName", { required: "Last name is required" })}
          />
        </div>
        {errors.firstName && (
          <p className="text-red-500 text-sm mt-1">{errors.firstName.message}</p>
        )}
        {errors.lastName && (
          <p className="text-red-500 text-sm">{errors.lastName.message}</p>
        )}

        {/* Contact Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <input
            placeholder="Email"
            type="email"
            className="w-full p-2.5 border rounded-md bg-white focus:ring-2 focus:ring-blue-400"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^\S+@\S+$/i,
                message: "Invalid email address",
              },
            })}
          />
          <input
            placeholder="Phone Number"
            type="tel"
            className="w-full p-2.5 border rounded-md bg-white focus:ring-2 focus:ring-blue-400"
            {...register("phone", {
              required: "Phone number is required",
              pattern: {
                value: /^(\+\d{1,3}[- ]?)?\d{10}$/,
                message: "Enter a valid 10-digit phone number",
              },
            })}
          />
        </div>
        {errors.email && (
          <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
        )}
        {errors.phone && (
          <p className="text-red-500 text-sm">{errors.phone.message}</p>
        )}

        {/* Route & Date */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <select
            className="w-full p-2.5 border rounded-md bg-white text-gray-700 focus:ring-2 focus:ring-blue-400"
            {...register("route", { required: "Route is required" })}
          >
            <option value="">Select a Route</option>
            <option value="Pithoragarh-Delhi">Pithoragarh ➝ Delhi</option>
            <option value="Delhi-Pithoragarh">Delhi ➝ Pithoragarh</option>
          </select>
          <input
            type="date"
            className="w-full p-2.5 border rounded-md bg-white text-gray-700 focus:ring-2 focus:ring-blue-400"
            {...register("date", { required: "Date is required" })}
          />
        </div>
        {errors.route && (
          <p className="text-red-500 text-sm mt-1">{errors.route.message}</p>
        )}
        {errors.date && (
          <p className="text-red-500 text-sm">{errors.date.message}</p>
        )}

        {/* Pickup & Drop-off */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <input
            placeholder="Pick-Up Point"
            className="w-full p-2.5 border rounded-md bg-white focus:ring-2 focus:ring-blue-400"
            {...register("pickup", { required: "Pickup point is required" })}
          />
          <input
            placeholder="Drop-Off Point"
            className="w-full p-2.5 border rounded-md bg-white focus:ring-2 focus:ring-blue-400"
            {...register("drop", { required: "Drop-off point is required" })}
          />
        </div>
        {errors.pickup && (
          <p className="text-red-500 text-sm mt-1">{errors.pickup.message}</p>
        )}
        {errors.drop && (
          <p className="text-red-500 text-sm">{errors.drop.message}</p>
        )}

        {/* Passengers */}
        <div className="mt-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Number of Passengers
          </label>
          <select
            className="w-full p-2.5 border rounded-md bg-white focus:ring-2 focus:ring-blue-400"
            {...register("passengers", {
              required: "Number of passengers is required",
            })}
          >
            <option value="">Select</option>
            {[1, 2, 3, 4, 5, 6].map((num) => (
              <option key={num} value={num}>
                {num}
              </option>
            ))}
          </select>
          {errors.passengers && (
            <p className="text-red-500 text-sm mt-1">{errors.passengers.message}</p>
          )}
        </div>

        {/* Seat Selection */}
        <div className="mt-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Select Seat(s)
          </label>
          <div className="grid grid-cols-2 gap-2">
            {Object.entries(seatPrices).map(([seat, price]) => (
              <label
                key={seat}
                className={`flex items-center gap-2 p-2 border rounded-md bg-white text-sm ${selectedSeats.length >= passengers &&
                  !selectedSeats.includes(seat)
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:bg-blue-50 cursor-pointer"
                  }`}
              >
                <input
                  type="checkbox"
                  value={seat}
                  className="h-4 w-4 text-blue-600"
                  {...register("seats")}
                  disabled={
                    passengers > 0 &&
                    selectedSeats.length >= passengers &&
                    !selectedSeats.includes(seat)
                  }
                />
                {seat === "firstRow" && `First Row – ₹${price}`}
                {seat === "secondRow1" && `2nd Row (Left) – ₹${price}`}
                {seat === "secondRow2" && `2nd Row (Mid) – ₹${price}`}
                {seat === "secondRow3" && `2nd Row (Right) – ₹${price}`}
                {seat === "lastRow1" && `Last Row (L) – ₹${price}`}
                {seat === "lastRow2" && `Last Row (R) – ₹${price}`}
              </label>
            ))}
          </div>
          {errors.seats && (
            <p className="text-red-500 text-sm mt-2">{errors.seats.message}</p>
          )}
        </div>

        {/* Apply Straw Coins */}
        <div className="mt-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Apply Straw Coins (Available: {availableCoins})
          </label>
          <input
            type="number"
            min="0"
            value={appliedCoins}
            onFocus={(e) => {
              if (appliedCoins === 0) {
                e.target.value = "";
              }
            }}
            onBlur={(e) => {
              if (e.target.value === "") {
                setAppliedCoins(0);
              }
            }}
            onChange={(e) => {
              let value = parseInt(e.target.value, 10);

              if (isNaN(value) || value < 0) {
                value = 0;
              }

              const maxCoins = Math.min(availableCoins, fareBeforeDiscount);

              if (value > maxCoins) {
                alert(`⚠️ You can only apply up to ${maxCoins} Straw Coins.`);
                value = maxCoins;
              }

              setAppliedCoins(value);
            }}
            className="w-full p-2.5 border rounded-md bg-white focus:ring-2 focus:ring-blue-400 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
          />

          <p className="text-sm text-gray-500 mt-1">
            1 Straw Coin = ₹1. You can apply up to ₹{maxApplicableCoins}.
          </p>
        </div>

        {/* Total Price */}
        <div className="mt-4 p-3 bg-gray-100 border border-blue-200 rounded-md text-center">
          <h3 className="text-lg font-semibold text-gray-800">
            Total to Pay: ₹{totalPrice}
          </h3>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-md transition"
        >
          Book Now
        </button>
      </form>
    </div>
  );
};

export default Booking;
