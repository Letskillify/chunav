import React, { Suspense, lazy } from "react";
import { useSiteMedia } from "../context/siteMediaStore";
import Banner from "./Banner";
import NewArrivals from "./NewArrivals";
import BestSellers from "./BestSeller";
import CategoriesSection from "./CetegoriesSection";
import SEO from "../Component/SEO";
import OptimizedImage from "../Component/OptimizedImage";
import OptimizedVideo from "../Component/OptimizedVideo";
import { FaWhatsapp, FaPhone } from "react-icons/fa";
import { FiChevronUp } from "react-icons/fi";

const CustomDesignSection = lazy(() => import("./CustomDesignSection"));
const Cte = lazy(() => import("./Cte"));
const BlogsPage = lazy(() => import("./Blog"));
const ContactUs = lazy(() => import("./Contactus"));

const Home = () => {
  const { siteMedia: promoMedia } = useSiteMedia();

  const homeSchema = {
    "@context": "https://schema.org",
    "@type": "Store",
    "name": "Chunav Prachar Samagri",
    "url": "https://www.chunavpracharsamagri.com/",
    "logo": "https://www.chunavpracharsamagri.com/images/logo.jpg",
    "image": "https://www.chunavpracharsamagri.com/images/hero_artwork.jpg",
    "description": "भारत के सभी लोकसभा, विधानसभा, नगर निकाय एवं पंचायती राज चुनावों के लिए प्रीमियम चुनाव प्रचार सामग्री, झंडे, बैनर, कैप, टी-शर्ट और प्रचार किट सीधे फैक्ट्री निर्माताओं से ऑर्डर करें।",
    "telephone": "+91-9770319418",
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "India"
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Election Campaign Products",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Product",
            "name": "सरपंच / वार्ड मेंबर स्टार्टर किट",
            "description": "25 चुनावी झंडे, 2 बैनर, 200 स्टिकर्स, 25 प्रचार कैप्स"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Product",
            "name": "नगर परिषद / पंचायत समिति किट",
            "description": "100 चुनावी झंडे, 5 बैनर, 1000 स्टिकर्स, 100 कैप्स, 10 टी-शर्ट्स"
          }
        }
      ]
    }
  };

  return (
    <>
      <SEO
        title="चुनाव प्रचार सामग्री | संपूर्ण भारत में ऑनलाइन चुनाव प्रचार उत्पाद"
        description="लोकसभा, विधानसभा, नगर निकाय एवं पंचायती राज चुनावों के लिए प्रीमियम चुनाव प्रचार सामग्री, झंडे, बैनर, कैप, टी-शर्ट और प्रचार किट सीधे फैक्ट्री निर्माताओं से पूरे भारत में ऑर्डर करें।"
        keywords="चुनाव प्रचार सामग्री, भारत चुनाव प्रचार, चुनावी झंडे, चुनावी बैनर, पंचायत चुनाव सामग्री, निकाय चुनाव प्रचार, चुनाव टी-शर्ट, चुनाव टोपी"
        canonicalUrl="https://www.chunavpracharsamagri.com/"
        ogImage="https://www.chunavpracharsamagri.com/images/hero_artwork.jpg"
        schemaData={homeSchema}
      />

      {/* Main Banner Hero */}
      <Banner />

      {/* Party wise circular categories */}
      <CategoriesSection />

      {/* Custom Design Request Form Section */}
      <Suspense fallback={<div className="h-96 bg-[#FFFDF9]" />}>
        <CustomDesignSection />
      </Suspense>

      {/* Special National Combo Packs Section */}
      {/* <div className="py-16 bg-[#FDFBF7] border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-xs uppercase tracking-widest text-[#FF5A00] font-black">विशेष चुनाव पैकेज</span>
            <h2 className="text-3xl md:text-5xl font-black text-[#0A2D62] mt-2">
              चुनाव विशेष कॉम्बो पैक
            </h2>
            <p className="text-sm md:text-base text-gray-500 mt-2 max-w-xl mx-auto font-medium">
              झंडे + बैनर + टोपी + स्टिकर एक साथ, सबसे सस्ते और सबसे बेहतर!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {comboPacks.map((pack, idx) => (
              <div 
                key={idx} 
                className={`bg-white rounded-3xl p-8 border relative flex flex-col justify-between transition-all duration-300 shadow-premium hover:shadow-premium-hover ${
                  pack.popular ? "border-[#FF5A00] md:scale-105" : "border-gray-100"
                }`}
              >
                
                <span className="absolute top-4 right-4 bg-[#FF5A00]/10 text-[#FF5A00] text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-wider">
                  {pack.badge}
                </span>

                <div>
                  <h3 className="text-lg font-black text-[#0A2D62] mb-4 pr-16 leading-snug">{pack.name}</h3>
                  <div className="flex items-baseline gap-2 mb-6">
                    <span className="text-3xl font-black text-[#0A2D62]">{pack.price}</span>
                    <span className="text-sm text-gray-400 line-through font-semibold">{pack.originalPrice}</span>
                    <span className="text-xs font-black text-[#118C4F] bg-green-50 px-2 py-0.5 rounded">{pack.discount}</span>
                  </div>

                  <ul className="space-y-3.5 mb-8">
                    {pack.items.map((item, itemIdx) => (
                      <li key={itemIdx} className="flex items-center gap-2.5 text-sm font-semibold text-gray-600">
                        <span className="w-2 h-2 rounded-full bg-[#FF5A00]"></span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button 
                  onClick={() => triggerBulkCombo(pack.name)}
                  className="w-full bg-[#0A2D62] hover:bg-[#FF5A00] text-white py-3.5 rounded-xl font-extrabold text-sm transition-all duration-300 shadow-md hover:shadow-lg"
                >
                  कॉम्बो किट बुक करें
                </button>
              </div>
            ))}
          </div>
        </div>
      </div> */}

      {/* Best Sellers */}
      <BestSellers />

      {/* New Arrivals */}
      <NewArrivals />

      {/* Admin Promotional Media Showcase (rendered only when uploaded in Admin Panel) */}
      {(promoMedia.promotionalImageUrl || promoMedia.promotionalVideoUrl) && (
        <section className="py-12 px-4 bg-[#FFFDF9] border-b border-gray-100">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {promoMedia.promotionalImageUrl && (
              <div className="rounded-3xl overflow-hidden shadow-md border border-gray-100 bg-white">
                <OptimizedImage
                  src={promoMedia.promotionalImageUrl}
                  variant="detail"
                  width={1000}
                  height={620}
                  alt="विशेष चुनाव प्रचार सामग्री"
                  className="w-full h-auto object-cover"
                />
              </div>
            )}
            {promoMedia.promotionalVideoUrl && (
              <div className="rounded-3xl overflow-hidden shadow-md border border-gray-100 bg-black">
                <OptimizedVideo
                  src={promoMedia.promotionalVideoUrl}
                  poster={promoMedia.promotionalVideoPosterUrl}
                  title="चुनाव प्रचार विशेष वीडियो"
                  className="w-full aspect-video object-cover"
                />
              </div>
            )}
          </div>
        </section>
      )}

      {/* Custom design previews & testimonials */}
      <Suspense fallback={<div className="h-64 bg-[#FDFBF7]" />}>
        <Cte />
      </Suspense>

      {/* Latest Campaign Strategies Blogs */}
      <Suspense fallback={<div className="h-80 bg-[#FDFBF7]" />}>
        <BlogsPage embedded={true} />
      </Suspense>

      {/* Easy Contact Forms */}
      <Suspense fallback={<div className="h-96 bg-[#F8FAFC]" />}>
        <ContactUs />
      </Suspense>

      {/* Floating Buttons */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
        <a 
          href="https://wa.me/919770319418" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="w-14 h-14 rounded-full bg-[#118C4F] text-white flex items-center justify-center shadow-2xl hover:scale-105 transition"
        >
          <FaWhatsapp size={26} />
        </a>
        <a 
          href="tel:+919770319418" 
          className="w-14 h-14 rounded-full bg-[#0A2D62] text-white flex items-center justify-center shadow-2xl hover:scale-105 transition"
        >
          <FaPhone size={20} />
        </a>
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="w-14 h-14 rounded-full bg-white border border-gray-100 text-[#0A2D62] flex items-center justify-center shadow-2xl hover:scale-105 transition"
        >
          <FiChevronUp size={24} />
        </button>
      </div>
    </>
  );
};

export default Home;
