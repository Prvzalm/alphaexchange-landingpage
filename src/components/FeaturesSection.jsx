import React from "react";
import {
  mobileImg,
  builtInBg,
  earnIcon,
  sendRecieveIcon,
  viewChartsIcon,
} from "../assets";

const FeaturesSection = () => {
  return (
    <section className="py-20 px-6">
      {/* Header */}
      <div className="max-w-4xl mx-auto text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Fully featured to buy, trade and invest in crypto
        </h2>
        <p className="text-gray-400 text-lg">
          Lorem ipsum dolor sit amet consectetur neque maecenas nec est
          maecenas, et imperdiet vestibulum purus.
        </p>
      </div>

      {/* Features Container */}
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Feature Card with Background Image */}
          <div
            className="relative rounded-3xl overflow-hidden md:col-span-2 flex items-stretch"
            style={{
              backgroundImage: `url(${builtInBg})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            {/* Background overlay */}
            <div className="absolute inset-0 bg-black/40"></div>

            {/* Content Container - Grid for text and image */}
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-0 items-stretch w-full">
              {/* Left - Text Content */}
              <div className="p-10 flex flex-col justify-center">
                <div className="mb-6">
                  <svg
                    className="w-10 h-10 text-white"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M3 6h18v2H3V6zm0 5h18v2H3v-2zm0 5h18v2H3v-2z" />
                  </svg>
                </div>
                <h3 className="text-3xl font-bold text-white mb-4">
                  Built-in wallet
                </h3>
                <p className="text-gray-300 mb-8 leading-relaxed">
                  Malesuada elementum lacinia quisque morbi pharetra eu
                  scelerisque id morbi. In aliquet nunc dui ut eu eget mattis.
                </p>
                <a
                  href="#"
                  className="text-blue-400 hover:text-blue-300 transition flex items-center gap-2 font-medium"
                >
                  Learn more →
                </a>
              </div>

              {/* Right - Mobile Mockup Image */}
              <div className="flex justify-center md:justify-end items-end overflow-hidden">
                <img
                  src={mobileImg}
                  alt="Built-in wallet mobile mockup"
                  className="w-full max-w-sm rounded-t-3xl"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Features Grid Below */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-20 pt-12">
          {/* Feature 1 */}
          <div className="flex flex-col md:items-start items-center">
            <div className="mb-4">
              <img
                src={sendRecieveIcon}
                alt="Send & receive"
                className="w-8 h-8"
              />
            </div>
            <h4 className="text-lg font-semibold text-white mb-2 md:text-left text-center">
              Send & receive anytime
            </h4>
            <p className="text-gray-400 text-sm md:text-left text-center">
              Pellentesque at mus tincidunt ut malesuada phasellus cras nibh ut
              nisl mollis nulla commodo.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="flex flex-col md:items-start items-center">
            <div className="mb-4">
              <img src={viewChartsIcon} alt="View charts" className="w-8 h-8" />
            </div>
            <h4 className="text-lg font-semibold text-white mb-2 md:text-left text-center">
              View charts & reports
            </h4>
            <p className="text-gray-400 text-sm md:text-left text-center">
              Nulla in viverra eget velit quis odio egat porttitor consectetur
              fames purus nunc amet ipsum.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="flex flex-col md:items-start items-center">
            <div className="mb-4">
              <img src={earnIcon} alt="Earn passively" className="w-8 h-8" />
            </div>
            <h4 className="text-lg font-semibold text-white mb-2 md:text-left text-center">
              Earn passively
            </h4>
            <p className="text-gray-400 text-sm md:text-left text-center">
              Ac magna congue nuscitur porta auctor fuscce aliquat sit dictum
              nisl ut risus auctor.
            </p>
          </div>
        </div>

        {/* Browse All Features Button */}
        <div className="flex justify-center mt-12">
          <button className="px-8 py-3 border border-gray-500 text-white rounded-full hover:bg-gray-800 transition font-medium">
            Browse all features
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
