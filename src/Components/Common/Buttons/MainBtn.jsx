import React from "react";

const MainBtn = ({ title, onClick, className = "", children }) => {
  return (
    <button
      className={`bg-blue-600 hover:bg-blue-800 text-white px-8 py-3 rounded-full text-lg font-semibold transition-colors duration-300 ${className}`}
      onClick={onClick}
    >
      {children}
      {title}
    </button>
  );
};

export default MainBtn;
