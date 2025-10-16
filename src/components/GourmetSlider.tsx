import { Check } from "lucide-react";

export default function WhyUsSection() {
  const points = [
    "Fresh & High-Quality Ingredients",
    "Expertly Crafted Gourmet Dishes",
    "Fast & Reliable Delivery",
    "Exceptional Customer Service",
  ];

  return (
    <section id="why-us" className="py-10 px-6 lg:px-20">
      <div className="max-w-5xl mx-auto text-center mb-12">
        <h2 className="text-4xl lg:text-5xl font-bold font-irish text-[#88EC80] mb-4">
          Why <span className="text-[#D0C66F]">Choose Us</span>
        </h2>
        <p className="text-white/70 text-lg">
          Discover what makes GourmetBITES the perfect choice for your gourmet
          cravings.
        </p>
      </div>

      <div className="max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-8">
        {points.map((point, idx) => (
          <div key={idx} className="flex items-start gap-4">
            <Check className="w-6 h-6 text-[#88EC80] mt-1 flex-shrink-0" />
            <p className="text-white font-semibold text-lg">{point}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
