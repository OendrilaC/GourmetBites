import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-black shadow fixed w-full z-10">
      <div className="px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex justify-between h-16 items-center">
          <div className="flex-shrink-0">
            <a href="/" className="text-2xl font-bold text-[#88EC80] ">
              Gourmet<span className="text-[#D0C66F]">BITES</span>
            </a>
          </div>

          <div className="hidden lg:flex space-x-18 font-semibold text-white">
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
            <a href="#customOrder" className="hover-underline">
              Custom Order
            </a>
          </div>

          <div className="lg:hidden">
            <button onClick={() => setIsOpen(!isOpen)}>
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
        <div className="lg:hidden bg-black shadow-md flex flex-col space-y-2 px-4 pb-4 text-white font-semibold w-fit text-center mx-auto">
          <a
            href="#home"
            className="px-4 py-2 hover-underline"
            onClick={() => setIsOpen(false)}>
            Home
          </a>
          <a
            href="#about"
            className=" px-4 py-2 hover-underline"
            onClick={() => setIsOpen(false)}>
            About
          </a>
          <a
            href="#services"
            className="px-4 py-2 hover-underline"
            onClick={() => setIsOpen(false)}>
            Services
          </a>
          <a
            href="#contact"
            className="px-4 py-2 hover-underline"
            onClick={() => setIsOpen(false)}>
            Contact
          </a>
          <a
            href="#customOrder"
            className="px-4 py-2 hover-underline"
            onClick={() => setIsOpen(false)}>
            Custom Order
          </a>
        </div>
      )}
    </nav>
  );
}
