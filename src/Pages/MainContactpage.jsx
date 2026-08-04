import React, { useState } from "react";
import { FaWhatsapp, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaClock, FaPaperPlane } from "react-icons/fa";
import SEO from "../Component/SEO";

const MainContact = () => {
  const phoneNumber = "+919770319418";
  const whatsappNumber = "+919770319418";
  const emailAddress = "bulk@chunavpracharsamagri.com";
  const address = "संबंधित फर्म: ऋषभ सप्लायर (झाबुआ), आदिनाथ सप्लायर (मंदसौर), आदिनाथ फ्लैग मैन्युफैक्चरर & सप्लायर्स (जावरा)";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const whatsappMessage = `नमस्ते! मैं अपनी चुनाव प्रचार सामग्री के संबंध में संपर्क करना चाहता हूँ।\n\n📌 *संपर्क विवरण:*\n• नाम: ${formData.name}\n• ईमेल: ${formData.email || "नहीं दिया"}\n• संदेश: ${formData.message}`;
    const whatsappUrl = `https://wa.me/919770319418?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(whatsappUrl, '_blank');
    setFormData({ name: "", email: "", message: "" });
  };

  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "name": "संपर्क करें | चुनाव प्रचार सामग्री सप्लायर",
    "url": "https://www.chunavpracharsamagri.com/contact",
    "description": "हमसे संपर्क करें अपने चुनाव प्रचार के सामान की ज़रूरत के लिए। पूरे भारत में सप्लाई और कस्टम ऑर्डर उपलब्ध।",
    "mainEntity": {
      "@type": "Organization",
      "name": "Chunav Prachar Samagri",
      "telephone": phoneNumber,
      "email": emailAddress,
      "address": address
    }
  };

  return (
    <>
      <SEO
        title="संपर्क करें | चुनाव प्रचार सामग्री सप्लायर & कस्टम प्रिंटिंग"
        description="अपने चुनाव प्रचार के सामान और बल्क ऑर्डर के लिए हमसे संपर्क करें। 24/7 कस्टमर सपोर्ट, व्हाटएसएप चैट और एक्सप्रेस ऑल-इंडिया डिलीवरी उपलब्ध।"
        keywords="संपर्क चुनाव प्रचार, चुनाव सामग्री सप्लायर, कस्टम बैनर, फ्लेक्स प्रिंटिंग, चुनाव झंडे संपर्क नंबर"
        canonicalUrl="https://www.chunavpracharsamagri.com/contact"
        ogImage="https://www.chunavpracharsamagri.com/images/hero_artwork.jpg"
        schemaData={contactSchema}
      />

      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-orange-50 to-amber-100 flex items-center justify-center py-12 px-4">
        <div className="max-w-6xl w-full bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">

          {/* Header Section */}
          <div className="bg-gradient-to-r from-orange-500 to-red-600 text-white py-12 px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Get in Touch</h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              हमारे समर्पित टीम से जुड़ें। आप हमसे सीधे संपर्क कर सकते हैं या नीचे दिए गए फ़ॉर्म को भर सकते हैं।
            </p>
          </div>

          <div className="p-8 md:p-12">
            {/* Contact Information Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {/* WhatsApp */}
              <a
                href={`https://wa.me/${whatsappNumber.replace("+", "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center text-center p-6 bg-green-50 text-green-800 rounded-2xl border-2 border-green-200 shadow-sm hover:bg-green-100 hover:border-green-300 transform hover:scale-105 transition-all duration-300 group"
              >
                <div className="bg-green-100 p-4 rounded-full mb-4 group-hover:bg-green-200 transition-colors">
                  <FaWhatsapp size={28} className="text-green-600" />
                </div>
                <h3 className="font-bold text-lg mb-2">WhatsApp</h3>
                <p className="text-sm text-green-700 mb-2">तुरंत चैट करें</p>
                <p className="text-green-600 font-semibold text-sm">{whatsappNumber}</p>
              </a>

              {/* Call */}
              <a
                href={`tel:${phoneNumber}`}
                className="flex flex-col items-center text-center p-6 bg-orange-50 text-orange-800 rounded-2xl border-2 border-orange-200 shadow-sm hover:bg-orange-100 hover:border-orange-300 transform hover:scale-105 transition-all duration-300 group"
              >
                <div className="bg-orange-100 p-4 rounded-full mb-4 group-hover:bg-orange-200 transition-colors">
                  <FaPhoneAlt size={28} className="text-orange-600" />
                </div>
                <h3 className="font-bold text-lg mb-2">Call Us</h3>
                <p className="text-sm text-orange-700 mb-2">हमें कॉल करें</p>
                <p className="text-orange-600 font-semibold text-sm">{phoneNumber}</p>
              </a>

              {/* Email */}
              <a
                href={`mailto:${emailAddress}`}
                className="flex flex-col items-center text-center p-6 bg-blue-50 text-blue-800 rounded-2xl border-2 border-blue-200 shadow-sm hover:bg-blue-100 hover:border-blue-300 transform hover:scale-105 transition-all duration-300 group"
              >
                <div className="bg-blue-100 p-4 rounded-full mb-4 group-hover:bg-blue-200 transition-colors">
                  <FaEnvelope size={28} className="text-blue-600" />
                </div>
                <h3 className="font-bold text-lg mb-2">Email</h3>
                <p className="text-sm text-blue-700 mb-2">हमें ईमेल भेजें</p>
                <p className="text-blue-600 font-semibold text-sm break-all">{emailAddress}</p>
              </a>

              {/* Address */}
              <div className="flex flex-col items-center text-center p-6 bg-purple-50 text-purple-800 rounded-2xl border-2 border-purple-200 shadow-sm">
                <div className="bg-purple-100 p-4 rounded-full mb-4">
                  <FaMapMarkerAlt size={28} className="text-purple-600" />
                </div>
                <h3 className="font-bold text-lg mb-2">Address</h3>
                <p className="text-sm text-purple-700 mb-2">हमारा पता</p>
                <p className="text-purple-600 font-semibold text-sm">{address}</p>
              </div>
            </div>

            {/* Two Column Layout - Form and Additional Info */}
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Form Section */}
              <div className="bg-gradient-to-br from-gray-50 to-amber-50 rounded-2xl p-8 border border-gray-200 shadow-inner">
                <h3 className="text-2xl font-bold text-gray-900 mb-2 flex items-center">
                  <FaPaperPlane className="text-orange-500 mr-3" />
                  Send Us a Message
                </h3>
                <p className="text-gray-600 mb-6">We'll get back to you within 24 hours</p>

                <form className="space-y-6" onSubmit={handleSubmit}>
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 shadow-sm focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all"
                      placeholder="Your Full Name"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 shadow-sm focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all"
                      placeholder="your-email@example.com"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Your Message</label>
                    <textarea
                      id="message"
                      name="message"
                      rows="4"
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 shadow-sm focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all"
                      placeholder="How can we help you?"
                      required
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white py-3 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 font-semibold text-lg flex items-center justify-center"
                  >
                    Send Message
                    <FaPaperPlane className="ml-2" size={16} />
                  </button>
                </form>
              </div>

              {/* Additional Information */}
              <div>
                <div className="bg-gray-50 rounded-2xl p-8 border border-gray-200 mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                    <FaClock className="text-orange-500 mr-3" />
                    Business Hours
                  </h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center py-3 border-b border-gray-200">
                      <span className="text-gray-700 font-medium">Monday - Friday</span>
                      <span className="text-gray-900 font-semibold">9:00 AM - 6:00 PM</span>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-3 border-b border-gray-200 gap-1 sm:gap-0">
                      <span className="text-gray-700 font-medium">Saturday</span>
                      <span className="text-gray-900 font-semibold">10:00 AM - 4:00 PM</span>
                    </div>

                    <div className="flex justify-between items-center py-3">
                      <span className="text-gray-700 font-medium">Sunday</span>
                      <span className="text-gray-900 font-semibold">Emergency Only</span>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-2xl p-8 border border-orange-200">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Why Choose Us?</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <span className="bg-orange-500 text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 flex-shrink-0 text-sm">✓</span>
                      <span className="text-gray-700">24/7 Customer Support</span>
                    </li>
                    <li className="flex items-start">
                      <span className="bg-orange-500 text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 flex-shrink-0 text-sm">✓</span>
                      <span className="text-gray-700">Quick Response Time</span>
                    </li>
                    <li className="flex items-start">
                      <span className="bg-orange-500 text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 flex-shrink-0 text-sm">✓</span>
                      <span className="text-gray-700">Expert Consultation</span>
                    </li>
                    <li className="flex items-start">
                      <span className="bg-orange-500 text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 flex-shrink-0 text-sm">✓</span>
                      <span className="text-gray-700">Custom Solutions</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Footer Note */}
            <div className="text-center mt-12 pt-8 border-t border-gray-200">
              <p className="text-lg text-gray-600">
                हम आपकी सहायता के लिए <span className="font-semibold text-orange-600">24/7</span> उपलब्ध हैं।
              </p>
              <p className="text-sm text-gray-500 mt-2">
                Typically respond within 2 hours during business days
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default MainContact;