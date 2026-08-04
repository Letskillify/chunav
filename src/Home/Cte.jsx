import React, { useState } from "react";

const CTASection = () => {
  const [faqs] = useState([
    {
      q: "राजस्थान नगर निकाय चुनाव के लिए क्या-क्या प्रचार सामग्री उपलब्ध है?",
      a: "हम झंडे, फ्लेक्स बैनर, पोस्टर, स्टीकर, कैप, टी-शर्ट, बिल्ले, दुपट्टे (स्कार्फ), एलईडी बैनर, और निर्दलीय उम्मीदवारों के लिए चुनाव चिह्न वाली प्रचार सामग्री तैयार करते हैं।"
    },
    {
      q: "न्यूनतम ऑर्डर राशि और थोक (Bulk) ऑर्डर की छूट क्या है?",
      a: "हम थोक निर्माता हैं, इसलिए ऑर्डर की मात्रा के आधार पर विशेष दरें लागू होती हैं। आप सीधे कॉल या व्हाट्सएप कर अपने बजट के अनुसार कस्टम उद्धरण पा सकते हैं।"
    },
    {
      q: "क्या डिलीवरी राजस्थान के सभी कस्बों में उपलब्ध है?",
      a: "जी हाँ, राजस्थान के सभी 500 से अधिक शहरों, कस्बों, और ग्रामीण क्षेत्रों में हमारी सुपरफास्ट ट्रांसपोर्ट और कूरियर सेवाएं उपलब्ध हैं।"
    },
    {
      q: "कस्टम डिजाइन प्रिंटिंग के लिए क्या प्रक्रिया है?",
      a: "आप हमारी वेबसाइट पर डिजाइन अपलोड कर सकते हैं या व्हाट्सएप के जरिए अपना फोटो, चुनाव चिह्न, और नाम भेज सकते हैं। हमारी ग्राफिक टीम आपका डिजाइन तैयार कर आपको प्रीव्यू दिखाएगी और मंजूरी के बाद ही प्रिंटिंग होगी।"
    }
  ]);
  const [activeFaq, setActiveFaq] = useState(null);

  const testimonials = [
    {
      name: "राजेंद्र सिंह शेखावत",
      role: "सरपंच प्रत्याशी, सीकर",
      text: "ऋषभ और आदिनाथ सप्लायर्स से मंगवाई गई झंडे और टोपियों की क्वालिटी बेहतरीन थी। हमारी पूरी टीम बहुत खुश थी और डिलीवरी भी समय पर मिली। राजस्थान के चुनाव प्रचार के लिए नंबर 1 सेवा!",
      stars: 5
    },
    {
      name: "सुनीता चौधरी",
      role: "वार्ड सदस्य उम्मीदवार, जयपुर",
      text: "कस्टम प्रिंटिंग का काम बहुत साफ था। मैंने अपनी फोटो और चुनाव चिह्न के साथ 2000 पोस्टर और बैनर ऑर्डर किए थे। उन्होंने पक्के जीएसटी बिल के साथ काम किया।",
      stars: 5
    }
  ];

  return (
    <div className="w-full py-16 bg-[#FDFBF7]">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Testimonials */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <span className="text-xs uppercase tracking-widest text-[#FF5A00] font-black">उम्मीदवारों की जुबानी</span>
            <h2 className="text-3xl md:text-5xl font-black text-[#0A2D62] mt-2">ग्राहकों का अटूट विश्वास</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((t, idx) => (
              <div key={idx} className="bg-white border border-gray-100 p-8 rounded-3xl shadow-premium">
                <div className="flex gap-1 mb-4">
                  {Array(t.stars).fill(0).map((_, i) => (
                    <span key={i} className="text-amber-400">★</span>
                  ))}
                </div>
                <p className="text-gray-600 font-medium text-sm md:text-base leading-relaxed mb-6">"{t.text}"</p>
                <div>
                  <h4 className="font-extrabold text-[#0A2D62]">{t.name}</h4>
                  <p className="text-xs font-bold text-[#FF5A00]">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ Accordion */}
        <div>
          <div className="text-center mb-12">
            <span className="text-xs uppercase tracking-widest text-[#FF5A00] font-black">अक्सर पूछे जाने वाले सवाल</span>
            <h2 className="text-3xl md:text-5xl font-black text-[#0A2D62] mt-2">प्रचार सामग्री FAQ</h2>
          </div>
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-premium">
                <button 
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between p-6 text-left font-extrabold text-sm md:text-base text-[#0A2D62] hover:text-[#FF5A00] transition"
                >
                  <span>{faq.q}</span>
                  <span>{activeFaq === idx ? "-" : "+"}</span>
                </button>
                {activeFaq === idx && (
                  <div className="px-6 pb-6 text-xs md:text-sm text-gray-500 font-medium leading-relaxed border-t border-gray-50 pt-4">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default CTASection;
