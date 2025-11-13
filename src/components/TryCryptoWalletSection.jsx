import React from "react";
import { tryCryptoBg } from "../assets";

const TryCryptoWalletSection = () => {
  return (
    <section className="py-20 px-6">
      <div
        className="relative max-w-7xl mx-auto rounded-3xl overflow-hidden text-center px-6 py-24 bg-cover bg-center"
        style={{ backgroundImage: `url(${tryCryptoBg})` }}
      >
        {/* Optional subtle overlay for better text visibility */}
        <div className="absolute inset-0 bg-black/20"></div>

        {/* Content */}
        <div className="relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Try the crypto wallet <br /> of the future today
          </h2>

          <p className="text-gray-300 max-w-xl mx-auto mb-10">
            Lorem ipsum dolor sit amet consectetur commodo ultricies tortor arcu
            in phasellus sed commodo consequat leo purus nisi viverra lorem id.
          </p>

          <button className="px-8 py-3 bg-white text-black rounded-full font-semibold hover:bg-gray-200 transition inline-flex items-center gap-2">
            Get started →
          </button>
        </div>
      </div>
    </section>
  );
};

export default TryCryptoWalletSection;
