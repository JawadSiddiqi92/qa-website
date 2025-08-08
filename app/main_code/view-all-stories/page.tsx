'use client';

import React from "react";
import { useRouter } from "next/navigation";

const ViewAllStories = () => {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-r from-gray-900 via-black to-gray-800 flex flex-col items-center justify-center relative px-4">
      {/* Clickable Company Name at Top-Left */}
      <div
        className="absolute top-6 left-6 text-white font-semibold text-xl cursor-pointer hover:text-pink-400 transition duration-300"
        onClick={() => router.push('/')}
      >
        My Company Name
      </div>

      {/* Centered Content */}
      <div className="text-center">
        <h1 className="text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 animate-pulse">
          Coming Soon
        </h1>
        <p className="mt-4 text-lg text-gray-300">
          We’re working hard to bring you amazing success stories.
        </p>
      </div>
    </div>
  );
};

export default ViewAllStories;
