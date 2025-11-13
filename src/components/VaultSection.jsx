import React from "react";
import { vaultBg, vaultLeftMockup, vaultRightMockup } from "../assets";

const VaultSection = () => {
  return (
    <section
      className="py-20 px-6 relative overflow-hidden"
      style={{
        backgroundImage: `url(${vaultBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Background overlay */}
      <div className="absolute inset-0 bg-black/30"></div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Your own digital vault
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Magna et ac auctor adipiscing et diam sit haec dolor hareritt monis
            hareritt doner ageit usa vulputate.
          </p>
        </div>

        {/* Mockup Images - Top Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Left Mockup */}
          <div className="flex justify-center">
            <img
              src={vaultLeftMockup}
              alt="Crypto wallet portfolio"
              className="w-full max-w-sm rounded-3xl"
            />
          </div>

          {/* Right Mockup */}
          <div className="flex justify-center">
            <img
              src={vaultRightMockup}
              alt="Bulletproof security verification"
              className="w-full max-w-sm rounded-3xl"
            />
          </div>
        </div>

        {/* Features Below Mockups */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
          {/* Feature 1 */}
          <div>
            <h3 className="text-xl font-bold text-white mb-2">
              A crypto wallet from the future
            </h3>
            <p className="text-gray-300 text-sm">
              Lorem ipsum dolor sit amet consectetur agiot cras rion tincidunt
              sed accumsan tibero iesque. Sed accumsan tibero iesque.
            </p>
          </div>

          {/* Feature 2 */}
          <div>
            <h3 className="text-xl font-bold text-white mb-2">
              Bulletproof security by design
            </h3>
            <p className="text-gray-300 text-sm">
              Lorem ipsum dolor sit amet consectetur agiot cras rion tincidunt
              sed accumsan tibero iesque. Sed accumsan tibero iesque.
            </p>
          </div>
        </div>

        {/* Try Now Button */}
        <div className="flex justify-center">
          <button className="px-8 py-3 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition">
            Try now
          </button>
        </div>
      </div>
    </section>
  );
};

export default VaultSection;
