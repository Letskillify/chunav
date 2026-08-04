import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import SEO from "../Component/SEO";

export default function BlogDetail() {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [relatedBlogs, setRelatedBlogs] = useState([]);

  // Complete Blog Data with full content
  const blogData = [
    {
      id: 1,
      title: "चुनाव प्रचार सामग्री क्यों जरूरी है?",
      date: "1 सितम्बर 2024",
      author: "आदिनाथ फ्लेग टीम",
      content: `चुनाव प्रचार में सही सामग्री का इस्तेमाल आपके संदेश को जनता तक तेजी से पहुँचाने में मदद करता है। पोस्टर, बैनर, झंडे और प्रचार वाहन उम्मीदवार की पहचान को मजबूत बनाते हैं।

चुनाव प्रचार सामग्री का महत्व:

1. **ब्रांड पहचान**: आपका चुनाव चिह्न और रंग योजना लोगों के दिमाग में बैठ जाती है।

2. **व्यापक पहुंच**: पोस्टर और बैनर से हजारों लोग एक साथ आपका संदेश देख सकते हैं।

3. **विश्वसनीयता**: अच्छी गुणवत्ता की प्रचार सामग्री से आपकी गंभीरता दिखती है।

4. **लागत प्रभावी**: एक बार छपवाने के बाद लंबे समय तक इस्तेमाल हो सकती है।

5. **स्थानीय संपर्क**: गली-मोहल्ले में लगे पोस्टर से स्थानीय जुड़ाव बढ़ता है।

हमारी कंपनी आदिनाथ फ्लेग मैन्युफैक्चर & सप्लायर्स सभी प्रकार की चुनाव प्रचार सामग्री उपलब्ध कराती है। हमारे पास सभी राजनीतिक पार्टियों के झंडे, बैनर, टी-शर्ट, टोपी और अन्य सामग्री मिलती है।`,
      category: "चुनाव",
      readTime: "5 min read",
      tags: ["चुनाव प्रचार", "पोस्टर", "बैनर", "राजनीति"],
    },
    {
      id: 2,
      title: "बैनर और पोस्टर छपवाने के 5 अहम टिप्स",
      date: "25 अगस्त 2024",
      author: "डिजाइन टीम",
      content: `चुनाव पोस्टर और बैनर बनवाते समय डिजाइन, रंग, मैसेज और साइज का खास ध्यान रखना चाहिए। आकर्षक बैनर और पोस्टर ही जनता को आकर्षित करते हैं।

बैनर और पोस्टर के लिए 5 महत्वपूर्ण टिप्स:

**1. सही रंग का चुनाव**
- पार्टी के आधिकारिक रंगों का इस्तेमाल करें
- कंट्रास्ट रंगों से टेक्स्ट को हाइलाइट करें
- चमकीले रंग दूर से भी दिखाई देते हैं

**2. स्पष्ट और बड़ा टेक्स्ट**
- नाम और चुनाव चिह्न सबसे बड़े साइज में लिखें
- फॉन्ट साफ और पढ़ने योग्य हो
- हिंदी और अंग्रेजी दोनों भाषाओं का इस्तेमाल करें

**3. उच्च गुणवत्ता की छपाई**
- वाटरप्रूफ मैटेरियल का इस्तेमाल करें
- HD प्रिंटिंग से तस्वीर साफ आएगी
- मजबूत कपड़े या प्लास्टिक का चुनाव करें

**4. सही साइज का चुनाव**
- मुख्य सड़कों के लिए बड़े बैनर (20x10 फीट)
- गली-मोहल्ले के लिए मध्यम साइज (10x6 फीट)
- दुकानों के लिए छोटे पोस्टर (3x2 फीट)

**5. संपर्क जानकारी शामिल करें**
- फोन नंबर स्पष्ट रूप से लिखें
- सोशल मीडिया हैंडल दें
- QR कोड का इस्तेमाल करें

हमारी टीम आपको बेहतरीन डिजाइन और गुणवत्ता के साथ पोस्टर और बैनर उपलब्ध कराती है।`,
      category: "चुनाव",
      readTime: "4 min read",
      tags: ["डिजाइन", "प्रिंटिंग", "बैनर", "पोस्टर"],
    },
    {
      id: 3,
      title: "चुनाव प्रचार में लाउडस्पीकर और साउंड सिस्टम का महत्व",
      date: "10 अगस्त 2024",
      author: "तकनीकी टीम",
      content: `लाउडस्पीकर और साउंड सिस्टम चुनाव प्रचार में एक अहम भूमिका निभाते हैं। इनकी मदद से आप कम समय में हजारों लोगों तक अपनी आवाज पहुँचा सकते हैं।

साउंड सिस्टम के फायदे:

**1. व्यापक पहुंच**
- एक साथ हजारों लोगों तक संदेश पहुंचाएं
- दूर-दराज के इलाकों में भी आवाज पहुंचे
- भीड़-भाड़ वाली जगहों पर प्रभावी

**2. समय की बचत**
- कम समय में ज्यादा लोगों से संपर्क
- एक ही स्थान से व्यापक प्रचार
- कुशल संसाधन उपयोग

**3. स्पष्ट संदेश**
- आवाज की गुणवत्ता बेहतर
- शोर-शराबे में भी सुनाई दे
- माइक्रोफोन से स्पष्ट उच्चारण

**4. लागत प्रभावी**
- एक बार का निवेश, कई बार उपयोग
- प्रिंट मीडिया से सस्ता
- तुरंत प्रभाव दिखता है

**साउंड सिस्टम के प्रकार:**

**पोर्टेबल सिस्टम**
- छोटी सभाओं के लिए उपयुक्त
- आसानी से ले जा सकते हैं
- बैटरी से चलने वाले

**ट्रक माउंटेड सिस्टम**
- रैली और जुलूस के लिए बेहतरीन
- मोबाइल प्रचार के लिए आदर्श
- ज्यादा पावर और रेंज

**स्टेज सिस्टम**
- बड़ी सभाओं के लिए
- प्रोफेशनल साउंड क्वालिटी
- मल्टी-माइक सुविधा

**उपयोग के नियम:**
- स्थानीय प्रशासन से अनुमति लें
- निर्धारित समय सीमा का पालन करें
- आवासीय क्षेत्रों में आवाज कम रखें
- धार्मिक स्थानों के पास सावधानी बरतें

हमारे पास सभी प्रकार के साउंड सिस्टम किराए पर उपलब्ध हैं। अनुभवी ऑपरेटर भी साथ में मिलते हैं।`,
      category: "चुनाव",
      readTime: "7 min read",
      tags: ["साउंड सिस्टम", "लाउडस्पीकर", "प्रचार", "तकनीक"],
    },
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      const foundBlog = blogData.find((b) => b.id === parseInt(id));
      setBlog(foundBlog);

      // Get related blogs from same category
      if (foundBlog) {
        const related = blogData
          .filter((b) => b.category === foundBlog.category && b.id !== foundBlog.id)
          .slice(0, 3);
        setRelatedBlogs(related);
      }

      setLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-orange-600"></div>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-orange-600 text-6xl mb-4">📝</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">ब्लॉग नहीं मिला</h2>
          <Link
            to="/blog"
            className="bg-orange-600 text-white px-6 py-3 rounded-lg hover:bg-orange-700 transition-colors"
          >
            वापस ब्लॉग पेज पर जाएं
          </Link>
        </div>
      </div>
    );
  }

  const blogTitle = blog?.title ? `${blog.title} | चुनाव ब्लॉग` : "चुनाव ब्लॉग विवरण";
  const blogDesc = blog?.description || (blog?.content ? blog.content.substring(0, 160).replace(/\n/g, " ") : "चुनाव प्रचार से जुड़े उपयोगी लेख पढ़ें।");
  const canonicalUrl = `https://www.chunavpracharsamagri.com/blog/${id}`;

  const articleSchema = blog ? {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": blog.title,
    "description": blogDesc,
    "author": {
      "@type": "Person",
      "name": blog.author || "आदिनाथ फ्लेग टीम"
    },
    "datePublished": blog.date,
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": canonicalUrl
    },
    "publisher": {
      "@type": "Organization",
      "name": "Chunav Prachar Samagri",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.chunavpracharsamagri.com/images/logo.jpg"
      }
    }
  } : null;

  return (
    <>
      <SEO
        title={blogTitle}
        description={blogDesc}
        keywords={blog?.tags ? blog.tags.join(", ") : "चुनाव ब्लॉग, प्रचार सामग्री, चुनाव टिप्स"}
        canonicalUrl={canonicalUrl}
        ogType="article"
        ogImage="https://www.chunavpracharsamagri.com/images/hero_artwork.jpg"
        schemaData={articleSchema}
      />

      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50">
        {/* Header */}
        <div className="bg-white shadow-sm border-b">
          <div className="max-w-4xl mx-auto px-4 py-4">
            <Link
              to="/blog"
              className="inline-flex items-center text-orange-600 hover:text-orange-800 font-medium"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              वापस ब्लॉग पेज पर
            </Link>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto px-4 py-12">
          <article className="bg-white rounded-xl shadow-lg overflow-hidden">
            {/* Article Header */}
            <div className="p-8 border-b">
              <div className="flex items-center gap-4 mb-6">
                <span className="bg-orange-100 text-orange-600 px-4 py-2 rounded-full text-sm font-medium">
                  {blog.category}
                </span>
                <span className="text-gray-500 text-sm">{blog.readTime}</span>
              </div>

              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                {blog.title}
              </h1>

              <div className="flex items-center text-gray-600 text-sm">
                <span>लेखक: {blog.author}</span>
                <span className="mx-2">•</span>
                <span>{blog.date}</span>
              </div>
            </div>

            {/* Article Content */}
            <div className="p-8">
              <div className="prose prose-lg max-w-none">
                {blog.content.split('\n').map((paragraph, index) => {
                  if (paragraph.trim() === '') return null;

                  if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
                    return (
                      <h3 key={index} className="text-xl font-bold text-gray-800 mt-6 mb-3">
                        {paragraph.replace(/\*\*/g, '')}
                      </h3>
                    );
                  }

                  if (paragraph.startsWith('*') && paragraph.endsWith('*')) {
                    return (
                      <h4 key={index} className="text-lg font-semibold text-gray-700 mt-4 mb-2">
                        {paragraph.replace(/\*/g, '')}
                      </h4>
                    );
                  }

                  return (
                    <p key={index} className="text-gray-700 mb-4 leading-relaxed">
                      {paragraph}
                    </p>
                  );
                })}
              </div>

              {/* Tags */}
              {blog.tags && (
                <div className="mt-8 pt-6 border-t">
                  <h4 className="text-sm font-medium text-gray-500 mb-3">टैग्स:</h4>
                  <div className="flex flex-wrap gap-2">
                    {blog.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </article>

          {/* Related Blogs */}
          {relatedBlogs.length > 0 && (
            <div className="mt-12">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">संबंधित ब्लॉग</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedBlogs.map((relatedBlog) => (
                  <Link
                    key={relatedBlog.id}
                    to={`/blog/${relatedBlog.id}`}
                    className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
                  >
                    <div className="p-6">
                      <span className="text-xs font-medium text-orange-600 bg-orange-100 px-2 py-1 rounded-full">
                        {relatedBlog.category}
                      </span>
                      <h4 className="text-lg font-bold text-gray-800 mt-3 mb-2">
                        {relatedBlog.title}
                      </h4>
                      <p className="text-gray-600 text-sm mb-3">
                        {relatedBlog.content.substring(0, 100)}...
                      </p>
                      <div className="flex justify-between items-center text-xs text-gray-500">
                        <span>{relatedBlog.date}</span>
                        <span>{relatedBlog.readTime}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Contact CTA */}
          <div className="mt-12 bg-gradient-to-r from-orange-600 to-red-600 rounded-xl p-8 text-center text-white">
            <h3 className="text-2xl font-bold mb-4">अधिक जानकारी चाहिए?</h3>
            <p className="mb-6">
              हमारी टीम से संपर्क करें और अपनी आवश्यकताओं के बारे में बात करें
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="bg-white text-orange-600 px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors"
              >
                📞 संपर्क करें
              </Link>
              <a
                href="tel:9770319418"
                className="border-2 border-white text-white px-6 py-3 rounded-lg font-medium hover:bg-white hover:text-orange-600 transition-colors"
              >
                📱 कॉल करें: 9770319418
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}