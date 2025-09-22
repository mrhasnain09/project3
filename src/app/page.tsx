"use client";
import React from "react";

const HomePage = () => {
  return (
    <main className="min-h-screen flex items-center justify-center yellow-500 px-8">
      {/* Content Section */}
      <section className="flex flex-col md:flex-row items-center justify-between w-full max-w-5xl">
        
        {/* Left Side - Text */}
        <div className="max-w-md text-center md:text-left">
          <h1 className="text-5xl font-bold mb-4">Welcome</h1>
          <p className="text-lg text-gray-700">This is my simple website</p>
        </div>

        {/* Right Side - Image */}
        <div className="mt-8 md:mt-0 md:ml-12 w-72 h-72 border border-gray-300 rounded-md overflow-hidden">
          <img
            src="panda.jpg"
            alt="Simple"
            className="w-full h-full object-cover"
          />
        </div>
      </section>
    </main>
  );
};

export default HomePage;
