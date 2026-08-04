import React from "react";
import { useNavigate } from "react-router-dom";

const bestSellerProducts = [
  {
    id: 1,
    name: "BJP झंडा",
    price: "₹25/- से शुरू",
    image: "/images/bestseller_bjp_flag.png"
  },
  {
    id: 2,
    name: "चुनाव बैनर",
    price: "₹120/- से शुरू",
    image: "/images/bestseller_election_banner.png"
  },
  {
    id: 3,
    name: "चुनाव स्टिकर",
    price: "₹50/- से शुरू",
    image: "/images/bestseller_election_sticker.png"
  },
  {
    id: 4,
    name: "चुनाव टोपी",
    price: "₹18/- से शुरू",
    image: "/images/bestseller_election_cap.png"
  },
  {
    id: 5,
    name: "चुनाव टी-शर्ट",
    price: "₹95/- से शुरू",
    image: "/images/bestseller_election_tshirt.png"
  },
  {
    id: 6,
    name: "चुनाव दुपट्टा",
    price: "₹35/- से शुरू",
    image: "/images/bestseller_election_dupatta.png"
  }
];

const BestSeller = () => {
  const navigate = useNavigate();

  const handleBuy = (productName, price) => {
    const message = `नमस्ते, मैं बेस्ट सेलर उत्पाद "${productName}" (${price}) के संबंध में ऑर्डर देना चाहता हूँ।`;
    window.open(`https://wa.me/919770319418?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <section className="w-full py-8 md:py-10 bg-[#FAFAFA] border-y border-gray-200/60 shadow-sm relative">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Header Section with Infinity Ornaments */}
        <div className="flex items-center justify-center gap-3 sm:gap-4 mb-6 md:mb-8">
          
          {/* Left Decorative Line */}
          <div className="flex items-center gap-1">
            <div className="h-[2px] w-8 sm:w-12 md:w-20 bg-gradient-to-r from-transparent to-[#E65100]"></div>
            <svg className="w-6 h-3 text-[#E65100]" viewBox="0 0 32 16" fill="currentColor">
              <circle cx="10" cy="8" r="5" fill="none" stroke="currentColor" strokeWidth="2" />
              <circle cx="22" cy="8" r="5" fill="none" stroke="currentColor" strokeWidth="2" />
              <line x1="14" y1="8" x2="18" y2="8" stroke="currentColor" strokeWidth="2" />
              <circle cx="4" cy="8" r="2" fill="currentColor" />
              <circle cx="28" cy="8" r="2" fill="currentColor" />
            </svg>
            <div className="h-[2px] w-4 sm:w-8 md:w-12 bg-[#E65100]"></div>
          </div>

          {/* Header Title */}
          <h2 className="text-lg sm:text-2xl md:text-3xl font-black text-[#1A1A1A] tracking-tight px-1 text-center whitespace-nowrap">
            हमारे बेस्ट सेलर प्रोडक्ट्स
          </h2>

          {/* Right Decorative Line */}
          <div className="flex items-center gap-1">
            <div className="h-[2px] w-4 sm:w-8 md:w-12 bg-[#E65100]"></div>
            <svg className="w-6 h-3 text-[#E65100]" viewBox="0 0 32 16" fill="currentColor">
              <circle cx="10" cy="8" r="5" fill="none" stroke="currentColor" strokeWidth="2" />
              <circle cx="22" cy="8" r="5" fill="none" stroke="currentColor" strokeWidth="2" />
              <line x1="14" y1="8" x2="18" y2="8" stroke="currentColor" strokeWidth="2" />
              <circle cx="4" cy="8" r="2" fill="currentColor" />
              <circle cx="28" cy="8" r="2" fill="currentColor" />
            </svg>
            <div className="h-[2px] w-8 sm:w-12 md:w-20 bg-gradient-to-l from-transparent to-[#E65100]"></div>
          </div>
        </div>

        {/* 6 Product Cards Row */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 md:gap-5">
          {bestSellerProducts.map((p) => (
            <div 
              key={p.id}
              className="bg-white rounded-2xl border border-gray-200/80 p-3 sm:p-4 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between items-center text-center group"
            >
              {/* Product Image */}
              <div className="w-full h-36 sm:h-40 md:h-44 flex items-center justify-center mb-2 overflow-hidden">
                <img 
                  src={p.image} 
                  alt={`${p.name} - चुनाव प्रचार सामग्री उत्पाद`} 
                  className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Title & Price */}
              <div className="w-full mb-3">
                <h3 className="text-xs sm:text-sm font-black text-[#1F2937] leading-snug">
                  {p.name}
                </h3>
                <p className="text-xs sm:text-sm font-extrabold text-[#1F2937] mt-0.5">
                  {p.price}
                </p>
              </div>

              {/* Buy Button */}
              <button 
                onClick={() => handleBuy(p.name, p.price)}
                className="w-full bg-[#FF5A00] hover:bg-[#FF4500] text-white font-extrabold text-xs sm:text-sm py-2 rounded-xl transition-colors shadow-xs"
              >
                अभी खरीदें
              </button>
            </div>
          ))}
        </div>

        {/* Bottom CTA Button */}
        <div className="text-center mt-6 md:mt-8">
          <button 
            onClick={() => navigate("/categories")}
            className="bg-white border border-gray-300 hover:border-gray-400 text-gray-700 hover:text-black font-extrabold text-xs sm:text-sm px-6 py-2 rounded-xl transition-all shadow-xs"
          >
            सभी प्रोडक्ट देखें
          </button>
        </div>

      </div>
    </section>
  );
};

export default BestSeller;