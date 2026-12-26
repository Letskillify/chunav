import React, { useEffect, useState } from "react";
import { FiTruck, FiCheckCircle, FiHeart, FiHeadphones } from "react-icons/fi";
import { useSiteMedia } from "../context/siteMediaStore";
import OptimizedImage from "../Component/OptimizedImage";

const DESKTOP_MEDIA_QUERY = "(min-width: 640px)";

const Banner = () => {
  const { siteMedia: heroMedia } = useSiteMedia();
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia(DESKTOP_MEDIA_QUERY).matches : true
  );

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mql = window.matchMedia(DESKTOP_MEDIA_QUERY);
    const onChange = (e) => setIsDesktop(e.matches);
    setIsDesktop(mql.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      {/* 📱 MOBILE VIEW BANNER (Only mounted when viewport < 640px so desktop hero is never fetched on mobile) */}
      {!isDesktop && (
        <section className="w-full bg-[#FAFAFA] pt-3 pb-6 px-3">
          <div className="w-full max-w-[480px] mx-auto overflow-hidden rounded-2xl shadow-xl border border-blue-100 bg-gradient-to-b from-white via-[#F0F7FF] to-[#D8EEFF] relative">
            {heroMedia.heroMobileUrl && (
              <OptimizedImage
                src={heroMedia.heroMobileUrl}
                variant="heroMobile"
                width={480}
                height={260}
                priority="high"
                alt="चुनाव प्रचार सामग्री बैनर"
                className="w-full h-40 object-cover"
              />
            )}

            {/* Main Hero Content */}
            <div className="px-4 pt-6 pb-5 text-center">
              <h1 className="text-lg font-black text-[#1B1464] leading-relaxed">
                <span className="text-[#D81B60]">सभी पार्टियों</span> एवं{" "}
                <span className="text-[#D81B60]">निर्दलीय</span> प्रत्याशियों का झंडा, दुपट्टा, गमछा
                <br />
                बिल्ला, टोपी, टी-शर्ट एवं समस्त प्रकार की
                <br />
                चुनाव प्रचार सामग्री मिलने का एक मात्र स्थान
              </h1>
            </div>

            {/* Yellow National Service Strip */}
            <div className="w-full bg-[#FFEB3B] py-2 px-3 text-center">
              <p className="text-xs font-extrabold text-[#1B1464] tracking-wide">
                संपूर्ण भारत में तेज़ डिलीवरी • थोक एवं कस्टम प्रचार सामग्री
              </p>
            </div>

            {/* Dark Navy Website Strip */}
            <div className="w-full bg-[#1B1464] py-2.5 px-3 text-center">
              <p className="text-sm font-black text-white tracking-wider">
                www.chunavpracharsamagri.com
              </p>
            </div>
          </div>
        </section>
      )}

      {/* 💻 DESKTOP VIEW BANNER (Only mounted when viewport >= 640px) */}
      {isDesktop && (
        <section className="flex w-full bg-[#FAFAFA] pt-4 sm:pt-6 md:pt-8 pb-8 sm:pb-12 px-3 sm:px-6 relative overflow-hidden sm:min-h-[540px] lg:min-h-[620px] flex-col justify-center">
          <OptimizedImage
            src={heroMedia.heroDesktopUrl || "/images/optimized/hero_banner_background.webp"}
            variant="heroDesktop"
            width={1024}
            height={517}
            priority="high"
            fallbackSrc="/images/optimized/hero_banner_background.webp"
            alt="चुनाव प्रचार सामग्री मुख्य बैनर"
            className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
          />

          {/* Main Banner Poster Box */}
          <div className="max-w-7xl mx-auto relative rounded-2xl sm:rounded-3xl overflow-hidden w-full flex items-center justify-center">
            {/* Center Overlaid Content */}
            <div className="relative z-10 w-[56%] sm:w-[54%] lg:w-[50%] px-2 sm:px-4 flex flex-col items-center text-center my-auto pb-4 sm:pb-8">
              <div className="w-full rounded-2xl overflow-hidden shadow-xl border border-blue-100/80 bg-gradient-to-b from-white/95 via-[#EFF6FF]/95 to-[#D6ECFF]/95 backdrop-blur-sm">
                <div className="px-4 md:px-6 py-5 md:py-7 text-center">
                  <h1 className="text-base md:text-xl lg:text-2xl font-black text-[#1B1464] leading-relaxed tracking-tight">
                    <span className="text-[#D81B60]">सभी पार्टियों</span> एवं{" "}
                    <span className="text-[#D81B60]">निर्दलीय</span> प्रत्याशियों का झंडा, दुपट्टा, गमछा
                    <br />
                    बिल्ला, टोपी, टी-शर्ट एवं समस्त प्रकार की
                    <br />
                    चुनाव प्रचार सामग्री मिलने का एक मात्र स्थान
                  </h1>
                </div>

                <div className="w-full bg-[#FFEB3B] py-2 px-4 text-center">
                  <p className="text-xs md:text-sm lg:text-base font-extrabold text-[#1B1464] tracking-wide">
                    संपूर्ण भारत में तेज़ डिलीवरी • थोक एवं कस्टम प्रचार सामग्री
                  </p>
                </div>

                <div className="w-full bg-[#1B1464] py-2.5 px-4 text-center">
                  <p className="text-sm md:text-base lg:text-lg font-black text-white tracking-wider">
                    www.chunavpracharsamagri.com
                  </p>
                </div>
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
      )}
    </>
  );
};

export default Banner;
