import React from 'react';
import SEO from "../Component/SEO";

const OrderSection = () => {
  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": "चुनाव प्रचार सामग्री का ऑर्डर कैसे करें",
    "description": "चुनावी बैनर, झंडे, पोस्टर, टोपी और टी-शर्ट्स का ऑनलाइन ऑर्डर करने की 4-चरणीय आसान प्रक्रिया।",
    "step": [
      {
        "@type": "HowToStep",
        "name": "कैटलॉग देखें",
        "text": "हमारी वेबसाइट पर चुनाव सामग्री की विस्तृत कैटलॉग देखें और अपनी पसंद की सामग्री चुनें।"
      },
      {
        "@type": "HowToStep",
        "name": "संपर्क करें",
        "text": "WhatsApp या कॉल के ज़रिए सीधे हमारे प्रतिनिधि से बात करें और अपनी आवश्यकताएं बताएं।"
      },
      {
        "@type": "HowToStep",
        "name": "डिज़ाइन देखें व पुष्टि करें",
        "text": "कस्टम डिज़ाइन ड्राफ्ट देखकर अपनी संतुष्टि के बाद ऑर्डर की पुष्टि करें।"
      },
      {
        "@type": "HowToStep",
        "name": "प्रीमियम डिलीवरी प्राप्त करें",
        "text": "एक्सप्रेस डिलीवरी के माध्यम से अपनी सामग्री अपनी लोकेशन पर प्राप्त करें।"
      }
    ]
  };

  return (
    <>
      <SEO
        title="ऑर्डर कैसे करें | चुनाव प्रचार सामग्री ऑनलाइन ऑर्डर प्रक्रिया"
        description="बैनर, झंडे, टी-शर्ट्स, पोस्टर और चुनाव किट ऑर्डर करने की आसान 4-स्टेप गाइड। संपूर्ण भारत में चुनाव अभियानों के लिए थोक ऑर्डर पर विशेष छूट।"
        keywords="चुनाव समान ऑर्डर, चुनावी सामग्री ऑनलाइन, चुनाव प्रचार ऑर्डर, सरपंच किट ऑर्डर, एक्सप्रेस चुनाव डिलीवरी"
        canonicalUrl="https://www.chunavpracharsamagri.com/order"
        ogImage="https://www.chunavpracharsamagri.com/images/hero_artwork.jpg"
        schemaData={howToSchema}
      />
      
      <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 font-sans relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-[-100px] right-[-100px] w-[350px] h-[350px] rounded-full bg-gradient-to-br from-blue-100/20 to-blue-50/10 z-0 md:top-[-50px] md:right-[-50px] md:w-[200px] md:h-[200px]"></div>
        <div className="absolute bottom-[-80px] left-[-80px] w-[280px] h-[280px] rounded-full bg-gradient-to-br from-red-100/20 to-red-50/10 z-0 md:bottom-[-40px] md:left-[-40px] md:w-[150px] md:h-[150px]"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Header Section */}
          <div className="bg-gradient-to-r from-orange-500 to-red-600 rounded-2xl shadow-lg p-8 md:p-10 text-center text-white mb-12">
            {/* Badge */}
            <div className="inline-block bg-white text-red-600 font-semibold text-sm px-4 py-1 rounded-full mb-4 shadow">
              Premium Election Solutions
            </div>

            {/* Heading */}
            <h2 className="text-3xl md:text-4xl font-extrabold mb-4 leading-snug">
              चुनाव सामग्री के लिए{" "}
              <span className="text-yellow-200">प्रीमियम अनुभव</span>
            </h2>

            {/* Subheading */}
            <p className="text-lg md:text-xl font-medium max-w-3xl mx-auto">
              हम आपकी चुनावी तैयारियों को समझते हैं और इसलिए हमने ऑर्डर करने की प्रक्रिया को सिर्फ आसान ही नहीं, बल्कि एक{" "}
              <strong className="text-yellow-100 font-bold">
                प्रीमियम और व्यक्तिगत अनुभव
              </strong>{" "}
              बनाया है।
            </p>
          </div>

          {/* Features Section */}
          <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 lg:p-12 mb-12">
            <h3 className="text-2xl md:text-3xl font-bold text-center text-gray-900 mb-8 relative pb-4">
              <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-blue-600 to-red-600 rounded-full"></span>
              हमारी विशेष सेवाएं
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: '✓', title: 'मुफ्त डिजाइन सलाह', desc: 'हमारे डिजाइन विशेषज्ञ आपके ब्रांड के अनुरूप सर्वोत्तम डिजाइन सुझाव देते हैं', color: 'blue' },
                { icon: '⚡', title: 'एक्सप्रेस डिलीवरी', desc: 'जरुरत पड़ने पर 24-48 घंटों में डिलीवरी की सुविधा', color: 'green' },
                { icon: '🛡️', title: 'गुणवत्ता की गारंटी', desc: 'सभी उत्पाद उच्च गुणवत्ता वाली सामग्री से बने होते हैं', color: 'yellow' },
                { icon: '🎨', title: 'कस्टम डिजाइन', desc: 'आपकी विशेष आवश्यकताओं के अनुसार डिजाइन तैयार करना', color: 'red' }
              ].map((feature, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-b from-white to-gray-50 rounded-xl p-6 text-center shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-gray-100 relative overflow-hidden"
                >
                  <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-${feature.color}-500 to-${feature.color}-400`}></div>
                  <div className={`text-5xl mb-5 text-${feature.color}-500 filter drop-shadow-md`}>{feature.icon}</div>
                  <h4 className={`text-lg font-semibold text-gray-900 mb-3`}>{feature.title}</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Process Steps */}
          {[
            { color: 'blue', title: 'चरण 1: हमारी विशेष कैटलॉग देखें', content: 'हमारी वेबसाइट पर जाकर, आप चुनाव सामग्री की एक विस्तृत और प्रीमियम कैटलॉग देख सकते हैं। यहाँ आपको हर प्रकार के बैनर, पोस्टर, झंडे, स्टिकर, टोपी और टी-शर्ट्स मिलेंगे, जो खास तौर पर उच्च गुणवत्ता वाली सामग्री से बने हैं। अपनी पसंद की चीज़ों और उनकी मात्रा को अपनी लिस्ट में जोड़ें।', note: 'नया: अब आप हमारी वर्चुअल गैलरी में उत्पादों का 360° व्यू भी देख सकते हैं और विभिन्न रंग विकल्पों के साथ प्रयोग कर सकते हैं.' },
            { color: 'green', title: 'चरण 2: हमें व्यक्तिगत रूप से संपर्क करें', content: 'जब आप अपनी पसंद की सामग्री चुन लें, तो हमें सीधे WhatsApp पर मैसेज भेजें या हमें कॉल करें। हमारा विशेष प्रतिनिधि आपके साथ सीधे बात करेगा। हम आपके बजट, डिज़ाइन की ज़रूरतों और डिलीवरी की समय-सीमा को लेकर विस्तार से चर्चा करेंगे।', note: 'विशेष सहायता: हमारे प्रतिनिधि आपको चुनावी रणनीति के अनुसार सामग्री के प्रकार और मात्रा के बारे में भी मार्गदर्शन प्रदान करेंगे.' },
            { color: 'yellow', title: 'चरण 3: अपने ऑर्डर की पुष्टि करें और डिज़ाइन देखें', content: 'बातचीत के बाद, हमारी टीम आपके लिए एक कस्टम डिज़ाइन का ड्राफ्ट तैयार करेगी। हम आपको यह ड्राफ्ट भेजेंगे ताकि आप इसे देखकर अपनी राय दे सकें। जब आप डिज़ाइन से पूरी तरह संतुष्ट हो जाएंगे, तब हम आपके ऑर्डर को अंतिम रूप देंगे।', note: 'नया फीचर: अब आप वीडियो कॉन्फ्रेंसिंग के माध्यम से हमारे डिजाइनर के साथ सीधे जुड़ सकते हैं और रियल-टाइम में डिजाइन में बदलाव कर सकते हैं.' },
            { color: 'red', title: 'चरण 4: प्रीमियम डिलीवरी और समर्थन', content: 'जैसे ही आपका ऑर्डर तैयार होता है, हम उसे आपकी बताई गई जगह पर भेज देते हैं। हम प्रीमियम डिलीवरी सेवाओं का उपयोग करते हैं ताकि आपकी सामग्री समय पर और एकदम सही स्थिति में आप तक पहुंचे। ऑर्डर मिलने के बाद भी, हमारी टीम किसी भी सहायता के लिए उपलब्ध रहती है।', note: 'ट्रैकिंग: अब आप हमारे मोबाइल ऐप के माध्यम से अपने ऑर्डर की रियल-टाइम ट्रैकिंग कर सकते हैं और डिलीवरी का सटीक समय जान सकते हैं.' }
          ].map((step, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden mb-8 flex flex-col md:flex-row">
              <div className={`w-full md:w-2 h-2 md:h-auto bg-gradient-to-b from-${step.color}-500 to-${step.color}-400`}></div>
              <div className="p-6 md:p-8 relative flex-1">
                <div className="absolute top-5 right-5 text-6xl font-bold opacity-10 text-gray-500 z-0">0{index + 1}</div>

                <div className="flex flex-col md:flex-row items-start mb-6 relative z-10">
                  <div className={`w-14 h-14 rounded-full bg-${step.color}-100 flex items-center justify-center text-${step.color}-600 font-bold text-xl mb-4 md:mb-0 md:mr-6 shadow-md`}>
                    {index + 1}
                  </div>
                  <h3 className={`text-xl md:text-2xl font-bold text-${step.color}-700`}>{step.title}</h3>
                </div>
                <p className="text-gray-600 leading-relaxed mb-6 relative z-10">
                  {step.content}
                </p>
                <div className={`bg-${step.color}-50 p-5 rounded-lg border-l-4 border-${step.color}-500 relative z-10`}>
                  <p className={`text-${step.color}-700 font-medium flex flex-col md:flex-row items-start`}>
                    <span className={`bg-${step.color}-500 text-white px-3 py-1 rounded text-sm font-bold mb-2 md:mb-0 md:mr-3`}>नोट</span>
                    <span>{step.note}</span>
                  </p>
                </div>
              </div>
            </div>
          ))}

          {/* FAQ Section */}
          <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 lg:p-12 mb-12">
            <h3 className="text-2xl md:text-3xl font-bold text-center text-gray-900 mb-8 relative pb-4">
              <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-blue-600 to-red-600 rounded-full"></span>
              अक्सर पूछे जाने वाले प्रश्न
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { q: 'क्या मुझे पहले पूर्ण भुगतान करना होगा?', a: 'नहीं, हम 50% अग्रिम भुगतान और शेष राशि डिलीवरी पर स्वीकार करते हैं। बड़े ऑर्डर्स के लिए हम विशेष भुगतान योजनाएं भी प्रदान करते हैं।' },
                { q: 'ऑर्डर तैयार होने में कितना समय लगता है?', a: 'सामान्य ऑर्डर 3-5 कार्यदिवसों में तैयार हो जाते हैं। एक्सप्रेस सेवा के तहत हम 24-48 घंटों में भी डिलीवरी कर सकते हैं (अतिरिक्त शुल्क लागू)।' },
                { q: 'क्या आप पैन-इंडिया डिलीवरी प्रदान करते हैं?', a: 'हाँ, हम भारत के सभी राज्यों और क्षेत्रों में डिलीवरी प्रदान करते हैं। दूरस्थ स्थानों के लिए डिलीवरी समय थोड़ा अधिक हो सकता है।' },
                { q: 'क्या आप कस्टम डिजाइन प्रदान करते हैं?', a: 'हाँ, हमारी डिजाइन टीम आपकी विशेष आवश्यकताओं के अनुसार कस्टम डिजाइन तैयार करती है।' }
              ].map((faq, index) => (
                <div
                  key={index}
                  className="bg-gray-50 p-6 rounded-xl border-l-4 border-blue-500 shadow-sm hover:shadow-md transition-shadow duration-300"
                >
                  <h4 className="text-lg font-semibold text-gray-900 mb-3 flex items-start">
                    <span className="text-blue-500 mr-2 text-xl">•</span>
                    {faq.q}
                  </h4>
                  <p className="text-gray-600 pl-7">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Testimonials */}
          <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 lg:p-12 mb-12">
            <h3 className="text-2xl md:text-3xl font-bold text-center text-gray-900 mb-8 relative pb-4">
              <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-blue-600 to-red-600 rounded-full"></span>
              हमारे ग्राहकों की समीक्षाएं
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { rating: 5, text: '"इनकी सामग्री की गुणवत्ता अद्भुत है और डिजाइन सेवा बहुत ही professional है। हमारे चुनाव प्रचार में इनके उत्पादों ने महत्वपूर्ण भूमिका निभाई।"', author: 'राजेश शर्मा, जिला अध्यक्ष' },
                { rating: 5, text: '"एक्सप्रेस डिलीवरी सेवा वास्तव में काम करती है! आपातकालीन ऑर्डर के बावजूद, उन्होंने 24 घंटे में everything deliver कर दिया।"', author: 'प्रिया सिंह, विधानसभा उम्मीदवार' },
                { rating: 5, text: '"कस्टम डिजाइन सेवा उत्कृष्ट है। उन्होंने हमारी आवश्यकताओं को पूरी तरह से समझा और बेहतरीन डिजाइन प्रदान किया।"', author: 'विकास वर्मा, राज्य सचिव' }
              ].map((review, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-b from-gray-50 to-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100 relative"
                >
                  <div className="absolute top-5 right-5 text-5xl opacity-5 text-blue-500 font-serif">"</div>
                  <div className="text-yellow-400 text-xl mb-4">
                    {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                  </div>
                  <p className="text-gray-700 italic mb-6 relative">
                    <span className="absolute -top-4 -left-2 text-4xl text-gray-200 font-serif">"</span>
                    {review.text}
                  </p>
                  <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent my-4"></div>
                  <p className="text-blue-600 font-bold">- {review.author}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Section */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl shadow-xl p-8 md:p-12 text-center text-white relative overflow-hidden">
            <div className="absolute top-[-50px] right-[-50px] w-48 h-48 rounded-full bg-white/10"></div>
            <div className="absolute bottom-[-30px] left-[-30px] w-36 h-36 rounded-full bg-white/5"></div>

            <div className="relative z-10">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">हमसे सीधा संपर्क करें</h3>
              <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto opacity-90">
                हमारी टीम आपकी सभी जरूरतों के लिए 24/7 उपलब्ध है
              </p>

              <div className="flex flex-col sm:flex-row justify-center gap-4 mb-8">
                {[
                  { bg: 'bg-green-500', text: 'WhatsApp पर चैट करें', icon: '📱', link: 'https://wa.me/919770319418' },
                  { bg: 'bg-white', textColor: 'text-blue-600', text: 'कॉल करें', icon: '📞', link: 'tel:9770319418' },
                  { bg: 'bg-transparent border-2 border-white', text: 'ईमेल करें', icon: '📧', link: 'mailto:info@example.com' }
                ].map((button, index) => (
                  <a
                    key={index}
                    href={button.link}
                    target={button.link.includes('http') ? '_blank' : '_self'}
                    rel="noopener noreferrer"
                    className={`${button.bg} ${button.textColor || 'text-white'} py-3 px-6 rounded-full font-semibold flex items-center justify-center gap-2 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl`}
                  >
                    <span>{button.icon}</span>
                    {button.text}
                  </a>
                ))}
              </div>

              <div className="bg-white/15 p-5 rounded-xl backdrop-blur-sm inline-block">
                <div className="flex flex-col gap-2 text-sm md:text-base">
                  <p><strong>कार्यालय समय:</strong> सोमवार से शनिवार, सुबह 9:00 बजे से शाम 7:00 बजे तक</p>
                  <p><strong>आपातकालीन ऑर्डर्स:</strong> रविवार को भी उपलब्ध</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default OrderSection;