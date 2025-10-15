import { useEffect, useState } from "react";

const products = [
  {
    id: "prod1",
    name: "Chocolate Bite",
    img: "https://images.unsplash.com/photo-1511918984142-9d6e7a1b1b9e?auto=format&fit=crop&w=200&q=80",
  },
  {
    id: "prod2",
    name: "Cookie Delight",
    img: "https://images.unsplash.com/photo-1561948955-0b8b8b8b8b8b?auto=format&fit=crop&w=200&q=80",
  },
  {
    id: "prod3",
    name: "Candy Treat",
    img: "https://images.unsplash.com/photo-1574158622685-8b8b8b8b8b8b?auto=format&fit=crop&w=200&q=80",
  },
];

export default function AnimatedHeadingWithModal() {
  const text = "FLAVORS THAT WHISPER INDULGENCE!";
  const wordsArray = text.split(" ");
  const [visibleWords, setVisibleWords] = useState<string[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [buttonAnimate, setButtonAnimate] = useState(false);

  // Word-by-word animation
  useEffect(() => {
    let currentIndex = 0;
    const interval = setInterval(() => {
      setVisibleWords((prev) => [...prev, wordsArray[currentIndex]]);
      currentIndex++;
      if (currentIndex >= wordsArray.length) {
        clearInterval(interval);
        // Trigger button animation after heading completes
        setButtonAnimate(true);
      }
    }, 300);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative text-center py-16">
      {/* Heading */}
      <h1 className="text-white font-irish text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight mb-8">
        {wordsArray.map((word, index) => {
          const isLast = word === "INDULGENCE!";
          return (
            <span
              key={index}
              className={`inline-block transition-all duration-700 transform
                ${
                  index < visibleWords.length
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-5"
                }
                ${isLast ? "text-[#98F720] block sm:inline" : "mr-1 sm:mr-2"}`}>
              {word}
              {!isLast && " "}
            </span>
          );
        })}
      </h1>

      {/* Try Now Button */}
      <button
        onClick={() => setIsModalOpen(true)}
        className={`bg-yellow-400 text-black font-semibold px-6 py-3 rounded-full hover:bg-yellow-500 transition
          ${buttonAnimate ? "animate-bounce" : "opacity-0"}`}
        style={{ transition: "opacity 0.5s ease-in" }}>
        Try Now
      </button>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div className="bg-gray-900 rounded-lg p-8 w-11/12 max-w-md relative">
            {/* Close Button */}
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-3 right-3 text-white text-2xl font-bold">
              &times;
            </button>

            <h2 className="text-2xl font-bold text-white mb-4 text-center">
              Try Now
            </h2>

            <form className="flex flex-col gap-4">
              <input
                type="text"
                placeholder="Name"
                className="p-3 rounded bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
              <input
                type="email"
                placeholder="Email"
                className="p-3 rounded bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
              <input
                type="number"
                placeholder="Product Quantity"
                className="p-3 rounded bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />

              {/* Custom Dropdown */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="w-full p-3 bg-gray-800 text-white rounded flex justify-between items-center focus:outline-none">
                  {selectedProduct ? (
                    <span className="flex items-center gap-2">
                      <img
                        src={selectedProduct.img}
                        alt={selectedProduct.name}
                        className="w-6 h-6 rounded"
                      />
                      {selectedProduct.name}
                    </span>
                  ) : (
                    "Select a product"
                  )}
                  <span>▾</span>
                </button>

                {dropdownOpen && (
                  <ul className="absolute z-10 w-full bg-gray-800 rounded mt-1 max-h-56 overflow-y-auto">
                    {products.map((product) => (
                      <li
                        key={product.id}
                        onClick={() => {
                          setSelectedProduct(product);
                          setDropdownOpen(false);
                        }}
                        className="flex items-center gap-2 p-2 cursor-pointer hover:bg-gray-700">
                        <img
                          src={product.img}
                          alt={product.name}
                          className="w-6 h-6 rounded"
                        />
                        <span>{product.name}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <button
                type="submit"
                className="bg-yellow-400 text-black font-semibold px-4 py-2 rounded-full hover:bg-yellow-500 transition mt-2">
                Submit
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
