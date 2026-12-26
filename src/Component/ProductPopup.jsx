import React, { useEffect, useState } from "react";
import { FiX, FiPhone } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import OptimizedImage from "./OptimizedImage";
import OptimizedVideo from "./OptimizedVideo";

const ProductPopup = ({ product, isOpen, onClose }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [product?.id, isOpen]);

  // Check if the popup should be open and if product data is available.
  // If not, the component will not render.
  if (!isOpen || !product) {
    return null;
  }

  // Define contact details. The WhatsApp number should not have a "+".
  const contactNumber = "+919770319418";
  const whatsappNumber = "919770319418"; 

  // Safely get the product name, using a generic phrase as a fallback.
  // This prevents the "undefined" error.
  const productName = product.name || "इस उत्पाद";
  
  // Construct the message using the safely retrieved product name.
  const message = `नमस्ते, मुझे आपके नंबर आपकी वेबसाइट से मिले हैं। मुझे इस ${productName} में रुचि है।`;

  const handleWhatsAppClick = () => {
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleCallClick = () => {
    window.location.href = `tel:${contactNumber}`;
  };

  // Build product gallery list with fallback
  const galleryImages =
    product.imageUrls && product.imageUrls.length > 0
      ? product.imageUrls
      : [product.imageUrl || product.image || "/images/optimized/bestseller_bjp_flag.webp"];
  const activeImageUrl = galleryImages[activeIndex] || galleryImages[0];

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-sm sm:max-w-md max-h-[90vh] overflow-y-auto shadow-2xl">
        {/* Header with close button */}
        <div className="relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 bg-white/90 hover:bg-white rounded-full p-2 shadow-lg transition-all duration-300"
          >
            <FiX size={20} className="text-gray-700" />
          </button>
          
          {/* Product Detail Image (1000-1200px responsive delivery) */}
          <div className="relative">
            <OptimizedImage
              src={activeImageUrl}
              variant="detail"
              width={1100}
              height={512}
              fallbackSrc="/images/optimized/bestseller_bjp_flag.webp"
              alt={`${productName} - चुनाव प्रचार सामग्री उत्पाद चित्र`}
              style={{ imageRendering: "-webkit-optimize-contrast" }}
              className="w-full h-64 object-cover rounded-t-2xl contrast-[1.12] brightness-[1.08] saturate-[1.25]"
            />
            
            {/* Badges */}
            <div className="absolute top-4 left-4 flex flex-col gap-2">
              {product.isBestSeller && (
                <span className="bg-gradient-to-r from-amber-500 to-orange-600 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                  बेस्टसेलर
                </span>
              )}
              {product.isNewArrival && (
                <span className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                  नया
                </span>
              )}
            </div>
          </div>

          {/* Product Gallery Thumbnails (150-250px delivery) */}
          {galleryImages.length > 1 && (
            <div className="flex gap-2 px-4 pt-3 overflow-x-auto">
              {galleryImages.map((thumbUrl, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`w-14 h-14 rounded-lg overflow-hidden border-2 shrink-0 transition ${
                    activeIndex === idx ? "border-[#FF5A00]" : "border-gray-200 opacity-80 hover:opacity-100"
                  }`}
                >
                  <OptimizedImage
                    src={thumbUrl}
                    variant="thumbnail"
                    width={160}
                    height={160}
                    alt={`${productName} थंबनेल ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6">
          <h3 className="font-bold text-lg sm:text-xl text-gray-900 mb-2">
            {product.name || "उत्पाद"}
          </h3>
          
          {product.description && (
            <p className="text-gray-600 text-sm mb-6 leading-relaxed">
              {product.description}
            </p>
          )}

          {product.videoUrl && (
            <div className="mb-5">
              <OptimizedVideo
                src={product.videoUrl}
                poster={product.videoPosterUrl}
                title={`${productName} वीडियो`}
                className="w-full rounded-xl aspect-video bg-black"
              />
            </div>
          )}

          {/* Contact Options */}
          <div className="space-y-3">
            <h4 className="font-semibold text-gray-800 mb-3">संपर्क करें:</h4>
            
            {/* Phone Call Button */}
            <button
              onClick={handleCallClick}
              className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white px-4 py-3 rounded-xl transition-all duration-300 font-medium shadow-lg hover:shadow-xl"
            >
              <FiPhone size={20} />
              <span>{contactNumber}</span>
            </button>

            {/* WhatsApp Button */}
            <button
              onClick={handleWhatsAppClick}
              className="w-full flex items-center justify-center gap-3 bg-green-500 hover:bg-green-600 text-white px-4 py-3 rounded-xl transition-all duration-300 font-medium shadow-lg hover:shadow-xl"
            >
              <FaWhatsapp size={20} />
              <span>WhatsApp पर संदेश भेजें</span>
            </button>
          </div>

          {/* Additional Info */}
          <div className="mt-6 p-4 bg-orange-50 rounded-xl border border-orange-200">
            <p className="text-sm text-orange-800 text-center">
              <strong>तुरंत जवाब के लिए WhatsApp करें!</strong>
            </p>
            <p className="text-xs text-orange-600 text-center mt-1">
              हम 24/7 उपलब्ध हैं आपकी सेवा के लिए
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPopup;