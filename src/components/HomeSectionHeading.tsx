import { useEffect, useState } from "react";

export default function AnimatedHeadingWithModal() {
  const text = "FLAVORS THAT WHISPER INDULGENCE!";
  const wordsArray = text.split(" ");
  const [visibleWords, setVisibleWords] = useState<string[]>([]);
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
      <h1 className="text-white font-irish text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-8">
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
      <a
        href="#services"
        className={`bg-yellow-400 text-black font-semibold px-6 py-3 rounded-full hover:bg-yellow-500 transition
    ${buttonAnimate ? "animate-bounce" : "opacity-0"}`}
        style={{ transition: "opacity 0.5s ease-in" }}>
        Try Now
      </a>
    </div>
  );
}
