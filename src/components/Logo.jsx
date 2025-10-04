import React from "react";
import LogoPng from "../assets/logo.png";
import { Link } from "react-router-dom";

const Logo = ({ width = "100px" }) => {
  return (
    <Link
      to="/"
      className="flex items-center justify-center rounded-full bg-gray-800 p-2 
                 hover:bg-sky-500 hover:shadow-lg hover:shadow-sky-500/30 
                 transition-all duration-300"
      style={{ width, height: width }}
    >
      <img
        src={LogoPng}
        alt="Logo"
        className="w-full h-full object-contain"
      />
    </Link>
  );
};

export default Logo;
