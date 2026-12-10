import React from "react";
import { Link } from "react-router-dom";
import { FaWhatsapp, FaFacebook, FaTwitter, FaInstagram, FaPhone } from "react-icons/fa";
import { FiMail, FiMapPin, FiCheckCircle } from "react-icons/fi";

const Footer = () => {
  const serviceAreas = [
    { name: "उत्तर एवं मध्य भारत", address: "सुपरफास्ट एक्सप्रेस ट्रांसपोर्ट एवं कूरियर सुविधा" },
    { name: "पश्चिम एवं दक्षिण भारत", address: "सभी राज्यों में थोक व कस्टम ऑर्डर सप्लाई" },
    { name: "पूर्व एवं पूर्वोत्तर भारत", address: "समय पर सुरक्षित एवं भरोसेमंद डिलीवरी" },
    { name: "सीधे फैक्ट्री से सप्लाई", address: "आदिनाथ फ्लैग मैन्युफैक्चरर & सप्लायर्स (Pan India)" }
  ];

  return (
    <footer className="bg-[#0A2D62] text-white pt-16 pb-8 border-t-4 border-[#FF5A00]">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        
        {/* About Brand */}
        <div>
          <h3 className="text-xl font-black mb-6 tracking-tight flex items-center gap-2">
            <span className="text-[#FF5A00]">■</span> चुनाव प्रचार सामग्री
          </h3>
          <p className="text-sm text-gray-300 font-medium leading-relaxed mb-6">
            15 वर्षों से भरोसेमंद चुनावी सामग्री निर्माता। हम सर्वोत्तम गुणवत्ता, सीधे फैक्ट्री मूल्य, और समय पर सुपरफास्ट एक्सप्रेस डिलीवरी प्रदान करते हैं।
          </p>
          <div className="flex gap-4">
            <a href="#" className="p-2.5 bg-white/10 rounded-full hover:bg-[#FF5A00] transition"><FaFacebook size={16} /></a>
            <a href="#" className="p-2.5 bg-white/10 rounded-full hover:bg-[#FF5A00] transition"><FaTwitter size={16} /></a>
            <a href="#" className="p-2.5 bg-white/10 rounded-full hover:bg-[#FF5A00] transition"><FaInstagram size={16} /></a>
          </div>
        </div>

        {/* Categories / Quick Links */}
        <div>
          <h3 className="text-lg font-extrabold mb-6">त्वरित श्रेणियां</h3>
          <ul className="space-y-3.5 text-sm font-medium text-gray-300">
            <li><Link to="/categories/झंडा" className="hover:text-[#FF5A00] transition">चुनावी झंडे (Flags)</Link></li>
            <li><Link to="/categories/बैनर" className="hover:text-[#FF5A00] transition">बैनर और फ्लेक्स</Link></li>
            <li><Link to="/categories/बैनर" className="hover:text-[#FF5A00] transition">चुनावी पोस्टर & होर्डिंग्स</Link></li>
            <li><Link to="/categories/टोपी" className="hover:text-[#FF5A00] transition">चुनावी टोपी & टी-शर्ट</Link></li>
            <li><Link to="/categories/अन्य" className="hover:text-[#FF5A00] transition">कस्टम बैज, दुपट्टे & प्रचार किट</Link></li>
          </ul>
        </div>

        {/* Contact details */}
        <div>
          <h3 className="text-lg font-extrabold mb-6">संपर्क सूत्र</h3>
          <ul className="space-y-4 text-sm font-medium text-gray-300">
            <li className="flex items-center gap-3">
              <span className="text-[#FF5A00]"><FaPhone /></span>
              <span>+91 97703 19418</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="text-[#FF5A00]"><FiMail /></span>
              <span>bulk@chunavpracharsamagri.com</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="text-[#FF5A00]"><FiCheckCircle /></span>
              <span>100% पक्का GST बिलिंग</span>
            </li>
          </ul>
        </div>

        {/* National Service Areas */}
        <div>
          <h3 className="text-lg font-extrabold mb-6">राष्ट्रीय सेवा क्षेत्र (Pan India)</h3>
          <ul className="space-y-4 text-xs font-semibold text-gray-300">
            {serviceAreas.map((b, idx) => (
              <li key={idx} className="flex gap-2">
                <FiMapPin className="text-[#FF5A00] shrink-0 mt-0.5" />
                <div>
                  <span className="font-extrabold block text-white">{b.name}</span>
                  <span className="text-gray-400">{b.address}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>

      </div>

      {/* Bottom Footer Info Bar */}
      <div className="max-w-7xl mx-auto px-4 mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-400 font-medium">
        <p>© चुनाव प्रचार सामग्री. सर्वाधिकार सुरक्षित।</p>
        <p>संपूर्ण भारत में थोक चुनाव प्रचार सामग्री निर्माता एवं सप्लायर</p>
        <div className="flex gap-6">
          <Link to="/about" className="hover:text-white transition">Privacy Policy</Link>
          <Link to="/about" className="hover:text-white transition">Terms & Conditions</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
