import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface Gourmet {
  id: string;
  name: string;
  img: string;
}

// Your menu
const gourmets: Gourmet[] = [
  {
    id: "g1",
    name: "Truffle Delight",
    img: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "g2",
    name: "Cheese Platter",
    img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "g3",
    name: "Exotic Sushi",
    img: "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "g4",
    name: "Luxury Chocolate",
    img: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=400&q=80",
  },
];

// Extra details for each gourmet
const gourmetDetails: Record<
  string,
  { description: string; ingredients: string }
> = {
  g1: {
    description: "Velvety fusion of rich truffle essence.",
    ingredients: "Black truffle, cream cheese, herbs",
  },
  g2: {
    description: "Delightful assortment of gourmet cheeses.",
    ingredients: "Brie, Gouda, Camembert",
  },
  g3: {
    description: "Exotic sushi rolls for a premium taste.",
    ingredients: "Salmon, tuna, avocado",
  },
  g4: {
    description: "Luxury chocolates crafted to perfection.",
    ingredients: "Dark chocolate, cocoa butter, nuts",
  },
};

export default function AboutGourmets() {
  const [index, setIndex] = useState(0);

  // Auto-slide every 8s
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 2) % gourmets.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  // Show two at a time
  const visible = [gourmets[index], gourmets[(index + 1) % gourmets.length]];

  return (
    <section className="min-h-screen bg-black text-white flex flex-col justify-center items-center px-6 py-16">
      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold text-[#88EC80]">
          About Our Gourmets
        </h2>
        <p className="mt-3 text-[#D0C66F] text-lg max-w-2xl mx-auto">
          Crafted with passion, inspired by nature, perfected for your taste.
        </p>
      </div>

      {/* Two at a time */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl w-full">
        {visible.map((g) => (
          <div
            key={g.id}
            className="flex flex-col md:flex-row items-center gap-8">
            {/* Rotating Image */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
              className="w-60 h-60 md:w-72 md:h-72 rounded-full overflow-hidden border-4 border-[#D0C66F] shadow-lg">
              <img
                src={g.img}
                alt={g.name}
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Name + description/ingredients */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-sm text-center md:text-left">
              <h3 className="text-3xl font-semibold text-[#88EC80] mb-2">
                {g.name}
              </h3>
              <p className="text-[#D0C66F] mb-4">
                {gourmetDetails[g.id].description}
              </p>
              <p className="text-sm text-gray-300">
                <span className="font-semibold text-[#88EC80]">
                  Ingredients:
                </span>{" "}
                {gourmetDetails[g.id].ingredients}
              </p>
            </motion.div>
          </div>
        ))}
      </div>

      {/* Navigation Dots */}
      <div className="flex justify-center mt-12 gap-3">
        {Array.from({ length: Math.ceil(gourmets.length / 2) }).map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i * 2)}
            className={`w-3 h-3 rounded-full transition-all ${
              i === Math.floor(index / 2)
                ? "bg-[#88EC80] scale-125"
                : "bg-[#D0C66F]/50"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
