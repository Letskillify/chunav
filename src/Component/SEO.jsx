import React from "react";
import { Helmet } from "react-helmet-async";

const SEO = ({
  title = "चुनाव प्रचार सामग्री | भारत में ऑनलाइन चुनावी समान",
  description = "लोकसभा, विधानसभा, नगर निकाय व पंचायती राज चुनावों के लिए बैनर, झंडे, पोस्टर, कैप, टी-शर्ट और प्रचार सामग्री खरीदें। पूरे भारत में तेज़ डिलीवरी और कस्टम प्रिंटिंग सेवा उपलब्ध।",
  keywords = "चुनाव प्रचार सामग्री, चुनावी समान, भारतीय चुनाव प्रचार, प्रचार बैनर, चुनावी झंडे, पोस्टर, चुनाव किट",
  canonicalUrl = "https://www.chunavpracharsamagri.com/",
  ogType = "website",
  ogImage = "https://www.chunavpracharsamagri.com/images/hero_artwork.jpg",
  schemaData = null,
  noindex = false,
}) => {
  const siteName = "Chunav Prachar Samagri";

  return (
    <Helmet>
      {/* Title */}
      <title>{title}</title>

      {/* Meta description & keywords */}
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content="Chunav Prachar Samagri Team" />
      <meta name="language" content="Hindi" />

      {/* Robots Tag */}
      {noindex ? (
        <meta name="robots" content="noindex, nofollow" />
      ) : (
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
      )}

      {/* Canonical URL */}
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph / Facebook */}
      <meta property="og:site_name" content={siteName} />
      <meta property="og:type" content={ogType} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:locale" content="hi_IN" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {/* Schema.org JSON-LD */}
      {schemaData && (
        <script type="application/ld+json">
          {JSON.stringify(schemaData)}
        </script>
      )}
    </Helmet>
  );
};

export default SEO;
