import React, { useContext } from "react";
import cardDataContext from "../contexts/cardDataContext.js";

function ProgressBar() {
  const { cardNumber, barPercentage } = useContext(cardDataContext);
  return (
    <div className="relative bg-gray-300 rounded-full h-6 mb-5 overflow-hidden">
      <div 
        className="absolute bg-gray-400 h-full rounded-full transition-all duration-300"
        style={{ width: `${barPercentage}%` }}
      ></div>
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-xs font-semibold text-black">
        {barPercentage}%
      </div>
      <div className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-medium text-gray-600">
        {cardNumber} of 20
      </div>
    </div>
  );
}

export default ProgressBar;
