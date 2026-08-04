import React from "react";
import { FaFlag, FaUsers, FaTruck, FaHandshake, FaAward, FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock, FaRibbon } from "react-icons/fa";
import SEO from "../Component/SEO";

const AboutUs = () => {
  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "हमारे बारे में | चुनाव प्रचार सामग्री",
    "url": "https://www.chunavpracharsamagri.com/about",
    "description": "आदिनाथ फ्लैग मैन्युफैक्चर & सप्लायर्स - भारत के प्रमुख चुनाव प्रचार सामग्री एवं सोशल इवेंट सप्लायर। 15 वर्षों के अनुभव के साथ।",
    "mainEntity": {
      "@type": "Organization",
      "name": "आदिनाथ फ्लैग मैन्युफैक्चर & सप्लायर्स",
      "url": "https://www.chunavpracharsamagri.com/",
      "logo": "https://www.chunavpracharsamagri.com/images/logo.jpg",
      "telephone": "+91-9770319418",
      "address": [
        {
          "@type": "PostalAddress",
          "streetAddress": "गौशाला रोड",
          "addressLocality": "जावरा",
          "addressRegion": "मध्य प्रदेश",
          "addressCountry": "India"
        },
        {
          "@type": "PostalAddress",
          "streetAddress": "M.I.T. रोड",
          "addressLocality": "मंदसौर",
          "addressRegion": "मध्य प्रदेश",
          "addressCountry": "India"
        },
        {
          "@type": "PostalAddress",
          "streetAddress": "राजवाड़ा चौक",
          "addressLocality": "झाबुआ",
          "addressRegion": "मध्य प्रदेश",
          "addressCountry": "India"
        }
      ]
    }
  };

  return (
    <>
      <SEO
        title="हमारे बारे में | चुनाव प्रचार सामग्री कंपनी - आदिनाथ फ्लैग मैन्युफैक्चर"
        description="हम 15 वर्षों के अनुभव के साथ भारत की अग्रणी चुनाव प्रचार सामग्री कंपनी हैं। चुनावों के लिए उच्च गुणवत्ता वाले बैनर, झंडे, पोस्टर और प्रचार किट निर्मित करते हैं।"
        keywords="चुनाव प्रचार सामग्री कंपनी, आदिनाथ फ्लैग, चुनावी समान निर्माता, झंडे बैनर पोस्टर, राजस्थान मध्यप्रदेश चुनाव प्रचार"
        canonicalUrl="https://www.chunavpracharsamagri.com/about"
        ogImage="https://www.chunavpracharsamagri.com/images/hero_artwork.jpg"
        schemaData={aboutSchema}
      />
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 py-8 px-4 sm:py-12 sm:px-6 lg:py-16 lg:px-8">
        <div className="max-w-6xl mx-auto bg-white rounded-xl sm:rounded-2xl shadow-md sm:shadow-xl overflow-hidden">
          {/* Hero Section */}
          <div className="bg-gradient-to-r from-orange-500 to-red-600 text-white py-8 px-6 sm:py-10 sm:px-8 md:py-12 text-center">
            <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold mb-3 sm:mb-4">
              आदिनाथ फ्लैग मैन्युफैक्चर & सप्लायर्स
            </h1>

            <p className="text-base sm:text-lg md:text-xl opacity-90">भारत के प्रमुख चुनाव प्रचार सामग्री एवं सोशल इवेंट सप्लायर</p>
          </div>

          <div className="p-6 sm:p-8 md:p-10">
            {/* Intro */}
            <div className="mb-8 sm:mb-10 md:mb-12 text-center">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 sm:mb-6">
                हमारे बारे में
              </h2>
              <p className="text-base sm:text-lg text-gray-700 leading-relaxed max-w-4xl mx-auto">
                <span className="font-bold text-orange-600">
                  आदिनाथ फ्लैग मैन्युफैक्चर & सप्लायर्स
                </span>{" "}
                भारत के प्रमुख <span className="font-semibold">चुनाव प्रचार सामग्री</span>
                एवं <span className="font-semibold">सोशल इवेंट सप्लायर</span> हैं। 15 वर्षों के अनुभव के साथ,
                हमने हजारों चुनाव प्रचार अभियानों और सामाजिक कार्यक्रमों को सफल बनाया है।
                हमारी सेवाएं पूरे भारत में उपलब्ध हैं और हमारा उद्देश्य है ग्राहकों को
                उच्च गुणवत्ता की सामग्री और समय पर डिलीवरी प्रदान करना।
              </p>
            </div>

            {/* Stats Section */}
            <div className="grid grid-cols-2 gap-4 sm:gap-5 md:gap-6 mb-8 sm:mb-10 md:mb-12">
              <div className="bg-orange-50 p-4 sm:p-5 md:p-6 rounded-lg sm:rounded-xl text-center shadow-sm sm:shadow-md">
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-orange-600 mb-1 sm:mb-2">15</div>
                <div className="text-sm sm:text-base text-gray-700 font-medium">वर्षों का अनुभव</div>
              </div>
              <div className="bg-orange-50 p-4 sm:p-5 md:p-6 rounded-lg sm:rounded-xl text-center shadow-sm sm:shadow-md">
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-orange-600 mb-1 sm:mb-2">5000+</div>
                <div className="text-sm sm:text-base text-gray-700 font-medium">संतुष्ट ग्राहक</div>
              </div>
              <div className="bg-orange-50 p-4 sm:p-5 md:p-6 rounded-lg sm:rounded-xl text-center shadow-sm sm:shadow-md">
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-orange-600 mb-1 sm:mb-2">500+</div>
                <div className="text-sm sm:text-base text-gray-700 font-medium">शहरों में सेवा</div>
              </div>
              <div className="bg-orange-50 p-4 sm:p-5 md:p-6 rounded-lg sm:rounded-xl text-center shadow-sm sm:shadow-md">
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-orange-600 mb-1 sm:mb-2">24/7</div>
                <div className="text-sm sm:text-base text-gray-700 font-medium">ग्राहक सहायता</div>
              </div>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6 mb-8 sm:mb-10 md:mb-12">
              <div className="flex flex-col items-center bg-orange-100 p-4 sm:p-5 md:p-6 rounded-lg sm:rounded-xl shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-1">
                <FaFlag className="text-orange-600 text-2xl sm:text-3xl md:text-4xl mb-2 sm:mb-3" />
                <h3 className="font-bold text-base sm:text-lg mb-1 sm:mb-2">चुनाव सामग्री</h3>
                <p className="text-xs sm:text-sm text-gray-600 text-center">
                  झंडे, दुपट्टा, गमछा, टोपी, टी-शर्ट, बिल्ला, स्टिकर, पोस्टर, बैनर और बहुत कुछ।
                </p>
              </div>
              <div className="flex flex-col items-center bg-orange-100 p-4 sm:p-5 md:p-6 rounded-lg sm:rounded-xl shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-1">
                <FaUsers className="text-orange-600 text-2xl sm:text-3xl md:text-4xl mb-2 sm:mb-3" />
                <h3 className="font-bold text-base sm:text-lg mb-1 sm:mb-2">सभी पार्टियों हेतु</h3>
                <p className="text-xs sm:text-sm text-gray-600 text-center">
                  सभी राजनीतिक पार्टियों और निर्दलीय प्रत्याशियों के लिए गुणवत्तापूर्ण सामग्री।
                </p>
              </div>
              <div className="flex flex-col items-center bg-orange-100 p-4 sm:p-5 md:p-6 rounded-lg sm:rounded-xl shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-1">
                <FaTruck className="text-orange-600 text-2xl sm:text-3xl md:text-4xl mb-2 sm:mb-3" />
                <h3 className="font-bold text-base sm:text-lg mb-1 sm:mb-2">ऑल इंडिया सप्लाई</h3>
                <p className="text-xs sm:text-sm text-gray-600 text-center">
                  पूरे भारत में भरोसेमंद और समय पर डिलीवरी की सुविधा।
                </p>
              </div>
              <div className="flex flex-col items-center bg-orange-100 p-4 sm:p-5 md:p-6 rounded-lg sm:rounded-xl shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-1">
                <FaHandshake className="text-orange-600 text-2xl sm:text-3xl md:text-4xl mb-2 sm:mb-3" />
                <h3 className="font-bold text-base sm:text-lg mb-1 sm:mb-2">भरोसेमंद सेवा</h3>
                <p className="text-xs sm:text-sm text-gray-600 text-center">
                  गुणवत्ता और विश्वास के लिए हम हमेशा समर्पित हैं।
                </p>
              </div>
            </div>

            {/* Products Section */}
            <div className="mb-8 sm:mb-10 md:mb-12">
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6 text-center">हमारे उत्पाद और सेवाएं</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 md:gap-6">
                <div className="bg-amber-50 p-4 sm:p-5 md:p-6 rounded-lg sm:rounded-xl">
                  <h4 className="font-bold text-base sm:text-lg text-orange-700 mb-2 sm:mb-3">चुनावी सामग्री</h4>
                  <ul className="list-disc list-inside text-gray-700 space-y-1 sm:space-y-2 text-sm sm:text-base">
                    <li>राजनीतिक झंडे (सभी प्रकार और साइज)</li>
                    <li>दुपट्टा, गमछा और स्कार्फ</li>
                    <li>टोपी और टी-शर्ट (कस्टम प्रिंटिंग)</li>
                    <li>बिल्ला, स्टिकर और पोस्टर</li>
                    <li>बैनर और होर्डिंग</li>
                    <li>इलेक्शन कैंप किट</li>
                  </ul>
                </div>
                <div className="bg-amber-50 p-4 sm:p-5 md:p-6 rounded-lg sm:rounded-xl">
                  <h4 className="font-bold text-base sm:text-lg text-orange-700 mb-2 sm:mb-3">सोशल इवेंट सामग्री</h4>
                  <ul className="list-disc list-inside text-gray-700 space-y-1 sm:space-y-2 text-sm sm:text-base">
                    <li>शादी और समारोह झंडे</li>
                    <li>धार्मिक कार्यक्रम सामग्री</li>
                    <li>सांस्कृतिक कार्यक्रम सजावट</li>
                    <li>कॉर्पोरेट इवेंट सामग्री</li>
                    <li>कस्टम प्रिंटिंग सेवाएं</li>
                    <li>बल्क ऑर्डर के लिए विशेष छूट</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Why Choose Us */}
            <div className="mb-8 sm:mb-10 md:mb-12">
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6 text-center">हमें क्यों चुनें?</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
                <div className="flex items-start">
                  <FaAward className="text-orange-500 text-xl sm:text-2xl mt-1 mr-3 sm:mr-4 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-base sm:text-lg mb-1 sm:mb-2">गुणवत्ता आश्वासन</h4>
                    <p className="text-sm sm:text-base text-gray-700">
                      हम केवल उच्च गुणवत्ता वाली सामग्री और स्याही का उपयोग करते हैं जो लंबे समय तक चलती है और रंग नहीं उतरते।
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <FaClock className="text-orange-500 text-xl sm:text-2xl mt-1 mr-3 sm:mr-4 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-base sm:text-lg mb-1 sm:mb-2">समय पर डिलीवरी</h4>
                    <p className="text-sm sm:text-base text-gray-700">चुनाव के समय की महत्वपूर्ण आवश्यकताओं को समझते हुए, हम समय पर डिलीवरी का पूरा ध्यान रखते हैं।</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <FaRibbon className="text-orange-500 text-xl sm:text-2xl mt-1 mr-3 sm:mr-4 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-base sm:text-lg mb-1 sm:mb-2">कस्टम डिजाइन</h4>
                    <p className="text-sm sm:text-base text-gray-700">हम आपकी विशेष आवश्यकताओं के अनुसार कस्टम डिजाइन और निर्माण की सुविधा प्रदान करते हैं।</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <FaHandshake className="text-orange-500 text-xl sm:text-2xl mt-1 mr-3 sm:mr-4 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-base sm:text-lg mb-1 sm:mb-2">विश्वसनीयता</h4>
                    <p className="text-sm sm:text-base text-gray-700">15 वर्षों से हमारे ग्राहकों का विश्वास हमारी सबसे बड़ी पूंजी है और हम इसे बनाए रखने के लिए प्रतिबद्ध हैं।</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Two Column Layout for Locations and Firms */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-10 mb-8 sm:mb-10 md:mb-12">
              {/* Locations */}
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4 flex items-center">
                  <FaMapMarkerAlt className="text-orange-600 mr-2 text-lg sm:text-xl" />
                  हमारे मुख्य कार्यक्षेत्र
                </h3>
                <div className="bg-gray-50 p-4 sm:p-5 md:p-6 rounded-lg sm:rounded-xl">
                  <ul className="space-y-2 sm:space-y-3">
                    <li className="flex items-start">
                      <span className="bg-orange-500 text-white rounded-full w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center mr-2 sm:mr-3 flex-shrink-0 text-xs sm:text-sm">1</span>
                      <span className="text-sm sm:text-base">जावरा, मंदसौर (मध्यप्रदेश) - मुख्य कार्यालय</span>
                    </li>
                    <li className="flex items-start">
                      <span className="bg-orange-500 text-white rounded-full w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center mr-2 sm:mr-3 flex-shrink-0 text-xs sm:text-sm">2</span>
                      <span className="text-sm sm:text-base">दाहोद (गुजरात) - क्षेत्रीय कार्यालय</span>
                    </li>
                    <li className="flex items-start">
                      <span className="bg-orange-500 text-white rounded-full w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center mr-2 sm:mr-3 flex-shrink-0 text-xs sm:text-sm">3</span>
                      <span className="text-sm sm:text-base">पटना (बिहार) - क्षेत्रीय कार्यालय</span>
                    </li>
                    <li className="flex items-start">
                      <span className="bg-orange-500 text-white rounded-full w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center mr-2 sm:mr-3 flex-shrink-0 text-xs sm:text-sm">4</span>
                      <span className="text-sm sm:text-base">झाबुआ (मध्यप्रदेश) - क्षेत्रीय कार्यालय</span>
                    </li>
                    <li className="flex items-start">
                      <span className="bg-orange-500 text-white rounded-full w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center mr-2 sm:mr-3 flex-shrink-0 text-xs sm:text-sm">5</span>
                      <span className="text-sm sm:text-base">पूरे भारत में डिलीवरी सेवा</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Firms */}
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4 flex items-center">
                  <FaRibbon className="text-orange-600 mr-2 text-lg sm:text-xl" />
                  सम्बंधित फर्में
                </h3>
                <div className="bg-gray-50 p-4 sm:p-5 md:p-6 rounded-lg sm:rounded-xl">
                  <ul className="space-y-2 sm:space-y-3">
                    <li className="flex items-start">
                      <span className="bg-orange-500 text-white rounded-full w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center mr-2 sm:mr-3 flex-shrink-0 text-xs sm:text-sm">1</span>
                      <span className="text-sm sm:text-base">ऋषभ सप्लायर, राजवाड़ा चौक, झाबुआ</span>
                    </li>
                    <li className="flex items-start">
                      <span className="bg-orange-500 text-white rounded-full w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center mr-2 sm:mr-3 flex-shrink-0 text-xs sm:text-sm">2</span>
                      <span className="text-sm sm:text-base">आदिनाथ सप्लायर, M.I.T. रोड, मंदसौर</span>
                    </li>
                    <li className="flex items-start">
                      <span className="bg-orange-500 text-white rounded-full w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center mr-2 sm:mr-3 flex-shrink-0 text-xs sm:text-sm">3</span>
                      <span className="text-sm sm:text-base">आदिनाथ फ्लैग मैन्युफैक्चर & सप्लायर्स, गौशाला रोड, जावरा</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Contact Info */}
            <div className="bg-gradient-to-r from-orange-100 to-amber-100 p-6 sm:p-7 md:p-8 rounded-lg sm:rounded-xl mb-8 sm:mb-10 md:mb-12">
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6 text-center">संपर्क सूचना</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
                <div className="flex flex-col items-center text-center">
                  <FaPhone className="text-orange-600 text-xl sm:text-2xl mb-2 sm:mb-3" />
                  <h4 className="font-bold mb-1 sm:mb-2 text-sm sm:text-base">फोन नंबर</h4>
                  <p className="text-sm text-gray-700">9770319418</p>
                  <p className="text-sm text-gray-700">9770319418</p>
                </div>
                <div className="flex flex-col items-center text-center">
                  <FaEnvelope className="text-orange-600 text-xl sm:text-2xl mb-2 sm:mb-3" />
                  <h4 className="font-bold mb-1 sm:mb-2 text-sm sm:text-base">ईमेल</h4>
                  <p className="text-sm text-gray-700">info@adinathflags.com</p>
                  <p className="text-sm text-gray-700">sales@adinathflags.com</p>
                </div>
                <div className="flex flex-col items-center text-center">
                  <FaClock className="text-orange-600 text-xl sm:text-2xl mb-2 sm:mb-3" />
                  <h4 className="font-bold mb-1 sm:mb-2 text-sm sm:text-base">कार्यसमय</h4>
                  <p className="text-sm text-gray-700">सोमवार-शनिवार: 9AM - 8PM</p>
                  <p className="text-sm text-gray-700">रविवार: आपातकालीन ऑर्डर</p>
                </div>
              </div>
            </div>

            {/* Vision */}
            <div className="text-center">
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">हमारा विजन</h3>
              <p className="text-base sm:text-lg text-gray-700 leading-relaxed max-w-4xl mx-auto">
                हमारा उद्देश्य है कि हर ग्राहक को एक ही स्थान पर पूरी चुनाव प्रचार सामग्री और
                सामाजिक कार्यक्रमों की आवश्यक वस्तुएं उपलब्ध कराई जाएं। हमारी टीम{" "}
                <span className="font-semibold text-orange-600">विश्वास, गुणवत्ता और समय पर डिलीवरी</span>
                के लिए समर्पित है। हम नवीनतम तकनीक और परंपरागत कौशल के संगम से ऐसी उत्पाद
                और सेवाएं प्रदान करना चाहते हैं जो हमारे ग्राहकों की अपेक्षाओं से भी अधिक हों।
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AboutUs;