import { createContext, useState, useEffect,useContext } from "react";

// Create the context
// eslint-disable-next-line react-refresh/only-export-components
export const StrawcoinContext = createContext();

export const StrawcoinProvider = ({ children }) => {
  // Load coins from localStorage (if available)
  const [coins, setCoins] = useState(() => {
    const saved = localStorage.getItem("strawcoins");
    return saved ? JSON.parse(saved) : 0;
  });




  // Save coins to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("strawcoins", JSON.stringify(coins));
  }, [coins]);

  // Function to add coins
  const addCoins = (amount) => {
    setCoins((prev) => prev + amount);
  };

  // Function to redeem coins
  const redeemCoins = (amount) => {
    if (amount <= coins) {
      setCoins((prev) => prev - amount);
      return amount;
    }
    return 0;
  };

  return (
    <StrawcoinContext.Provider value={{ coins, addCoins, redeemCoins }}>
      {children}
    </StrawcoinContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useStrawcoins = () => useContext(StrawcoinContext);
