import { useState } from "react";
import cardDataContext from "./cardDataContext.js"; // eslint-disable-line no-unused-vars

const CardContextProvider = ({ children }) => {
  const [cardNumber, setCardNumber] = useState(1);
  const [barPercentage, setBarPercentage] = useState(5);
  return (
    <cardDataContext.Provider
      value={{ cardNumber, setCardNumber, barPercentage, setBarPercentage }}
    >
      {children}
    </cardDataContext.Provider>
  );
};

export default CardContextProvider;
