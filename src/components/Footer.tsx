import React from "react";
import { Facebook, Instagram, Twitter, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-[#88EC80]/20 py-12 px-4 sm:px-6 lg:px-8 text-center md:text-left">
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12">
        <div className="space-y-4">
          <a href="/" className="text-2xl font-bold text-[#88EC80] font-irish">
            Gourmet<span className="text-[#D0C66F]">BITES</span>
          </a>
          <p className="text-white/70 text-[18px]">
            Bringing the best sweets and treats to your doorstep. Shop, order,
            or visit us!
          </p>

          <div className="flex gap-4 mt-2 justify-center md:justify-start">
            <a
              href="https://www.facebook.com"
              className="text-white hover:text-[#88EC80] transition-colors">
              <Facebook className="w-5 h-5" />
            </a>
            <a
              href="https://www.instagram.com"
              className="text-white hover:text-[#88EC80] transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="https://www.twitter.com"
              className="text-white hover:text-[#88EC80] transition-colors">
              <Twitter className="w-5 h-5" />
            </a>
            <a
              href="https://www.linkedin.com"
              className="text-white hover:text-[#88EC80] transition-colors">
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-[#D0C66F] mb-4 uppercase tracking-wider">
            Quick Links
          </h3>
          <ul className="space-y-2 text-white/80 text-sm">
            <li>
              <a href="#" className="hover:text-[#88EC80] transition-colors">
                Home
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-[#88EC80] transition-colors">
                Shop
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-[#88EC80] transition-colors">
                Contact Us
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-[#88EC80] transition-colors">
                About
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold text-[#D0C66F] mb-4 uppercase tracking-wider">
            Contact Us
          </h3>
          <p className="text-white/80 text-sm mb-2">
            123 Example Street, Melbourne, VIC
          </p>
          <p className="text-white/80 text-sm mb-2">
            Email: hello@yourbrand.com
          </p>
          <p className="text-white/80 text-sm">Phone: +91 98765 43210</p>
        </div>
      </div>

      <div className="mt-12 border-t border-[#88EC80]/20 pt-6 text-center text-white/50 text-sm">
        &copy; {new Date().getFullYear()} YourBrand. All rights reserved.
      </div>
    </footer>
  );
}
