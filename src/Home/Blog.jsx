import { useState } from "react";
import { Link } from "react-router-dom";
import SEO from "../Component/SEO";
import OptimizedImage from "../Component/OptimizedImage";
import { FiCalendar, FiUser, FiFileText, FiImage, FiVolume2, FiBookOpen } from "react-icons/fi";

export default function BlogList({ embedded = false }) {
  const blogData = [
    {
      id: 1,
      title: "चुनाव प्रचार सामग्री क्यों जरूरी है?",
      description:
        "पोस्टर, बैनर, झंडे और प्रचार वाहन चुनाव प्रचार को और प्रभावी बनाते हैं। जानिए क्यों ये सामग्री जरूरी है।",
      date: "1 सितम्बर",
      author: "आदित्यम् फ्लेग टीम",
      iconType: "file",
      waveColor: "from-orange-100/60 to-amber-50/20",
      image: "/images/optimized/blog_card_1.webp",
    },
    {
      id: 2,
      title: "बैनर और पोस्टर छपवाने के 5 अहम टिप्स",
      description:
        "सही रंग, टेक्स्ट, साइज और प्रिंटिंग क्वालिटी चुनाव बैनर और पोस्टर को आकर्षक बनाते हैं।",
      date: "25 अगस्त",
      author: "डिजाइन टीम",
      iconType: "image",
      waveColor: "from-emerald-100/60 to-teal-50/20",
      image: "/images/optimized/blog_card_2.webp",
    },
    {
      id: 3,
      title: "लाउडस्पीकर और साउंड सिस्टम का महत्व",
      description:
        "चुनाव प्रचार में साउंड सिस्टम और लाउडस्पीकर क्यों जरूरी हैं और उनके फायदे क्या हैं, पढ़ें विस्तार से।",
      date: "10 अगस्त",
      author: "तकनीकी टीम",
      iconType: "audio",
      waveColor: "from-orange-100/60 to-amber-50/20",
      image: "/images/optimized/blog_card_3.webp",
    },
    {
      id: 4,
      title: "चुनावी टी-शर्ट और कैप से प्रचार का नया अंदाज",
      description:
        "टी-शर्ट और कैप पहनकर समर्थक एकता और पहचान का संदेश देते हैं। जानें इसके फायदे।",
      date: "5 अगस्त",
      author: "प्रचार सामग्री टीम",
      iconType: "file",
      waveColor: "from-emerald-100/60 to-teal-50/20",
      image: "/images/optimized/bestseller_election_tshirt.webp",
    },
    {
      id: 5,
      title: "झंडे और होर्डिंग से कैसे बढ़ता है प्रभाव",
      description:
        "बड़े आकार के झंडे और होर्डिंग दूर से भी लोगों को आकर्षित करते हैं और प्रचार को प्रभावी बनाते हैं।",
      date: "28 जुलाई",
      author: "मार्केटिंग टीम",
      iconType: "image",
      waveColor: "from-orange-100/60 to-amber-50/20",
      image: "/images/optimized/bestseller_bjp_flag.webp",
    },
  ];

  const [visibleCount, setVisibleCount] = useState(3);

  const getBadgeIcon = (type) => {
    if (type === "image") return <FiImage size={18} />;
    if (type === "audio") return <FiVolume2 size={18} />;
    return <FiFileText size={18} />;
  };

  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "name": "चुनाव प्रचार ब्लॉग | रणनीतियाँ और सुझाव",
    "url": "https://www.chunavpracharsamagri.com/blog",
    "description": "चुनाव प्रचार से जुड़ी नवीनतम रणनीतियाँ, मार्केटिंग टिप्स और चुनावी सामग्री के ट्रेंड्स पढ़ें।",
    "blogPost": blogData.map((b) => ({
      "@type": "BlogPosting",
      "headline": b.title,
      "description": b.description,
      "datePublished": b.date,
      "author": {
        "@type": "Person",
        "name": b.author
      },
      "url": `https://www.chunavpracharsamagri.com/blog/${b.id}`
    }))
  };

  return (
    <>
      {!embedded && (
        <SEO
          title="चुनाव प्रचार ब्लॉग | रणनीतियाँ, टिप्स और प्रचार गाइड्स"
          description="चुनाव प्रचार से जुड़ी नवीनतम रणनीतियाँ, बैनर प्रिंटिंग गाइड्स, साउंड सिस्टम टिप्स और संपूर्ण भारत के चुनाव अभियानों के लिए प्रचार आइडिया पढ़ें।"
          keywords="चुनाव ब्लॉग, प्रचार रणनीति, चुनाव प्रचार टिप्स, बैनर पोस्टर गाइड्स, चुनावी टी-शर्ट आइडिया"
          canonicalUrl="https://www.chunavpracharsamagri.com/blog"
          ogImage="https://www.chunavpracharsamagri.com/images/hero_artwork.jpg"
          schemaData={blogSchema}
        />
      )}

      <section className="py-16 px-4 bg-[#FDFBF7] relative overflow-hidden border-b border-gray-100">
        
        {/* Faint Background Watermark Illustrations */}
        <div className="absolute top-12 left-6 text-amber-200/10 pointer-events-none">
          <svg className="w-32 h-32" viewBox="0 0 24 24" fill="currentColor">
            <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>
          </svg>
        </div>
        
        <div className="absolute top-12 right-6 text-amber-200/10 pointer-events-none">
          <svg className="w-32 h-32" viewBox="0 0 24 24" fill="currentColor">
            <path d="M5 12l14 9V3L5 12zm0 0v7a2 2 0 01-2-2v-3a2 2 0 012-2z"/>
          </svg>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          
          {/* Header Section */}
          <div className="text-center mb-12">
            
            {/* Top Ornamental Tag */}
            <div className="flex items-center justify-center gap-2 mb-2">
              <span className="text-[#FF5A00] text-xs">◆⬪</span>
              <span className="text-xs font-black uppercase text-[#FF5A00] tracking-widest">
                हमारी जानकारी, आपका सशक्त निर्णय
              </span>
              <span className="text-[#FF5A00] text-xs">⬪◆</span>
            </div>

            {/* Split Colored Heading */}
            <h2 className="text-4xl md:text-5xl font-black tracking-tight">
              <span className="text-[#0A2D62]">नवीनतम </span>
              <span className="text-[#FF3D00]">ब्लॉग</span>
            </h2>

            {/* Subtitle */}
            <p className="text-sm md:text-base text-gray-500 mt-2 max-w-xl mx-auto font-medium">
              चुनाव प्रचार से जुड़ी जानकारी, गाइड्स और टिप्स पढ़ें
            </p>

          </div>

          {/* Blog Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {blogData.slice(0, visibleCount).map((blog) => (
              <div
                key={blog.id}
                className="bg-white rounded-3xl overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.05)] border border-gray-100/90 relative flex flex-col justify-between hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
              >
                <div>
                  {/* Card Thumbnail Image Container */}
                  <div className="p-3 pb-0">
                    <div className="h-48 sm:h-52 w-full rounded-2xl overflow-hidden relative bg-gray-100">
                      
                      {/* Top Floating Badge Icon */}
                      <span className="absolute top-3 left-3 z-10 bg-[#FF3D00] text-white p-2.5 rounded-xl shadow-md flex items-center justify-center">
                        {getBadgeIcon(blog.iconType)}
                      </span>

                      <OptimizedImage
                        src={blog.image}
                        variant="blogCard"
                        width={500}
                        height={260}
                        fallbackSrc="/images/optimized/blog_card_1.webp"
                        alt={`${blog.title} - चुनाव प्रचार ब्लॉग`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  </div>

                  {/* Card Content Body */}
                  <div className="p-5 sm:p-6 pb-2">
                    
                    {/* Date and Author */}
                    <div className="flex items-center gap-2 text-xs font-bold text-gray-500 mb-2">
                      <span className="flex items-center gap-1 text-gray-600">
                        <FiCalendar className="text-[#FF5A00]" size={14} />
                        <span>{blog.date}</span>
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1 text-gray-600">
                        <FiUser className="text-[#FF5A00]" size={14} />
                        <span>{blog.author}</span>
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-base sm:text-lg font-black text-[#0A2D62] leading-snug mb-2 group-hover:text-[#FF3D00] transition-colors line-clamp-2">
                      {blog.title}
                    </h3>

                    {/* Description */}
                    <p className="text-xs sm:text-sm text-gray-500 leading-relaxed mb-4 line-clamp-2">
                      {blog.description}
                    </p>

                  </div>
                </div>

                {/* Read More Link and Bottom Swoosh Accent */}
                <div className="px-5 sm:px-6 pb-5 pt-0 relative overflow-hidden">
                  
                  {/* Read More Button Link */}
                  <Link
                    to={`/blog/${blog.id}`}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-[#FF3D00] hover:text-[#E03600] transition relative z-10"
                  >
                    <span>और पढ़ें</span>
                    <span>→</span>
                  </Link>

                  {/* Bottom Curved Swoosh Accent */}
                  <div className={`absolute bottom-0 right-0 left-0 h-10 bg-gradient-to-tr ${blog.waveColor} rounded-b-3xl pointer-events-none z-0`}></div>

                </div>

              </div>
            ))}
          </div>

          {/* View All Button with Ornamental Dividers */}
          {visibleCount < blogData.length && (
            <div className="text-center mt-12">
              <div className="flex items-center justify-center gap-4 max-w-xl mx-auto">
                <div className="h-[1px] bg-gradient-to-r from-transparent to-[#FF5A00]/40 flex-1"></div>
                
                <button
                  onClick={() => setVisibleCount(blogData.length)}
                  className="bg-[#FF3D00] hover:bg-[#E03600] text-white font-extrabold text-sm sm:text-base px-8 py-3.5 rounded-2xl shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 inline-flex items-center gap-2.5 transition-all duration-200 cursor-pointer"
                >
                  <FiBookOpen size={18} />
                  <span>सभी ब्लॉग देखें</span>
                </button>

                <div className="h-[1px] bg-gradient-to-l from-transparent to-[#FF5A00]/40 flex-1"></div>
              </div>
            </div>
          )}

        </div>
      </section>
    </>
  );
}
