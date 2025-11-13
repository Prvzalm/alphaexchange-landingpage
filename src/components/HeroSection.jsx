import React from "react";
import { heroBg, heroImg } from "../assets";

const HeroSection = () => {
  return (
    <section
      style={{
        backgroundImage: `url(${heroBg})`,
      }}
      className="relative bg-gradient-to-b from-[#0a0a1f] to-[#0c0c2f] text-white overflow-hidden"
    >
      <div className="mx-auto md:px-20 px-6 md:py-40 py-20 md:pt-56 pt-32 flex flex-col md:flex-row items-center justify-between relative">
        {/* Left Content */}
        <div className="max-w-lg space-y-6 z-10">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            The best <br /> crypto trading experience
          </h1>
          <p className="text-gray-400">
            Lorem ipsum dolor sit amet consectetur in risus quisque nunc aliquam
            gravida sollicitudin dignissim montes convallis bibendum ut hac
            viverra enim et lectus nunc elementum in.
          </p>

          <div className="flex space-x-4">
            <button className="px-6 py-3 bg-indigo-500 text-white rounded-full font-medium hover:bg-indigo-600 transition">
              Get started
            </button>
            <button className="px-6 py-3 border border-gray-500 rounded-full hover:bg-gray-800 transition">
              Learn more
            </button>
          </div>
        </div>

        {/* Right Image (Mockup aligned to right edge) */}
        <div className="mt-12 md:mt-0 md:absolute md:right-0 md:top-1/2 md:-translate-y-1/2">
          <img
            src={heroImg}
            alt="Crypto trading app preview"
            className="rounded-xl object-contain"
          />
        </div>
      </div>

      {/* Background light effects (optional) */}
      <div className="absolute -top-20 -left-20 w-96 h-96 bg-purple-700/20 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-blue-500/20 blur-[150px] rounded-full"></div>
    </section>
  );
};

export default HeroSection;
