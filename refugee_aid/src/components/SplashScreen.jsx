import React from "react";
import Lottie from "lottie-react";
import loaderAnimation from "../assets/loader.json";

const SplashScreen = () => {
  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-white z-50">

      {/* Soft Glow Circle */}
      <div className="absolute w-72 h-72 bg-indigo-100 rounded-full blur-3xl"></div>

      {/* Lottie Animation */}
      <Lottie 
        animationData={loaderAnimation} 
        className="w-72 h-72 z-10"
      />

      {/* App Name */}
      <h1 className="text-4xl font-extrabold mt-4 text-indigo-600 tracking-wide z-10">
        Refugee<span className="text-yellow-500">Aid</span>
      </h1>

      {/* Tagline */}
      <p className="text-gray-500 mt-2 text-lg z-10">
        Helping Hands, Changing Lives ❤️
      </p>

      {/* Loading Text */}
      <p className="mt-6 text-gray-400 text-sm animate-pulse z-10">
        Loading, please wait...
      </p>

    </div>
  );
};

export default SplashScreen;