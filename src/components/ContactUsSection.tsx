import React from "react";
import { MapPin, Phone } from "lucide-react";

export default function ContactUsSection() {
  return (
    <section className="min-h-screen bg-black py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-start">
        {/* Left side: Physical Address + Map */}
        <div className="space-y-6">
          <h2 className="text-5xl font-bold text-[#D0C66F] tracking-tight">
            Want to contact us physically?
          </h2>
          <p className="text-white/70 text-lg">
            Visit us at our office or see our location on the map below.
          </p>

          {/* Map Embed */}
          <div className="w-full h-96 rounded-2xl overflow-hidden border border-[#88EC80]/20 shadow-xl">
            <iframe
              title="Office Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.086930858706!2d144.9559272153164!3d-37.81720987975124!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad65d43f0f6e2c1%3A0x5045675218ce7e33!2sMelbourne%20VIC%2C%20Australia!5e0!3m2!1sen!2sin!4v1697385838696!5m2!1sen!2sin"
              width="100%"
              height="100%"
              className="border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="flex items-start gap-3 mt-4">
            <MapPin className="w-6 h-6 text-[#88EC80]" />
            <p className="text-white text-lg">
              123, Example Street, Melbourne, VIC, Australia
            </p>
          </div>
        </div>

        {/* Right side: Call & Place Order */}
        <div className="space-y-6 flex flex-col justify-center">
          <h3 className="text-3xl font-bold text-[#D0C66F] tracking-tight">
            Reach us quickly
          </h3>
          <div className="flex items-center gap-4">
            <Phone className="w-6 h-6 text-[#88EC80]" />
            <span className="text-white text-xl">
              Call us at: +91 98765 43210
            </span>
          </div>

          <p className="text-white/70">
            Prefer to place your order beforehand? Click the button below to
            make sure your items are ready when you arrive.
          </p>
        </div>
      </div>
    </section>
  );
}
