import React, { useEffect, useRef } from "react";

const KeywordSlider = () => {
  const keywords = [
    "चुनाव प्रचार सामग्री",
    "चुनावी झंडे और बैनर",
    "चुनाव पोस्टर और स्टिकर",
    "चुनाव कैप और टी-शर्ट",
    "चुनाव में उपयोगी सामग्री",
    "कस्टम प्रिंटिंग सेवा",
    "संपूर्ण भारत में तेज़ डिलीवरी"
  ];

  const trackRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let scrollAmount = 0;

    const scrollStep = () => {
      scrollAmount += 0.8;
      if (scrollAmount >= track.scrollWidth / 2) {
        scrollAmount = 0; 
      }
      track.style.transform = `translateX(-${scrollAmount}px)`;
      requestAnimationFrame(scrollStep);
    };

    const animId = requestAnimationFrame(scrollStep);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div className="w-full bg-white border-b border-gray-100">
      {/* Infinite Marquee Slider Strip */}
      <div className="w-full overflow-hidden bg-[#FAF7F2] py-3.5 border-b border-orange-100/50">
        <div
          ref={trackRef}
          className="flex space-x-12 whitespace-nowrap text-sm md:text-base text-[#0A2D62] font-extrabold tracking-wide"
          style={{ willChange: "transform" }}
        >
          {[...keywords, ...keywords, ...keywords].map((word, index) => (
            <span key={index} className="flex items-center gap-2">
              <span className="text-[#FF5A00]">•</span> {word}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default KeywordSlider;

