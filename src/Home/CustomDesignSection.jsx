import React from "react";
import { FiTag, FiZap, FiRefreshCw, FiFeather, FiCheckCircle } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

const CustomDesignSection = () => {
  const whatsappMessage = "नमस्ते! मैं अपनी चुनाव प्रचार सामग्री के लिए कस्टम डिज़ाइन बनवाना चाहता हूँ। कृपया जानकारी दें।";
  const whatsappUrl = `https://wa.me/919770319418?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <section className="w-full py-12 md:py-20 bg-gradient-to-b from-[#FFFDF9] via-[#FFF9F2] to-[#FFFDF9] relative overflow-hidden border-b border-gray-100">
      
      {/* Background Decorative Lighting */}
      <div className="absolute top-10 left-10 w-96 h-96 bg-orange-100/40 rounded-full blur-3xl -z-10 pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-amber-100/40 rounded-full blur-3xl -z-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* LEFT SIDE CONTENT */}
          <div className="lg:col-span-6 flex flex-col justify-between h-full">
            <div>
              {/* Header Tagline */}
              <div className="flex items-center gap-2 mb-3">
                <span className="text-[#FF5A00] font-black text-sm tracking-widest uppercase">
                  ••• प्रचार प्रभाव, जीत की पहचान •••
                </span>
              </div>

              {/* Main Title */}
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0A2D62] tracking-tight leading-tight mb-4">
                अपना खुद का डिज़ाइन <br />
                <span className="text-[#FF5A00]">बनवाएं</span>
              </h2>

              {/* Description */}
              <p className="text-sm sm:text-base text-gray-600 font-medium leading-relaxed mb-8 max-w-lg">
                अपने विचार बताएं, अपनी जरूरत चुनें और पाएं आकर्षक डिज़ाइन जो आपके प्रचार को नई पहचान दे।
              </p>

              {/* Feature Points 2x2 Grid */}
              <div className="grid grid-cols-2 gap-4 sm:gap-6 mb-10">
                <div className="flex items-center gap-3 bg-white/80 backdrop-blur-sm p-3.5 rounded-2xl border border-gray-100/80 shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-orange-100/80 flex items-center justify-center text-[#FF5A00] shrink-0">
                    <FiFeather size={20} />
                  </div>
                  <span className="text-xs sm:text-sm font-extrabold text-[#0A2D62]">आकर्षक डिज़ाइन</span>
                </div>

                <div className="flex items-center gap-3 bg-white/80 backdrop-blur-sm p-3.5 rounded-2xl border border-gray-100/80 shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-orange-100/80 flex items-center justify-center text-[#FF5A00] shrink-0">
                    <FiTag size={20} />
                  </div>
                  <span className="text-xs sm:text-sm font-extrabold text-[#0A2D62]">किफ़ायती मूल्य</span>
                </div>

                <div className="flex items-center gap-3 bg-white/80 backdrop-blur-sm p-3.5 rounded-2xl border border-gray-100/80 shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-orange-100/80 flex items-center justify-center text-[#FF5A00] shrink-0">
                    <FiZap size={20} />
                  </div>
                  <span className="text-xs sm:text-sm font-extrabold text-[#0A2D62]">त्वरित डिलीवरी</span>
                </div>

                <div className="flex items-center gap-3 bg-white/80 backdrop-blur-sm p-3.5 rounded-2xl border border-gray-100/80 shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-orange-100/80 flex items-center justify-center text-[#FF5A00] shrink-0">
                    <FiRefreshCw size={20} />
                  </div>
                  <span className="text-xs sm:text-sm font-extrabold text-[#0A2D62]">अनलिमिटेड सुधार</span>
                </div>
              </div>
            </div>

            {/* Bottom Left Artwork Illustration */}
            <div className="relative mt-2 max-w-md mx-auto lg:mx-0">
              <img 
                src="/images/optimized/design_form_artwork.webp" 
                width={448}
                height={448}
                loading="lazy"
                decoding="async"
                alt="चुनाव प्रचार सामग्री कस्टम डिज़ाइन सर्विस - बैनर, पोस्टर, झंडे" 
                className="w-full h-auto object-contain transform hover:scale-[1.02] transition-transform duration-300 drop-shadow-xl"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
            </div>
          </div>

          {/* RIGHT SIDE WHATSAPP CTA CARD */}
          <div className="lg:col-span-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 md:p-10 shadow-[0_12px_40px_rgba(0,0,0,0.06)] border border-gray-100 relative text-center flex flex-col items-center">
              
              {/* WhatsApp Icon Badge */}
              <div className="w-16 h-16 rounded-2xl bg-green-100/80 flex items-center justify-center text-[#118C4F] mb-5 shadow-sm">
                <FaWhatsapp size={34} />
              </div>

              <h3 className="text-2xl sm:text-3xl font-black text-[#0A2D62] tracking-tight mb-3">
                WhatsApp पर सीधे जुड़ें
              </h3>
              <p className="text-sm sm:text-base text-gray-600 font-medium leading-relaxed mb-6 max-w-md">
                अपना नाम, फोटो, चुनाव चिह्न और प्रचार सामग्री की जानकारी सीधे WhatsApp पर भेजें और तुरंत कस्टम डिज़ाइन पाएं।
              </p>

              {/* Quick Highlights */}
              <div className="w-full max-w-md space-y-2.5 text-left mb-7 bg-[#FDFBF7] border border-gray-100 rounded-2xl p-4">
                <div className="flex items-center gap-2.5 text-xs sm:text-sm font-bold text-[#0A2D62]">
                  <FiCheckCircle className="text-[#118C4F] shrink-0" size={17} />
                  <span>झंडे, बैनर, पोस्टर, टोपी व टी-शर्ट का कस्टम डिज़ाइन</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs sm:text-sm font-bold text-[#0A2D62]">
                  <FiCheckCircle className="text-[#118C4F] shrink-0" size={17} />
                  <span>प्रिंटिंग से पहले डिज़ाइन प्रीव्यू और तुरंत बदलाव</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs sm:text-sm font-bold text-[#0A2D62]">
                  <FiCheckCircle className="text-[#118C4F] shrink-0" size={17} />
                  <span>सीधे फैक्ट्री से थोक ऑर्डर व तेज़ डिलीवरी</span>
                </div>
              </div>

              {/* WhatsApp Button */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full max-w-md bg-gradient-to-r from-[#118C4F] to-[#16A34A] hover:from-[#0E7743] hover:to-[#118C4F] text-white font-black py-4 px-6 rounded-2xl shadow-lg shadow-green-600/25 flex items-center justify-center gap-3 text-base sm:text-lg transition-all duration-300 transform hover:scale-[1.01] active:scale-[0.99]"
              >
                <FaWhatsapp size={24} />
                <span>WhatsApp पर डिज़ाइन बनवाएं (+91 97703 19418)</span>
              </a>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default CustomDesignSection;
