import React from "react";
import { FiAward, FiTruck, FiTag, FiCheckCircle, FiHeart, FiHeadphones } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

const Banner = () => {
  return (
    <>
      {/* 📱 MOBILE VIEW BANNER (Visible on screens < 640px) - Matches 2nd Reference Image */}
      <section className="block sm:hidden w-full bg-[#FAFAFA] pt-2 pb-6 px-3">
        <div className="relative w-full max-w-[480px] mx-auto overflow-hidden rounded-2xl shadow-xl border border-gray-100 bg-[#FDFBF7]">
          {/* Mobile Poster Graphic (Image 2) */}
          <img 
            src="/images/hero_banner_mobile.png" 
            alt="चुनाव प्रचार सामग्री - राजस्थान नगर निकाय एवं पंचायती राज चुनाव" 
            className="w-full h-auto block select-none"
          />

          {/* Interactive Clickable Hotspots overlaying the poster buttons */}
          <a 
            href="/categories" 
            className="absolute top-[54.5%] left-[16%] w-[32%] h-[5%] z-20 rounded-xl cursor-pointer active:bg-orange-500/20 transition-all"
            title="अभी ऑर्डर करें"
            aria-label="अभी ऑर्डर करें"
          />
          <a 
            href="https://wa.me/919770319418" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="absolute top-[54.5%] right-[16%] w-[34%] h-[5%] z-20 rounded-xl cursor-pointer active:bg-green-500/20 transition-all"
            title="WhatsApp पर जुड़ें"
            aria-label="WhatsApp पर जुड़ें"
          />
        </div>
      </section>

      {/* 💻 DESKTOP VIEW BANNER (Visible on screens >= 640px) - Matches 1st Reference Image */}
      <section className="hidden sm:flex w-full bg-[#FAFAFA] pt-4 sm:pt-6 md:pt-8 pb-8 sm:pb-12 px-3 sm:px-6 relative overflow-hidden sm:min-h-[540px] lg:min-h-[620px] flex-col justify-center" style={{"background": "url('/images/hero_banner_background.png') no-repeat center/cover"}}>
        
        {/* Main Banner Poster Box */}
        <div className="max-w-7xl mx-auto relative rounded-2xl sm:rounded-3xl overflow-hidden w-full flex items-center justify-center">
          
          {/* Center Overlaid Content (Headlines, Pills & Buttons) */}
          <div className="relative z-10 w-[55%] sm:w-[52%] lg:w-[50%] px-1 sm:px-4 flex flex-col items-center text-center my-auto pb-4 sm:pb-8">
            
            {/* Sub-heading Navy */}
            <span className="text-xl md:text-2xl lg:text-3xl font-black text-[#0A2D62] tracking-tight mb-1 drop-shadow-xs">
              जीतने वाले उम्मीदवार
            </span>

            {/* Headline Orange */}
            <h1 className="text-2xl md:text-4xl lg:text-5xl font-black text-[#FF3D00] leading-tight tracking-tight mb-1 drop-shadow-xs">
              चुनाव की तैयारी बाद में,
            </h1>

            {/* Headline Green */}
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-black text-[#118C4F] leading-tight tracking-tight mb-3 drop-shadow-xs">
              प्रचार की तैयारी पहले करते हैं!
            </h2>

            {/* Subheadline Tag */}
            <p className="text-xs md:text-sm lg:text-base font-extrabold text-gray-800 tracking-wide mb-5">
              राजस्थान नगर निकाय एवं पंचायती राज चुनाव 2024-25
            </p>

            {/* 4 Feature Badges (Pills) */}
            <div className="flex flex-wrap justify-center items-center gap-2.5 mb-6 w-full">
              
              <div className="flex items-center gap-2 bg-white/95 backdrop-blur-md border border-amber-200/90 px-3.5 py-1.5 rounded-2xl text-xs md:text-sm font-extrabold text-[#0A2D62] shadow-xs">
                <span className="w-5 h-5 rounded-xl bg-orange-100 text-[#FF5A00] flex items-center justify-center text-xs shrink-0">
                  <FiAward className="text-[#FF5A00]" />
                </span>
                <span>बेहतर क्वालिटी</span>
              </div>

              <div className="flex items-center gap-2 bg-white/95 backdrop-blur-md border border-amber-200/90 px-3.5 py-1.5 rounded-2xl text-xs md:text-sm font-extrabold text-[#0A2D62] shadow-xs">
                <span className="w-5 h-5 rounded-xl bg-orange-100 text-[#FF5A00] flex items-center justify-center text-xs shrink-0">
                  <FiTruck className="text-[#FF5A00]" />
                </span>
                <span>तेज डिलीवरी</span>
              </div>

              <div className="flex items-center gap-2 bg-white/95 backdrop-blur-md border border-amber-200/90 px-3.5 py-1.5 rounded-2xl text-xs md:text-sm font-extrabold text-[#0A2D62] shadow-xs">
                <span className="w-5 h-5 rounded-xl bg-orange-100 text-[#FF5A00] flex items-center justify-center text-xs shrink-0">
                  <FiTag className="text-[#FF5A00]" />
                </span>
                <span>कस्टम प्रिंटिंग</span>
              </div>

              <div className="flex items-center gap-2 bg-white/95 backdrop-blur-md border border-amber-200/90 px-3.5 py-1.5 rounded-2xl text-xs md:text-sm font-extrabold text-[#0A2D62] shadow-xs">
                <span className="w-5 h-5 rounded-xl bg-orange-100 text-[#FF5A00] flex items-center justify-center text-xs shrink-0">
                  <FiCheckCircle className="text-[#FF5A00]" />
                </span>
                <span>बेहतरीन दाम</span>
              </div>

            </div>

            {/* Action Buttons */}
            <div className="flex flex-row flex-wrap justify-center items-center gap-4 w-full">
              <a 
                href="/categories" 
                className="bg-[#FF3D00] hover:bg-[#E63600] text-white font-extrabold text-xs md:text-base px-7 py-3 rounded-2xl shadow-md shadow-orange-500/20 hover:shadow-orange-500/35 transition-all duration-200 cursor-pointer"
              >
                अभी ऑर्डर करें
              </a>
              <a 
                href="https://wa.me/919770319418" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center justify-center gap-2 bg-[#118C4F] hover:bg-[#0E7743] text-white font-extrabold text-xs md:text-base px-6 py-3 rounded-2xl shadow-md shadow-green-600/20 hover:shadow-green-600/35 transition-all duration-200 cursor-pointer"
              >
                <FaWhatsapp className="text-lg" />
                <span>WhatsApp पर जुड़ें</span>
              </a>
            </div>

          </div>

        </div>

        {/* Bottom Floating Stats Section Bar */}
        <div className="max-w-6xl mx-auto -mt-4 md:-mt-5 lg:-mt-6 px-4 sm:px-6 relative z-20">
          <div className="bg-white rounded-2xl border border-gray-200/90 shadow-[0_12px_35px_rgba(0,0,0,0.1)] p-5 md:p-6 backdrop-blur-md">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-0 divide-y md:divide-y-0 md:divide-x divide-gray-200">
              
              {/* Stat 1 */}
              <div className="flex items-center justify-center gap-3 p-3">
                <div className="w-12 h-12 rounded-full border-2 border-[#0A2D62] text-[#0A2D62] flex items-center justify-center shrink-0">
                  <FiCheckCircle size={22} className="stroke-[2.2]" />
                </div>
                <div className="text-left">
                  <span className="block text-xl font-black text-[#0A2D62] leading-none">15</span>
                  <span className="block text-xs sm:text-sm font-bold text-gray-700 mt-1">वर्षों का अनुभव</span>
                </div>
              </div>

              {/* Stat 2 */}
              <div className="flex items-center justify-center gap-3 p-3">
                <div className="w-12 h-12 rounded-full border-2 border-[#0A2D62] text-[#0A2D62] flex items-center justify-center shrink-0">
                  <FiTruck size={22} className="stroke-[2.2]" />
                </div>
                <div className="text-left">
                  <span className="block text-xl font-black text-[#0A2D62] leading-none">500+</span>
                  <span className="block text-xs sm:text-sm font-bold text-gray-700 mt-1">शहरों में डिलीवरी</span>
                </div>
              </div>

              {/* Stat 3 */}
              <div className="flex items-center justify-center gap-3 p-3">
                <div className="w-12 h-12 rounded-full border-2 border-[#0A2D62] text-[#0A2D62] flex items-center justify-center shrink-0">
                  <FiHeart size={22} className="stroke-[2.2]" />
                </div>
                <div className="text-left">
                  <span className="block text-xl font-black text-[#0A2D62] leading-none">1,00,000+</span>
                  <span className="block text-xs sm:text-sm font-bold text-gray-700 mt-1">संतुष्ट ग्राहक</span>
                </div>
              </div>

              {/* Stat 4 */}
              <div className="flex items-center justify-center gap-3 p-3">
                <div className="w-12 h-12 rounded-full border-2 border-[#0A2D62] text-[#0A2D62] flex items-center justify-center shrink-0">
                  <FiHeadphones size={22} className="stroke-[2.2]" />
                </div>
                <div className="text-left">
                  <span className="block text-xl font-black text-[#0A2D62] leading-none">24×7</span>
                  <span className="block text-xs sm:text-sm font-bold text-gray-700 mt-1">कस्टमर सपोर्ट</span>
                </div>
              </div>

            </div>
          </div>
        </div>

      </section>
    </>
  );
};

export default Banner;
