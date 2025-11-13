import React from "react";
import { footerBg } from "../assets";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

const Footer = () => {
  return (
    <section
      className="relative pt-32 pb-10 px-6 bg-cover bg-top"
      style={{ backgroundImage: `url(${footerBg})` }}
    >
      {/* ========= TOP CTA TEXT ========= */}
      <div className="text-center pt-44 max-w-3xl mx-auto mb-24">
        <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
          Try the crypto wallet <br /> of the future, today
        </h2>

        <p className="text-gray-300 mb-8">
          Lorem ipsum dolor sit amet consectetur. Commodo ultricies tortor arcu
          in. Phasellus sed commodo consequat leo purus nisi viverra lorem id.
        </p>

        <button className="px-8 py-3 bg-white text-black rounded-full font-semibold hover:bg-gray-200 transition inline-flex items-center gap-2">
          Get started →
        </button>
      </div>

      {/* ========= BOTTOM FOOTER CARD ========= */}
      <div className="max-w-7xl mx-auto bg-[#0d0f1a]/80 backdrop-blur-xl rounded-2xl p-10 md:p-14 border border-white/5">
        {/* Top Row */}
        <div className="flex flex-col md:flex-row justify-between gap-10">
          {/* Left Column */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-3">
              Alpha Exchange
            </h3>

            <p className="text-gray-400 max-w-xs mb-6">
              Lorem ipsum dolor sit amet consectetur commodo ultricies.
            </p>

            {/* Social Icons */}
            <div className="flex gap-5 text-white text-lg">
              <FaFacebookF className="cursor-pointer hover:text-gray-300" />
              <FaTwitter className="cursor-pointer hover:text-gray-300" />
              <FaInstagram className="cursor-pointer hover:text-gray-300" />
              <FaLinkedinIn className="cursor-pointer hover:text-gray-300" />
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-5">
              Quick Links
            </h3>

            <ul className="flex flex-wrap gap-x-10 gap-y-3 text-gray-300">
              <li className="hover:text-white cursor-pointer">Home</li>
              <li className="hover:text-white cursor-pointer">
                Why Alpha Exchange
              </li>
              <li className="hover:text-white cursor-pointer">Our Partners</li>
              <li className="hover:text-white cursor-pointer">
                Security and Compliance
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 mt-10 pt-6 text-center">
          <p className="text-gray-400 text-sm">Copyright © Alpha Exchange</p>
        </div>
      </div>
    </section>
  );
};

export default Footer;
