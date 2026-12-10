import React, { useState } from "react";
import { FiPhoneCall, FiMail, FiMapPin, FiUser, FiMessageSquare, FiShield, FiArrowRight } from "react-icons/fi";
import { FaWhatsapp, FaFacebookF, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const whatsappMessage = `नमस्ते! मैं अपनी चुनाव प्रचार सामग्री के संबंध में मैसेज भेज रहा हूँ।\n\n📌 *विवरण:*\n• नाम: ${formData.name}\n• ईमेल: ${formData.email || "नहीं दिया"}\n• संदेश: ${formData.message}`;
    const whatsappUrl = `https://wa.me/919770319418?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(whatsappUrl, '_blank');
    setFormData({ name: "", email: "", message: "" });
  };

  const contactViaWhatsApp = () => {
    const phoneNumber = "919770319418";
    const message = `नमस्ते, मैं ${formData.name || "एक ग्राहक"} हूं। मैं आपके चुनाव प्रचार उत्पादों के बारे में जानकारी चाहता/चाहती हूं।${formData.message ? `\n\nसंदेश: ${formData.message}` : ''}`;
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="py-12 sm:py-16 px-4 bg-[#F8FAFC] flex items-center justify-center">
      <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 rounded-[2.5rem] overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.12)] border border-gray-100 bg-white">
        
        {/* Left Information Column (Saffron/Orange Gradient) */}
        <div className="bg-gradient-to-br from-[#C83400] via-[#D83A00] to-[#9E2200] text-white p-8 sm:p-10 md:p-12 relative flex flex-col justify-between overflow-hidden">
          
          {/* Top-left subtle dotted grid pattern accent */}
          <div className="absolute top-0 left-0 w-32 h-32 opacity-15 pointer-events-none bg-[radial-gradient(#fff_2px,transparent_2px)] [background-size:12px_12px]"></div>

          {/* Top-right Lotus Motif Watermark */}
          <svg className="w-24 h-24 text-orange-200/15 absolute top-8 right-6 pointer-events-none" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 3c-1.5 2.5-4 4-6.5 4.5 1.5 2 3.5 3.5 6.5 3.5s5-1.5 6.5-3.5C16 7 13.5 5.5 12 3zm0 9c-3.5 0-6 2-7.5 4.5 2.5.5 5.5 0 7.5-2.5 2 2.5 5 3 7.5 2.5C18 14 15.5 12 12 12z"/>
          </svg>

          <div className="relative z-10">
            {/* Sub-heading Tag */}
            <span className="text-[11px] uppercase font-black text-[#FFD700] tracking-widest block mb-2">
              WE'RE HERE FOR YOU
            </span>

            {/* Main Heading */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight mb-3">
              Get in Touch
            </h2>

            {/* Description */}
            <p className="text-xs sm:text-sm text-white/90 font-medium leading-relaxed mb-8 max-w-sm">
              Have any questions about our premium election campaign products? We're here to help and would love to hear from you.
            </p>

            {/* Contact Items List */}
            <div className="space-y-4">
              
              {/* Call Us */}
              <div className="flex items-center gap-4 pb-3.5 border-b border-white/15">
                <div className="w-11 h-11 rounded-full bg-white text-[#D83A00] shadow-md flex items-center justify-center shrink-0">
                  <FiPhoneCall size={20} className="stroke-[2.2]" />
                </div>
                <div>
                  <span className="text-xs font-bold text-white/80 block">Call Us</span>
                  <span className="text-sm sm:text-base font-black text-white block">+91 9770319418</span>
                </div>
              </div>

              {/* Email Us */}
              <div className="flex items-center gap-4 pb-3.5 border-b border-white/15">
                <div className="w-11 h-11 rounded-full bg-white text-[#D83A00] shadow-md flex items-center justify-center shrink-0">
                  <FiMail size={20} className="stroke-[2.2]" />
                </div>
                <div>
                  <span className="text-xs font-bold text-white/80 block">Email Us</span>
                  <span className="text-sm sm:text-base font-black text-white block">chunavpracharsamagri@gmail.com</span>
                </div>
              </div>

              {/* Visit Us */}
              {/* <div className="flex items-center gap-4 pb-3.5 border-b border-white/15">
                <div className="w-11 h-11 rounded-full bg-white text-[#D83A00] shadow-md flex items-center justify-center shrink-0">
                  <FiMapPin size={20} className="stroke-[2.2]" />
                </div>
                <div>
                  <span className="text-xs font-bold text-white/80 block">Visit Us</span>
                  <span className="text-sm sm:text-base font-black text-white block">Pan India Bulk Supply & Express Delivery</span>
                </div>
              </div> */}

              {/* WhatsApp Us */}
              <div className="flex items-center gap-4 pb-3.5">
                <div className="w-11 h-11 rounded-full bg-white text-[#D83A00] shadow-md flex items-center justify-center shrink-0">
                  <FaWhatsapp size={22} className="text-[#D83A00]" />
                </div>
                <div>
                  <span className="text-xs font-bold text-white/80 block">WhatsApp Us</span>
                  <span className="text-sm sm:text-base font-black text-white block">+91 9770319418</span>
                </div>
              </div>

            </div>
          </div>

          {/* Follow Us Card Box */}
          <div className="bg-[#FFFDF9] text-[#0A2D62] rounded-3xl p-4 sm:p-5 shadow-lg border border-amber-100/80 mt-8 relative z-10 text-center">
            
            {/* Header Line Divider */}
            <div className="flex items-center justify-center gap-3 mb-3.5">
              <div className="h-[1px] bg-amber-300 w-8"></div>
              <span className="text-xs font-black text-[#0A2D62] tracking-wider uppercase">Follow Us</span>
              <div className="h-[1px] bg-amber-300 w-8"></div>
            </div>

            {/* Social Icons */}
            <div className="flex items-center justify-center gap-3 sm:gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-[#1877F2] text-white flex items-center justify-center hover:scale-110 transition duration-200 shadow-sm" aria-label="Facebook">
                <FaFacebookF size={16} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-[#1DA1F2] text-white flex items-center justify-center hover:scale-110 transition duration-200 shadow-sm" aria-label="Twitter">
                <FaTwitter size={16} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#FFDC80] via-[#F56040] to-[#833AB4] text-white flex items-center justify-center hover:scale-110 transition duration-200 shadow-sm" aria-label="Instagram">
                <FaInstagram size={17} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-[#FF0000] text-white flex items-center justify-center hover:scale-110 transition duration-200 shadow-sm" aria-label="YouTube">
                <FaYoutube size={17} />
              </a>
            </div>

          </div>

          {/* Bottom Tricolor Edge Wave Graphic Accent */}
          <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-tr from-[#118C4F] via-[#FF5A00]/50 to-transparent pointer-events-none opacity-40"></div>

        </div>

        {/* Right Form Section (White Container) */}
        <div className="bg-white p-8 sm:p-10 md:p-12 flex flex-col justify-between relative">
          
          <div>
            {/* Top Paper Plane Badge Icon */}
            <div className="relative text-center mb-6">
              {/* Arc dashed line motif */}
              <svg className="w-48 h-8 text-amber-200 mx-auto mb-1 stroke-current" fill="none" viewBox="0 0 200 30">
                <path d="M10 25 Q100 0 190 25" strokeWidth="2" strokeDasharray="4 4" />
              </svg>
              
              <div className="w-14 h-14 rounded-full bg-orange-100/70 border border-orange-200/90 text-[#FF3D00] flex items-center justify-center mx-auto -mt-6 shadow-sm">
                <svg className="w-6 h-6 text-[#FF3D00] transform rotate-45 -translate-y-0.5 translate-x-0.5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
                </svg>
              </div>

              <h3 className="text-2xl sm:text-3xl font-black text-[#0A1D3F] tracking-tight mt-2">
                Send us a Message
              </h3>

              <div className="flex items-center justify-center gap-2 mt-1">
                <div className="h-[1px] bg-gray-200 w-8"></div>
                <p className="text-xs sm:text-sm font-semibold text-gray-500">
                  We'll get back to you as soon as possible
                </p>
                <div className="h-[1px] bg-gray-200 w-8"></div>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Full Name */}
              <div>
                <label htmlFor="name" className="block text-xs font-black text-[#0A1D3F] mb-1.5 flex items-center gap-1.5">
                  <FiUser className="text-[#FF3D00]" size={15} />
                  <span>Full Name</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 bg-[#FAFAFA] focus:bg-white focus:border-[#FF3D00] focus:ring-2 focus:ring-orange-100 outline-none transition"
                  placeholder="Enter your full name"
                />
              </div>

              {/* Email Address */}
              <div>
                <label htmlFor="email" className="block text-xs font-black text-[#0A1D3F] mb-1.5 flex items-center gap-1.5">
                  <FiMail className="text-[#FF3D00]" size={15} />
                  <span>Email Address</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 bg-[#FAFAFA] focus:bg-white focus:border-[#FF3D00] focus:ring-2 focus:ring-orange-100 outline-none transition"
                  placeholder="Enter your email address"
                />
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-xs font-black text-[#0A1D3F] mb-1.5 flex items-center gap-1.5">
                  <FiMessageSquare className="text-[#FF3D00]" size={15} />
                  <span>Message</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="4"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 bg-[#FAFAFA] focus:bg-white focus:border-[#FF3D00] focus:ring-2 focus:ring-orange-100 outline-none transition resize-none"
                  placeholder="How can we help you?"
                ></textarea>
              </div>

              {/* Submit Orange Button */}
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-[#FF3D00] to-[#FF5A00] hover:from-[#E03600] hover:to-[#E65000] text-white font-extrabold text-sm py-3.5 rounded-xl shadow-md hover:shadow-lg flex items-center justify-center gap-2 transition duration-200 cursor-pointer mt-1"
              >
                <span>Send Message</span>
                <FiArrowRight size={17} />
              </button>

              {/* OR Divider */}
              <div className="relative flex py-2 items-center">
                <div className="flex-grow border-t border-gray-200"></div>
                <span className="flex-shrink mx-3 text-[11px] font-black text-gray-400 uppercase tracking-widest bg-gray-50 px-2.5 py-0.5 rounded-md">
                  OR
                </span>
                <div className="flex-grow border-t border-gray-200"></div>
              </div>

              {/* WhatsApp Green Outline Button */}
              <button
                type="button"
                onClick={contactViaWhatsApp}
                className="w-full border-2 border-[#118C4F] text-[#118C4F] hover:bg-[#118C4F] hover:text-white font-extrabold text-sm py-3.5 rounded-xl flex items-center justify-center gap-2 transition duration-200 cursor-pointer group shadow-xs"
              >
                <FaWhatsapp size={20} className="text-[#118C4F] group-hover:text-white transition-colors" />
                <span>Contact on WhatsApp</span>
              </button>

            </form>
          </div>

          {/* Bottom Security Note */}
          <div className="bg-[#F8FAFC] border border-gray-100 text-gray-500 rounded-xl py-2.5 px-4 text-xs font-bold flex items-center justify-center gap-2 mt-6">
            <FiShield className="text-gray-400" size={15} />
            <span>Your information is safe and will never be shared.</span>
          </div>

        </div>

      </div>
    </div>
  );
}