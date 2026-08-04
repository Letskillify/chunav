import React, { useState } from "react";
import { FiEdit3, FiSend, FiLock, FiTag, FiZap, FiRefreshCw, FiFeather } from "react-icons/fi";

const CustomDesignSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    item: "",
    size: "",
    details: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "details" && value.length > 200) return;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = `नमस्ते! मैं अपनी प्रचार सामग्री के लिए कस्टम डिज़ाइन बनवाना चाहता हूँ।\n\n📌 *विवरण:*\n• नाम: ${formData.name || "उम्मीदवार"}\n• मोबाइल: ${formData.mobile || "नहीं दिया"}\n• उत्पाद (चीज़): ${formData.item || "चयनित नहीं"}\n• साइज़: ${formData.size || "चयनित नहीं"}\n• विशेष आवश्यकताएं: ${formData.details || "कोई विशेष निर्देश नहीं"}`;
    
    window.open(`https://wa.me/919770319418?text=${encodeURIComponent(message)}`, "_blank");
  };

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
                src="/images/design_form_artwork.png" 
                alt="चुनाव प्रचार सामग्री कस्टम डिज़ाइन सर्विस - बैनर, पोस्टर, झंडे" 
                className="w-full h-auto object-contain transform hover:scale-[1.02] transition-transform duration-300 drop-shadow-xl"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
            </div>
          </div>

          {/* RIGHT SIDE FORM CARD */}
          <div className="lg:col-span-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 md:p-10 shadow-[0_12px_40px_rgba(0,0,0,0.06)] border border-gray-100 relative">
              
              {/* Form Header */}
              <div className="flex items-start gap-4 mb-6 pb-4 border-b border-gray-100">
                <div className="w-12 h-12 rounded-2xl bg-orange-100/80 flex items-center justify-center text-[#FF5A00] shrink-0">
                  <FiEdit3 size={24} />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-[#0A2D62] tracking-tight">
                    डिज़ाइन के लिए जानकारी दें
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-500 font-semibold mt-1">
                    कृपया सही जानकारी भरें ताकि हम बेहतर डिज़ाइन बना सकें।
                  </p>
                </div>
              </div>

              {/* Form Body */}
              <form onSubmit={handleSubmit} className="space-y-4">
                
                {/* Row 1: Name & Mobile */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-black text-[#0A2D62] mb-1.5">
                      आपका नाम <span className="text-[#FF5A00]">*</span>
                    </label>
                    <input 
                      type="text" 
                      name="name"
                      required
                      placeholder="उदाहरण: राजेश शर्मा"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full bg-[#FDFBF7] border border-gray-200 rounded-xl px-4 py-3 text-sm font-semibold text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#FF5A00] focus:bg-white transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-black text-[#0A2D62] mb-1.5">
                      मोबाइल नंबर <span className="text-[#FF5A00]">*</span>
                    </label>
                    <input 
                      type="tel" 
                      name="mobile"
                      required
                      placeholder="उदाहरण: 9876543210"
                      value={formData.mobile}
                      onChange={handleChange}
                      className="w-full bg-[#FDFBF7] border border-gray-200 rounded-xl px-4 py-3 text-sm font-semibold text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#FF5A00] focus:bg-white transition-all"
                    />
                  </div>
                </div>

                {/* Row 2: Item & Size */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-black text-[#0A2D62] mb-1.5">
                      चीज़ चुनें <span className="text-[#FF5A00]">*</span>
                    </label>
                    <select 
                      name="item"
                      required
                      value={formData.item}
                      onChange={handleChange}
                      className="w-full bg-[#FDFBF7] border border-gray-200 rounded-xl px-4 py-3 text-sm font-semibold text-gray-800 focus:outline-none focus:border-[#FF5A00] focus:bg-white transition-all cursor-pointer"
                    >
                      <option value="">चुनें</option>
                      <option value="झंडा (Flag)">झंडा (Flag)</option>
                      <option value="बैनर / फ्लेक्स (Banner)">बैनर / फ्लेक्स (Banner)</option>
                      <option value="पोस्टर (Poster)">पोस्टर (Poster)</option>
                      <option value="स्टिकर (Sticker)">स्टिकर (Sticker)</option>
                      <option value="टोपी / टी-शर्ट (Cap/T-shirt)">टोपी / टी-शर्ट (Cap/T-shirt)</option>
                      <option value="अन्य प्रचार सामग्री">अन्य प्रचार सामग्री</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-black text-[#0A2D62] mb-1.5">
                      साइज़ <span className="text-[#FF5A00]">*</span>
                    </label>
                    <select 
                      name="size"
                      required
                      value={formData.size}
                      onChange={handleChange}
                      className="w-full bg-[#FDFBF7] border border-gray-200 rounded-xl px-4 py-3 text-sm font-semibold text-gray-800 focus:outline-none focus:border-[#FF5A00] focus:bg-white transition-all cursor-pointer"
                    >
                      <option value="">साइज़ चुनें</option>
                      <option value="स्मॉल (Small)">स्मॉल (Small)</option>
                      <option value="मीडियम (Medium)">मीडियम (Medium)</option>
                      <option value="लार्ज (Large)">लार्ज (Large)</option>
                      <option value="कस्टम साइज़">कस्टम साइज़ (Custom Size)</option>
                    </select>
                  </div>
                </div>

                {/* Row 3: Textarea */}
                <div>
                  <label className="block text-xs font-black text-[#0A2D62] mb-1.5">
                    अन्य जानकारी / विशेष आवश्यकताएं
                  </label>
                  <div className="relative">
                    <textarea 
                      name="details"
                      rows={4}
                      placeholder="यहाँ अपनी कोई विशेष आवश्यकता या जानकारी लिखें..."
                      value={formData.details}
                      onChange={handleChange}
                      className="w-full bg-[#FDFBF7] border border-gray-200 rounded-xl px-4 py-3 text-sm font-semibold text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#FF5A00] focus:bg-white transition-all resize-none"
                    />
                    <span className="absolute bottom-3 right-3 text-[11px] font-bold text-gray-400 pointer-events-none">
                      {formData.details.length}/200
                    </span>
                  </div>
                </div>

                {/* Submit Button */}
                <button 
                  type="submit"
                  className="w-full mt-2 bg-gradient-to-r from-[#FF5A00] to-[#FF7043] hover:from-[#FF4500] hover:to-[#FF5A00] text-white font-black py-4 px-6 rounded-2xl shadow-lg shadow-orange-500/25 flex items-center justify-center gap-2 text-base sm:text-lg transition-all duration-300 transform hover:scale-[1.01] active:scale-[0.99]"
                >
                  <FiSend size={18} className="transform rotate-45 -mt-0.5" />
                  <span>डिज़ाइन के लिए सबमिट करें</span>
                </button>

                {/* Footer Security Note */}
                <div className="flex items-center justify-center gap-1.5 text-xs text-gray-400 font-semibold pt-2">
                  <FiLock size={13} className="text-gray-400" />
                  <span>आपकी जानकारी सुरक्षित है और गोपनीय रखी जाएगी।</span>
                </div>

              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default CustomDesignSection;
