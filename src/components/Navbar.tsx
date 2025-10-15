import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-black shadow-md fixed w-full z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex justify-between h-16 items-center">
          <div className="flex-shrink-0">
            <a
              href="/"
              className="text-2xl font-bold text-[#88EC80] font-irish">
              Gourmet<span className="text-[#D0C66F]">BITES</span>
            </a>
          </div>

          <div className="hidden md:flex space-x-18 font-semibold text-white">
            <a href="#home" className="hover-underline">
              Home
            </a>
            <a href="#about" className="hover-underline">
              About Us
            </a>
            <a href="#services" className="hover-underline">
              Shop
            </a>
            <a href="#contact" className="hover-underline">
              Contact Us
            </a>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-indigo-600 focus:outline-none">
              {isOpen ? (
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="white"
                  viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="white"
                  viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white shadow-md">
          <a
            href="#home"
            className="block px-4 py-2 text-gray-700 hover:bg-indigo-50">
            Home
          </a>
          <a
            href="#about"
            className="block px-4 py-2 text-gray-700 hover:bg-indigo-50">
            About
          </a>
          <a
            href="#services"
            className="block px-4 py-2 text-gray-700 hover:bg-indigo-50">
            Services
          </a>
          <a
            href="#contact"
            className="block px-4 py-2 text-gray-700 hover:bg-indigo-50">
            Contact
          </a>
        </div>
      )}
    </nav>
  );
}
