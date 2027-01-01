import React, { useState, useEffect, useRef } from "react";
import { db } from "../Firebase";
import { collection, getDocs, limit, orderBy, query, where } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import { FiChevronLeft, FiChevronRight, FiShoppingCart } from "react-icons/fi";
import ProductPopup from "../Component/ProductPopup";
import OptimizedImage from "../Component/OptimizedImage";

const defaultArrivals = [
  {
    id: "arr-1",
    name: "BJP पार्टी झंडा",
    category: "ध्वज / झंडे",
    badge: "नया",
    image: "/images/optimized/bestseller_bjp_flag.webp"
  },
  {
    id: "arr-2",
    name: "कस्टम प्रमोशन किट",
    category: "प्रचार किट",
    badge: "नया",
    image: "/images/optimized/bestseller_election_banner.webp"
  },
  {
    id: "arr-3",
    name: "पार्टी कैप (टाई कलर)",
    category: "हेडगियर",
    badge: "नया",
    image: "/images/optimized/bestseller_election_cap.webp"
  },
  {
    id: "arr-4",
    name: "बैज / पट्टा",
    category: "पहचान / एक्सेसरीज",
    badge: "नया",
    image: "/images/optimized/bestseller_election_dupatta.webp"
  },
  {
    id: "arr-5",
    name: "पार्टी टी-शर्ट",
    category: "पहचान",
    badge: "नया",
    image: "/images/optimized/bestseller_election_tshirt.webp"
  }
];

const NewArrivals = () => {
  const [dbProducts, setDbProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [activeDot, setActiveDot] = useState(0);
  const navigate = useNavigate();
  const sliderRef = useRef(null);

  useEffect(() => {
    let active = true;

    async function loadNewArrivals() {
      try {
        const orderedQuery = query(
          collection(db, "products"),
          where("isNewArrival", "==", true),
          orderBy("createdAt", "desc"),
          limit(50)
        );
        let snap = await getDocs(orderedQuery);

        // If composite index isn't built yet or legacy docs lack createdAt, fall back to single-field equality query with limit(50)
        if (snap.empty) {
          const fallbackQuery = query(
            collection(db, "products"),
            where("isNewArrival", "==", true),
            limit(50)
          );
          snap = await getDocs(fallbackQuery);
        }

        if (active) {
          setDbProducts(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
        }
      } catch {
        try {
          const fallbackQuery = query(
            collection(db, "products"),
            where("isNewArrival", "==", true),
            limit(50)
          );
          const snap = await getDocs(fallbackQuery);
          if (active) {
            setDbProducts(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
          }
        } catch {
          // Keep defaultArrivals fallback gracefully
        }
      }
    }

    loadNewArrivals();
    return () => {
      active = false;
    };
  }, []);

  const productsToDisplay = dbProducts.length > 0 ? dbProducts : defaultArrivals;

  const slide = (direction) => {
    if (sliderRef.current) {
      const scrollVal = direction === "left" ? -300 : 300;
      sliderRef.current.scrollBy({ left: scrollVal, behavior: "smooth" });
    }
  };

  const handleScroll = () => {
    if (sliderRef.current) {
      const scrollLeft = sliderRef.current.scrollLeft;
      const maxScroll = sliderRef.current.scrollWidth - sliderRef.current.clientWidth;
      if (maxScroll > 0) {
        const index = Math.round((scrollLeft / maxScroll) * 4);
        setActiveDot(index);
      }
    }
  };

  return (
    <section className="py-16 px-4 bg-[#FDFDFD] relative overflow-hidden border-b border-gray-100">
      
      {/* Decorative Corner Tricolor Gradient Waves */}
      <div className="absolute -bottom-10 -left-10 w-64 h-32 bg-gradient-to-tr from-[#118C4F] via-[#118C4F]/40 to-transparent rounded-full blur-xl opacity-20 pointer-events-none"></div>
      <div className="absolute -bottom-10 -right-10 w-64 h-32 bg-gradient-to-tl from-[#FF5A00] via-[#FF5A00]/40 to-transparent rounded-full blur-xl opacity-20 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header Section */}
        <div className="text-center mb-10">
          <span className="text-xs uppercase tracking-widest text-[#FF5A00] font-black block mb-1">
            नवीनतम डिजाइन
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-[#0A2D62] tracking-tight">
            हमारे नए उत्पाद (New Arrivals)
          </h2>
          <p className="text-sm md:text-base text-gray-500 mt-2 max-w-xl mx-auto font-medium">
            संपूर्ण भारत के चुनाव अभियानों के लिए तैयार किए गए नवीनतम और आधुनिक प्रचार सामान
          </p>

          {/* Decorative Divider Line with Lotus Motif */}
          <div className="flex items-center justify-center gap-4 mt-4 max-w-xs mx-auto">
            <div className="h-[1px] bg-gradient-to-r from-transparent to-[#FF5A00]/40 flex-1"></div>
            <svg className="w-5 h-5 text-[#FF5A00]" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 3c-1.5 2.5-4 4-6.5 4.5 1.5 2 3.5 3.5 6.5 3.5s5-1.5 6.5-3.5C16 7 13.5 5.5 12 3zm0 9c-3.5 0-6 2-7.5 4.5 2.5.5 5.5 0 7.5-2.5 2 2.5 5 3 7.5 2.5C18 14 15.5 12 12 12z"/>
            </svg>
            <div className="h-[1px] bg-gradient-to-l from-transparent to-[#FF5A00]/40 flex-1"></div>
          </div>
        </div>

        {/* Carousel Slider Container */}
        <div className="relative group px-2 sm:px-4">
          
          {/* Navigation Controls */}
          <button 
            onClick={() => slide("left")}
            className="absolute -left-2 sm:-left-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white shadow-md border border-gray-100 flex items-center justify-center text-[#FF5A00] hover:scale-110 transition duration-200 cursor-pointer"
            aria-label="Previous Products"
          >
            <FiChevronLeft size={24} className="stroke-[2.5]" />
          </button>
          
          <button 
            onClick={() => slide("right")}
            className="absolute -right-2 sm:-right-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white shadow-md border border-gray-100 flex items-center justify-center text-[#FF5A00] hover:scale-110 transition duration-200 cursor-pointer"
            aria-label="Next Products"
          >
            <FiChevronRight size={24} className="stroke-[2.5]" />
          </button>

          {/* Cards Scroll View */}
          <div 
            ref={sliderRef}
            onScroll={handleScroll}
            className="flex gap-4 sm:gap-5 overflow-x-auto scrollbar-hide py-3 px-1 scroll-smooth"
          >
            {productsToDisplay.map((p) => {
              const imgSrc = p.image || (p.imageUrls && p.imageUrls.length > 0 ? p.imageUrls[0] : p.imageUrl) || "/images/optimized/bestseller_bjp_flag.webp";
              
              return (
                <div 
                  key={p.id}
                  className="w-[220px] sm:w-[240px] md:w-[245px] shrink-0 bg-white rounded-3xl border border-gray-100/90 p-3.5 shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-lg hover:-translate-y-1 transition-all duration-300 relative flex flex-col justify-between"
                >
                  <div>
                    {/* Top Green Badge */}
                    <span className="absolute top-5 left-5 z-10 bg-[#0E7743] text-white text-[11px] font-black px-2.5 py-0.5 rounded-md tracking-wide">
                      {p.badge || "नया"}
                    </span>

                    {/* Image Stage Container with Pedestal Effect */}
                    <div className="h-44 sm:h-48 w-full rounded-2xl bg-[#F4F6F4] mb-3 relative flex items-center justify-center p-3 overflow-hidden">
                      {/* Pedestal Shadow Circle */}
                      <div className="w-36 h-36 rounded-full bg-white/80 shadow-inner absolute bottom-2 flex items-center justify-center"></div>
                      
                      <OptimizedImage 
                        src={imgSrc}
                        variant="card"
                        width={450}
                        height={240}
                        fallbackSrc="/images/optimized/bestseller_bjp_flag.webp"
                        alt={`${p.name} - नया चुनाव प्रचार सामग्री उत्पाद`} 
                        className="w-full h-full object-contain relative z-10 filter drop-shadow-md group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>

                    {/* Product Metadata */}
                    <span className="block text-xs font-bold text-[#FF5A00] mb-0.5">
                      {p.category || "चुनाव प्रचार सामग्री"}
                    </span>
                    <h3 className="text-sm sm:text-base font-black text-[#0A2D62] leading-tight line-clamp-1 mb-3">
                      {p.name}
                    </h3>
                  </div>

                  {/* Outline Orange Order Button */}
                  <button 
                    onClick={() => {
                      setSelectedProduct(p);
                      setIsPopupOpen(true);
                    }}
                    className="w-full border-2 border-[#FF3D00] hover:bg-[#FF3D00] text-[#FF3D00] hover:text-white font-extrabold text-xs sm:text-sm py-2 rounded-xl flex items-center justify-center gap-1.5 transition-all duration-200 cursor-pointer shadow-xs"
                  >
                    <FiShoppingCart size={15} />
                    <span>देखें</span>
                  </button>

                </div>
              );
            })}
          </div>

          {/* Carousel Pagination Dots */}
          <div className="flex items-center justify-center gap-1.5 mt-5 mb-2">
            {[0, 1, 2, 3, 4].map((dotIdx) => (
              <span 
                key={dotIdx}
                className={`transition-all duration-300 rounded-full ${
                  activeDot === dotIdx 
                    ? "w-3 h-3 bg-[#FF5A00]" 
                    : "w-2 h-2 bg-gray-300"
                }`}
              />
            ))}
          </div>

        </div>

        {/* Bottom CTA Button "और देखें सभी उत्पाद →" */}
        <div className="text-center mt-6">
          <button 
            onClick={() => navigate("/categories")}
            className="border-2 border-[#118C4F] hover:bg-[#118C4F] text-[#118C4F] hover:text-white font-extrabold text-sm px-8 py-2.5 rounded-full inline-flex items-center gap-2 transition-all duration-300 cursor-pointer shadow-xs"
          >
            <span>और देखें सभी उत्पाद</span>
            <span>→</span>
          </button>
        </div>

        {/* Product Popup Modal */}
        <ProductPopup 
          product={selectedProduct}
          isOpen={isPopupOpen}
          onClose={() => {
            setIsPopupOpen(false);
            setSelectedProduct(null);
          }}
        />

      </div>
    </section>
  );
};

export default NewArrivals;
