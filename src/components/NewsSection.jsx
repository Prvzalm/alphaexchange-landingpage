import React from "react";
import { newsMobileImg, newsMobileImg2 } from "../assets";

const NewsSection = () => {
  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Top Heading */}
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            News & articles
          </h2>

          <button className="px-6 py-2 border border-gray-400 text-white rounded-full hover:bg-white/10 transition">
            Browse all articles
          </button>
        </div>

        {/* Grid - 2x2 */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* ---------------- CARD 1 (Top Left Image Big) ---------------- */}
          <div className="rounded-3xl overflow-hidden bg-[#11121f] border border-white/5">
            <img
              src={newsMobileImg}
              alt=""
              className="w-full h-[260px] object-cover"
            />
          </div>

          {/* ---------------- CARD 2 (Title + Subtext) ---------------- */}
          <div className="bg-[#11121f] p-8 rounded-3xl border border-white/5">
            <h3 className="text-2xl font-semibold text-white leading-tight mb-4">
              The new Alpha Exchange Dashboard <br /> is now available
            </h3>

            <p className="text-gray-400 text-sm mb-6">
              Lorem ipsum dolor sit amet consectetur commodo ultricies tortor
              arcu in phasellus sed commodo.
            </p>

            {/* Category + Date */}
            <div className="flex items-center gap-4 text-gray-400 text-sm">
              <span className="px-4 py-1 rounded-full bg-white/10 text-white">
                Articles
              </span>
              <span>September 27, 2024</span>
            </div>
          </div>

          {/* ---------------- CARD 3 (Bottom Left Text Card) ---------------- */}
          <div className="bg-[#11121f] p-8 rounded-3xl border border-white/5">
            <h3 className="text-xl font-semibold text-white leading-tight mb-4">
              5 new interesting Ethereum tokens <br /> you should pay attention
              to in 2025
            </h3>

            <p className="text-gray-400 text-sm mb-6 max-w-sm">
              Lorem ipsum dolor sit amet consectetur commodo ultricies tortor
              arcu in phasellus sed commodo.
            </p>

            {/* Category + Date */}
            <div className="flex items-center gap-4 text-gray-400 text-sm">
              <span className="px-4 py-1 rounded-full bg-white/10 text-white">
                News
              </span>
              <span>June 25, 2024</span>
            </div>
          </div>

          {/* ---------------- CARD 4 (Bottom Right Image) ---------------- */}
          <div className="rounded-3xl overflow-hidden bg-[#11121f] border border-white/5 flex justify-center">
            <img
              src={newsMobileImg2}
              alt=""
              className="w-full object-cover md:h-[260px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsSection;
