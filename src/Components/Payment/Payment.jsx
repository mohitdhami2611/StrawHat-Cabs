// src/Components/Payment/Payment.jsx
import { useState, useContext } from "react";
import { StrawcoinContext } from "../../Context/StrawcoinContext";
import { useLocation } from "react-router-dom";

export default function Payment() {
  const { coins, redeemCoins, addCoins } = useContext(StrawcoinContext);

  const [totalFare] = useState(5000); // Example base fare
  const [appliedCoins, setAppliedCoins] = useState(0);
  const [isPaid, setIsPaid] = useState(false);

  // ✅ Correct way to get selectedSeats from navigation
  const location = useLocation();
  const { selectedSeats = [] } = location.state || {}; 

  // Apply coupon before payment
  const applyCoupon = () => {
    const discount = Math.min(coins, totalFare);
    redeemCoins(discount); // deduct coins from wallet
    setAppliedCoins(discount);
  };

  const finalAmount = totalFare - appliedCoins;

  // Simulate successful payment
  const handlePayment = () => {
    setIsPaid(true);

    // Calculate coins to credit based on seats booked
    let reward = 0;
    selectedSeats.forEach((seat) => {
      if (seat.row === 1) reward += 60; // first row
      else if (seat.row === 2) reward += 40; // second row
      else reward += 20; // other rows
    });

    // Credit coins AFTER payment success
    addCoins(reward);
    alert(`✅ Payment Successful! 🎉 You earned ${reward} Strawcoins.`);
  };

  return (
    <div className="max-w-lg mx-auto bg-white p-6 shadow-lg rounded-2xl mt-6">
      <h2 className="text-xl font-bold mb-4">Payment Page</h2>
      <p className="mb-2">💰 Total Fare: ₹{totalFare}</p>
      <p className="mb-2">🎉 Available Strawcoins: {coins}</p>
      <p className="mb-2">✅ Applied Discount: ₹{appliedCoins}</p>
      <p className="font-bold text-lg">Final Amount: ₹{finalAmount}</p>

      {!isPaid ? (
        <>
          <button
            onClick={applyCoupon}
            className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded-lg mt-4"
          >
            Apply Strawcoins
          </button>

          <button
            onClick={handlePayment}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg mt-4"
          >
            Pay Now
          </button>
        </>
      ) : (
        <p className="text-green-600 font-bold mt-4">
          ✅ Payment Done! Coins credited.
        </p>
      )}
    </div>
  );
}
