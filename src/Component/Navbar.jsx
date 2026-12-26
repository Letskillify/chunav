import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { 
  FiSearch, FiShoppingBag, FiHeart, FiPhone, 
  FiTruck, FiLayers, FiCheckCircle, FiChevronDown, FiMenu, FiX 
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

const MarqueeTicker = () => {
  const keywords = [
    "चुनाव प्रचार सामग्री",
    "चुनावी झंडे और बैनर",
    "चुनाव पोस्टर और स्टिकर",
    "चुनाव कैप और टी-शर्ट",
    "चुनाव में उपयोगी सामग्री",
    "कस्टम प्रिंटिंग सेवा",
    "संपूर्ण भारत में डिलीवरी"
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
    <div className="w-full bg-[#FAF7F2] border-b border-orange-100/60 overflow-hidden py-2 shadow-inner">
      <div
        ref={trackRef}
        className="flex space-x-10 whitespace-nowrap text-xs md:text-sm text-[#0A2D62] font-black tracking-wide"
        style={{ willChange: "transform" }}
      >
        {[...keywords, ...keywords, ...keywords, ...keywords].map((word, index) => (
          <span key={index} className="flex items-center gap-2">
            <span className="text-[#FF5A00] font-bold">•</span> {word}
          </span>
        ))}
      </div>
    </div>
  );
};

export default function ElectionNavbar() {
  const [open, setOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showCategories, setShowCategories] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/categories?search=${encodeURIComponent(searchQuery)}`);
      setOpen(false);
    }
  };

  const categories = [
    { title: "झंडे (Flags)", slug: "झंडा" },
    { title: "बैनर (Banners)", slug: "बैनर" },
    { title: "पोस्टर (Posters)", slug: "पोस्टर" },
    { title: "स्टिकर (Stickers)", slug: "स्टिकर" },
    { title: "चुनावी टोपी (Caps)", slug: "टोपी" },
    { title: "टी-शर्ट (T-Shirts)", slug: "टी-शर्ट" },
    { title: "बैज और बिल्ले (Badges)", slug: "बैज" },
    { title: "कस्टम प्रिंटिंग (Printing)", slug: "कस्टम प्रिंटिंग" },
    { title: "कॉम्बो पैक (Combo Packs)", slug: "कॉम्बो पैक" },
  ];

  return (
    <header className="w-full z-50 transition-all duration-300">
      {/* Top Banner Strip */}
      <div className="bg-gradient-to-r from-[#FF5A00] to-[#FF7043] text-white py-2 px-4 text-xs md:text-sm font-medium">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-2">
            <span className="bg-white/20 px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider">NEW</span>
            <span className="font-semibold tracking-wide">संपूर्ण भारत चुनाव प्रचार सामग्री एवं कस्टम प्रिंटिंग सेवा</span>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-1">
            <span className="flex items-center gap-1.5"><FiTruck className="text-amber-200" /> सुपरफास्ट एक्सप्रेस डिलीवरी</span>
            <span className="flex items-center gap-1.5"><FiCheckCircle className="text-amber-200" /> 100% पक्का GST बिल</span>
            <span className="flex items-center gap-1.5"><FiLayers className="text-amber-200" /> बल्क ऑर्डर छूट</span>
          </div>
        </div>
      </div>

      {/* Main Header Area */}
      <div className={`w-full transition-all duration-300 ${
        isScrolled 
          ? "sticky top-0 bg-white/90 backdrop-blur-md shadow-lg border-b border-gray-100/50 py-3" 
          : "bg-white py-4 border-b border-gray-100"
      }`}>
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between gap-4">
          
          {/* Logo / Brand */}
          <Link to="/" className="flex items-center gap-3 shrink-0">
            <img 
              src="/images/optimized/logo.webp" 
              width={48}
              height={48}
              decoding="async"
              alt="चुनाव प्रचार सामग्री लोगो - भारत में ऑनलाइन चुनावी समान" 
              className="w-12 h-12 object-contain rounded-xl shadow-md border border-gray-100"
            />
            <div>
              <h1 className="text-xl sm:text-2xl font-black text-[#0A2D62] tracking-tight flex items-center gap-1.5">
                चुनाव प्रचार सामग्री
              </h1>
              <p className="text-xs text-[#FF5A00] font-bold tracking-wide">आपका विश्वास, हमारी जिम्मेदारी</p>
            </div>
          </Link>

          {/* Search bar */}
          <form onSubmit={handleSearch} className="hidden lg:flex items-center flex-1 max-w-lg relative">
            <input 
              type="text" 
              placeholder="उत्पाद या पार्टी सामग्री खोजें..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#F4F6F8] text-[#0A2D62] placeholder-[#0A2D62]/60 px-5 py-2.5 rounded-full border border-gray-200 focus:outline-none focus:border-[#FF5A00] focus:bg-white text-sm font-medium transition-all duration-300"
            />
            <button type="submit" className="absolute right-1 p-2 bg-[#FF5A00] text-white rounded-full hover:bg-[#FF7043] transition">
              <FiSearch size={16} />
            </button>
          </form>

          {/* Action CTAs */}
          <div className="flex items-center gap-3.5">
            <a 
              href="tel:+919770319418" 
              className="hidden md:flex items-center gap-2 text-xs md:text-sm font-bold text-[#0A2D62] hover:text-[#FF5A00] transition"
            >
              <span className="p-2 bg-[#F4F6F8] rounded-full text-[#FF5A00]"><FiPhone size={16} /></span>
              <span>+91 97703 19418</span>
            </a>

            <a 
              href="https://wa.me/919770319418" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-[#118C4F] hover:bg-[#118C4F]/95 text-white font-bold text-xs md:text-sm px-4 py-2.5 rounded-full shadow-md hover:shadow-lg transition-all duration-300"
            >
              <FaWhatsapp size={16} />
              <span className="hidden sm:inline">WhatsApp ऑर्डर</span>
            </a>

            {/* Mobile menu toggle */}
            <button 
              onClick={() => setOpen(!open)}
              className="lg:hidden p-2 text-[#0A2D62] bg-[#F4F6F8] rounded-xl hover:bg-gray-200 transition"
            >
              {open ? <FiX size={22} /> : <FiMenu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Desktop Mega Menu Navigation Bar */}
      <div className="hidden lg:block bg-[#0A2D62] text-white border-t border-white/5 py-1">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          <nav className="flex items-center gap-1">
            <Link to="/" className="px-4 py-3 text-sm font-semibold hover:text-[#FF5A00] transition">होम</Link>
            
            {/* Dropdown menu */}
            <div 
              className="relative"
              onMouseEnter={() => setShowCategories(true)}
              onMouseLeave={() => setShowCategories(false)}
            >
              <button className="flex items-center gap-1.5 px-4 py-3 text-sm font-semibold hover:text-[#FF5A00] transition cursor-pointer">
                सभी श्रेणियां <FiChevronDown size={14} />
              </button>
              {showCategories && (
                <div className="absolute left-0 top-full w-56 bg-white text-[#0A2D62] rounded-xl shadow-2xl py-3 border border-gray-100 z-50 animate-fade-in">
                  {categories.map((cat, idx) => (
                    <Link 
                      key={idx}
                      to={`/categories/${encodeURIComponent(cat.slug)}`}
                      className="block px-5 py-2.5 text-xs md:text-sm font-medium hover:bg-orange-50 hover:text-[#FF5A00] transition"
                    >
                      {cat.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link to="/categories/झंडा" className="px-4 py-3 text-sm font-semibold hover:text-[#FF5A00] transition">झंडे (Flags)</Link>
            <Link to="/categories/बैनर" className="px-4 py-3 text-sm font-semibold hover:text-[#FF5A00] transition">बैनर और पोस्टर</Link>
            <Link to="/categories/टोपी" className="px-4 py-3 text-sm font-semibold hover:text-[#FF5A00] transition">चुनावी टोपी & टी-शर्ट</Link>
            <Link to="/order" className="px-4 py-3 text-sm font-semibold hover:text-[#FF5A00] transition">ऑर्डर कैसे करें</Link>
            <Link to="/about" className="px-4 py-3 text-sm font-semibold hover:text-[#FF5A00] transition">हमारे बारे में</Link>
            <Link to="/contact" className="px-4 py-3 text-sm font-semibold hover:text-[#FF5A00] transition">संपर्क करें</Link>
          </nav>

          <Link 
            to="/categories" 
            className="bg-[#FF5A00] hover:bg-[#FF7043] text-white text-xs font-bold px-4 py-2 rounded-lg transition"
          >
            विशेष कॉम्बो ऑफर
          </Link>
        </div>
      </div>

      {/* Marquee Keyword Slider Strip directly below Navy Blue Navbar */}
      <MarqueeTicker />

      {/* Mobile Menu Panel */}
      {open && (
        <div className="lg:hidden fixed inset-0 top-[110px] bg-white z-40 border-t border-gray-100 flex flex-col p-6 overflow-y-auto">
          {/* Mobile Search */}
          <form onSubmit={handleSearch} className="flex items-center relative mb-6">
            <input 
              type="text" 
              placeholder="उत्पाद या पार्टी सामग्री खोजें..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#F4F6F8] text-[#0A2D62] px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#FF5A00] text-sm"
            />
            <button type="submit" className="absolute right-1 p-2.5 bg-[#FF5A00] text-white rounded-xl">
              <FiSearch size={18} />
            </button>
          </form>

          <nav className="flex flex-col gap-4 text-lg font-bold text-[#0A2D62] mb-8">
            <Link to="/" onClick={() => setOpen(false)} className="pb-2 border-b border-gray-100">होम</Link>
            <Link to="/categories" onClick={() => setOpen(false)} className="pb-2 border-b border-gray-100">सभी उत्पाद</Link>
            <Link to="/order" onClick={() => setOpen(false)} className="pb-2 border-b border-gray-100">ऑर्डर कैसे करें</Link>
            <Link to="/about" onClick={() => setOpen(false)} className="pb-2 border-b border-gray-100">हमारे बारे में</Link>
            <Link to="/contact" onClick={() => setOpen(false)} className="pb-2 border-b border-gray-100">संपर्क करें</Link>
          </nav>

          <div className="flex flex-col gap-3 mt-auto">
            <a 
              href="tel:+919770319418" 
              className="flex items-center justify-center gap-2 bg-[#0A2D62] text-white py-3 rounded-xl font-bold"
            >
              <FiPhone /> कॉल करें: +91 97703 19418
            </a>
          </div>
        </div>
      )}
    </header>
  );
}