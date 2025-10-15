import React from "react";
import { Carousel } from "antd";
import "antd/dist/reset.css"; // AntD reset styles

interface Gourmet {
  id: string;
  name: string;
  img: string;
}

const gourmets: Gourmet[] = [
  {
    id: "g1",
    name: "Truffle Delight",
    img: "https://images.unsplash.com/photo-1603077430621-0a1f7aeb6b1b?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "g2",
    name: "Cheese Platter",
    img: "https://images.unsplash.com/photo-1622470434383-7c63523f1081?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "g3",
    name: "Exotic Sushi",
    img: "https://images.unsplash.com/photo-1617196032388-36d26f0f28bb?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "g4",
    name: "Luxury Chocolate",
    img: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=400&q=80",
  },
];

export default function GourmetSlider() {
  return (
    <div className="relative mt-12 flex flex-col items-center">
      <Carousel
        autoplay
        autoplaySpeed={20000} // 20 seconds
        dots={true}
        draggable
        className="w-80 h-60 rounded-lg overflow-hidden">
        {gourmets.map((gourmet) => (
          <div key={gourmet.id} className="flex justify-center">
            <img
              src={gourmet.img}
              alt={gourmet.name}
              className="w-full h-60 object-cover rounded-lg"
            />
          </div>
        ))}
      </Carousel>
      <p className="text-white mt-4 text-lg text-center">
        {gourmets.map((gourmet) => (
          <span key={gourmet.id} className="hidden">
            {gourmet.name}
          </span>
        ))}
      </p>
    </div>
  );
}
