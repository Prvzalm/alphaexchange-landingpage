import React, { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50">
      {/* Background Overlay */}
      <div className="absolute left-[7.5%] right-[7.5%] top-[10%] md:top-[21.43%] md:bottom-[21.43%] h-20 md:h-auto bg-[rgba(25,33,61,0.4)] backdrop-blur-2xl rounded-[300px] pointer-events-none"></div>

      <div className="max-w-7xl flex items-center justify-around px-4 md:px-12 md:py-8 py-8 relative z-10 w-full md:mx-auto">
        {/* Logo */}
        <div className="text-base md:text-xl font-semibold text-white whitespace-nowrap truncate">
          Alpha Exchange
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 lg:space-x-10 text-gray-300 text-sm md:text-base">
          <li>
            <a href="#" className="hover:text-white transition">
              Home
            </a>
          </li>
          <li>
            <a href="#" className="hover:text-white transition">
              Why Alpha Exchange
            </a>
          </li>
          <li>
            <a href="#" className="hover:text-white transition">
              Our Partners
            </a>
          </li>
          <li>
            <a href="#" className="hover:text-white transition">
              Security and Compliance
            </a>
          </li>
        </ul>

        {/* CTA Button */}
        <button className="hidden md:inline-flex items-center gap-2 px-6 py-2 md:px-8 md:py-3 bg-white text-black rounded-full font-medium hover:bg-gray-200 transition whitespace-nowrap">
          Get started →
        </button>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white text-xl font-light ml-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden absolute top-20 left-0 right-0 bg-[rgba(25,33,61,0.95)] backdrop-blur-2xl border-t border-white/10">
          <ul className="flex flex-col items-center space-y-4 py-6 text-gray-300">
            <li>
              <a href="#" className="hover:text-white transition">
                Home
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                Why Alpha Exchange
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                Our Partners
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                Security and Compliance
              </a>
            </li>
            <li>
              <button className="px-6 py-2 bg-white text-black rounded-full font-medium hover:bg-gray-200 transition">
                Get started →
              </button>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
