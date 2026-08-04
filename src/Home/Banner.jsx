import React from "react";
import { FiAward, FiTruck, FiTag, FiCheckCircle, FiHeart, FiHeadphones } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

const Banner = () => {
  return (
    <section className="w-full bg-[#FAFAFA] pt-4 sm:pt-6 md:pt-8 pb-8 sm:pb-12 px-3 sm:px-6 relative overflow-hidden">
      
      {/* Main Banner Poster Box - Aspect Ratio Preserved */}
      <div className="max-w-7xl mx-auto relative rounded-2xl sm:rounded-3xl border border-gray-200/80 shadow-[0_12px_40px_rgba(0,0,0,0.08)] overflow-hidden bg-white aspect-[1024/517] w-full flex items-center justify-center">
        
        {/* Poster Image Background (Contains the single original 15+ Gold Badge) */}
        <img 
          src="/images/hero_banner_background.png" 
          alt="चुनाव प्रचार सामग्री बैनर - 2026 नगर निकाय एवं पंचायती राज चुनाव" 
          className="absolute inset-0 w-full h-full object-fill pointer-events-none"
        />

        {/* Center Overlaid Content (Headlines, Pills & Buttons) */}
        <div className="relative z-10 w-[55%] sm:w-[52%] lg:w-[50%] px-1 sm:px-4 flex flex-col items-center text-center my-auto pb-4 sm:pb-8">
          
          {/* Sub-heading Navy */}
          <span className="text-[11px] sm:text-xl md:text-2xl lg:text-3xl font-black text-[#0A2D62] tracking-tight mb-0.5 sm:mb-1 drop-shadow-xs">
            जीतने वाले उम्मीदवार
          </span>

          {/* Headline Orange */}
          <h1 className="text-xs sm:text-2xl md:text-4xl lg:text-5xl font-black text-[#FF3D00] leading-tight tracking-tight mb-0.5 sm:mb-1 drop-shadow-xs">
            चुनाव की तैयारी बाद में,
          </h1>

          {/* Headline Green */}
          <h2 className="text-xs sm:text-2xl md:text-4xl lg:text-5xl font-black text-[#118C4F] leading-tight tracking-tight mb-1 sm:mb-3 drop-shadow-xs">
            प्रचार की तैयारी पहले करते हैं!
          </h2>

          {/* Subheadline Tag */}
          <p className="text-[9px] sm:text-xs md:text-sm lg:text-base font-extrabold text-gray-800 tracking-wide mb-2 sm:mb-5">
            राजस्थान नगर निकाय एवं पंचायती राज चुनाव 2024-25
          </p>

          {/* 4 Feature Badges (Pills) */}
          <div className="flex flex-wrap justify-center items-center gap-1 sm:gap-2.5 mb-2.5 sm:mb-6 w-full">
            
            <div className="flex items-center gap-1 sm:gap-2 bg-white/95 backdrop-blur-md border border-amber-200/90 px-2 py-0.5 sm:px-3.5 sm:py-1.5 rounded-xl sm:rounded-2xl text-[9px] sm:text-xs md:text-sm font-extrabold text-[#0A2D62] shadow-xs">
              <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-lg sm:rounded-xl bg-orange-100 text-[#FF5A00] flex items-center justify-center text-[9px] sm:text-xs shrink-0">
                <FiAward className="text-[#FF5A00]" />
              </span>
              <span>बेहतर क्वालिटी</span>
            </div>

            <div className="flex items-center gap-1 sm:gap-2 bg-white/95 backdrop-blur-md border border-amber-200/90 px-2 py-0.5 sm:px-3.5 sm:py-1.5 rounded-xl sm:rounded-2xl text-[9px] sm:text-xs md:text-sm font-extrabold text-[#0A2D62] shadow-xs">
              <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-lg sm:rounded-xl bg-orange-100 text-[#FF5A00] flex items-center justify-center text-[9px] sm:text-xs shrink-0">
                <FiTruck className="text-[#FF5A00]" />
              </span>
              <span>तेज डिलीवरी</span>
            </div>

            <div className="flex items-center gap-1 sm:gap-2 bg-white/95 backdrop-blur-md border border-amber-200/90 px-2 py-0.5 sm:px-3.5 sm:py-1.5 rounded-xl sm:rounded-2xl text-[9px] sm:text-xs md:text-sm font-extrabold text-[#0A2D62] shadow-xs">
              <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-lg sm:rounded-xl bg-orange-100 text-[#FF5A00] flex items-center justify-center text-[9px] sm:text-xs shrink-0">
                <FiTag className="text-[#FF5A00]" />
              </span>
              <span>कस्टम प्रिंटिंग</span>
            </div>

            <div className="flex items-center gap-1 sm:gap-2 bg-white/95 backdrop-blur-md border border-amber-200/90 px-2 py-0.5 sm:px-3.5 sm:py-1.5 rounded-xl sm:rounded-2xl text-[9px] sm:text-xs md:text-sm font-extrabold text-[#0A2D62] shadow-xs">
              <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-lg sm:rounded-xl bg-orange-100 text-[#FF5A00] flex items-center justify-center text-[9px] sm:text-xs shrink-0">
                <FiCheckCircle className="text-[#FF5A00]" />
              </span>
              <span>बेहतरीन दाम</span>
            </div>

          </div>

          {/* Action Buttons */}
          <div className="flex flex-row flex-wrap justify-center items-center gap-2 sm:gap-4 w-full">
            <a 
              href="/categories" 
              className="bg-[#FF3D00] hover:bg-[#E63600] text-white font-extrabold text-[10px] sm:text-xs md:text-base px-4 py-1.5 sm:px-7 sm:py-3 rounded-xl sm:rounded-2xl shadow-md shadow-orange-500/20 hover:shadow-orange-500/35 transition-all duration-200 cursor-pointer"
            >
              अभी ऑर्डर करें
            </a>
            <a 
              href="https://wa.me/919770319418" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center justify-center gap-1 sm:gap-2 bg-[#118C4F] hover:bg-[#0E7743] text-white font-extrabold text-[10px] sm:text-xs md:text-base px-3.5 py-1.5 sm:px-6 sm:py-3 rounded-xl sm:rounded-2xl shadow-md shadow-green-600/20 hover:shadow-green-600/35 transition-all duration-200 cursor-pointer"
            >
              <FaWhatsapp className="text-xs sm:text-lg" />
              <span>WhatsApp पर जुड़ें</span>
            </a>
          </div>

        </div>

      </div>

      {/* Bottom Floating Stats Section Bar - Overlapping bottom edge cleanly without covering 15+ badge */}
      <div className="max-w-6xl mx-auto -mt-2 sm:-mt-4 md:-mt-5 lg:-mt-6 px-4 sm:px-6 relative z-20">
        <div className="bg-white rounded-2xl border border-gray-200/90 shadow-[0_12px_35px_rgba(0,0,0,0.1)] p-4 sm:p-5 md:p-6 backdrop-blur-md">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-0 divide-y md:divide-y-0 md:divide-x divide-gray-200">
            
            {/* Stat 1 */}
            <div className="flex items-center justify-center gap-3 p-2 sm:p-3">
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full border-2 border-[#0A2D62] text-[#0A2D62] flex items-center justify-center shrink-0">
                <FiCheckCircle size={22} className="stroke-[2.2]" />
              </div>
              <div className="text-left">
                <span className="block text-lg sm:text-xl font-black text-[#0A2D62] leading-none">15</span>
                <span className="block text-xs sm:text-sm font-bold text-gray-700 mt-1">वर्षों का अनुभव</span>
              </div>
            </div>

            {/* Stat 2 */}
            <div className="flex items-center justify-center gap-3 p-2 sm:p-3">
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full border-2 border-[#0A2D62] text-[#0A2D62] flex items-center justify-center shrink-0">
                <FiTruck size={22} className="stroke-[2.2]" />
              </div>
              <div className="text-left">
                <span className="block text-lg sm:text-xl font-black text-[#0A2D62] leading-none">500+</span>
                <span className="block text-xs sm:text-sm font-bold text-gray-700 mt-1">शहरों में डिलीवरी</span>
              </div>
            </div>

            {/* Stat 3 */}
            <div className="flex items-center justify-center gap-3 p-2 sm:p-3">
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full border-2 border-[#0A2D62] text-[#0A2D62] flex items-center justify-center shrink-0">
                <FiHeart size={22} className="stroke-[2.2]" />
              </div>
              <div className="text-left">
                <span className="block text-lg sm:text-xl font-black text-[#0A2D62] leading-none">1,00,000+</span>
                <span className="block text-xs sm:text-sm font-bold text-gray-700 mt-1">संतुष्ट ग्राहक</span>
              </div>
            </div>

            {/* Stat 4 */}
            <div className="flex items-center justify-center gap-3 p-2 sm:p-3">
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full border-2 border-[#0A2D62] text-[#0A2D62] flex items-center justify-center shrink-0">
                <FiHeadphones size={22} className="stroke-[2.2]" />
              </div>
              <div className="text-left">
                <span className="block text-lg sm:text-xl font-black text-[#0A2D62] leading-none">24×7</span>
                <span className="block text-xs sm:text-sm font-bold text-gray-700 mt-1">कस्टमर सपोर्ट</span>
              </div>
            </div>

          </div>
        </div>
      </div>

    </section>
  );
};

export default Banner;
