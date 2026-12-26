import React from "react";
import { useNavigate } from "react-router-dom";
import { useSiteMedia } from "../context/siteMediaStore";
import OptimizedImage from "../Component/OptimizedImage";
import { HOME_CATEGORIES } from "../config/categoriesConfig";

const CategoriesSection = () => {
  const navigate = useNavigate();
  const { siteMedia } = useSiteMedia();
  const categoryOverrides = siteMedia?.categoryImages || {};

  const handlePartyClick = (slug) => {
    navigate(`/categories/${encodeURIComponent(slug)}`);
  };

  return (
    <section className="w-full py-8 md:py-10 bg-[#FAFAFA] border-y border-gray-200/60 shadow-sm relative">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Section Header with Orange Infinity-Style Dividers */}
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

          {/* Title */}
          <h2 className="text-lg sm:text-2xl md:text-3xl font-black text-[#1A1A1A] tracking-tight px-1 text-center whitespace-nowrap">
            पार्टी अनुसार सामग्री देखें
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

        {/* Circular Party & Category Items Row */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:flex md:flex-wrap md:justify-center md:items-center gap-3 sm:gap-6 md:gap-8 lg:gap-10">
          {HOME_CATEGORIES.map((party) => (
            <div 
              key={party.id}
              onClick={() => handlePartyClick(party.slug)}
              className="group cursor-pointer flex flex-col items-center justify-start transition-transform duration-200"
            >
              {/* Circular Badge */}
              <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 rounded-full bg-white border-2 border-gray-100 p-0.5 shadow-[0_4px_12px_rgba(0,0,0,0.12)] group-hover:shadow-[0_6px_20px_rgba(230,81,0,0.3)] group-hover:scale-105 transition-all duration-300 overflow-hidden flex items-center justify-center">
                <OptimizedImage 
                  src={
                    categoryOverrides[party.firebaseValue] ||
                    categoryOverrides[party.slug] ||
                    categoryOverrides[party.name] ||
                    party.icon
                  } 
                  variant="categoryIcon"
                  width={200}
                  height={200}
                  fallbackSrc="/images/other_parties.svg"
                  alt={`${party.name} चुनाव प्रचार सामग्री - झंडे पोस्टर बैनर`} 
                  className="w-full h-full object-cover rounded-full"
                />
              </div>

              {/* Party Name Label */}
              <span className="text-xs sm:text-sm font-extrabold text-[#1F2937] text-center mt-2 leading-tight group-hover:text-[#E65100] transition-colors">
                {party.name}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default CategoriesSection;
