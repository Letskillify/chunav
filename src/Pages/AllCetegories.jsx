import React, { useEffect, useState } from "react";
import { db } from "../Firebase";
import { collection, onSnapshot } from "firebase/firestore";
import { useParams } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import ProductPopup from "../Component/ProductPopup";
import SEO from "../Component/SEO";


// ✅ Mapping UI name -> Firebase party category name
const categoryMap = {
    "बीजेपी": "बीजेपी",
    "कांग्रेस-पार्टी": "कांग्रेस",
    "जेडीयू-पार्टी": "जेडीयू",
    "आरडीजे-पार्टी": "आरडीजे",
    "जैन-सामग्री": "जैन",
    "धार्मिक-सामग्री": "धार्मिक",
    "साड़ियाँ": "साड़ियाँ",
    "शाल": "शाल",
    "शिवसेना (तीर-कमान)" : "शिवसेना (तीर-कमान)",
    "NCP शरद पवार": "NCP शरद पवार",
    "शिवसेना UBT": "शिवसेना UBT",
    "महाराष्ट्र": "महाराष्ट्र",
    "अन्य": "अन्य",
};

// ✅ Product item category aliases map
const productCategoryAliases = {
    "झंडा": ["झंडा", "flags", "flag", "झंडे"],
    "बैनर": ["बैनर", "banners", "banner"],
    "पोस्टर": ["पोस्टर", "posters", "poster"],
    "स्टिकर": ["स्टिकर", "stickers", "sticker"],
    "टोपी": ["टोपी", "caps", "cap"],
    "टी-शर्ट": ["टी-शर्ट", "t-shirt", "tshirt", "tshirts"],
    "बैज": ["बैज", "badges", "badge", "बिल्ले"],
    "कस्टम प्रिंटिंग": ["कस्टम प्रिंटिंग", "custom-printing", "printing"],
    "कॉम्बो पैक": ["कॉम्बो पैक", "combo-packs", "combos", "combo"],
    "flags-caps": ["झंडा", "टोपी", "टी-शर्ट"],
    "banners-posters": ["बैनर", "पोस्टर"],
    "stickers-badges": ["स्टिकर", "बैज"]
};

const AllCategories = () => {
    const { category } = useParams();
    const selectedCategory = category ? category.trim() : null;

    const [allProducts, setAllProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [displayedProducts, setDisplayedProducts] = useState([]);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [isPopupOpen, setIsPopupOpen] = useState(false);
    const [loading, setLoading] = useState(true);
    const [itemsToShow, setItemsToShow] = useState(8); // Initial number of items to display

    // Dynamic SEO title & description
    const formattedCategoryName = selectedCategory ? selectedCategory.replace(/-/g, " ") : "सभी";
    const seoTitle = selectedCategory
      ? `${formattedCategoryName} चुनाव प्रचार सामग्री | ऑनलाइन ऑर्डर`
      : "चुनावी श्रेणियाँ & उत्पाद | झंडे, बैनर, पोस्टर, टोपियाँ";

    const seoDescription = selectedCategory
      ? `${formattedCategoryName} के लिए उच्च गुणवत्ता वाले चुनाव प्रचार सामग्री — झंडे, बैनर, स्टिकर, टोपी और टी-शर्ट्स थोक मूल्य पर ऑर्डर करें।`
      : "विभिन्न चुनावी श्रेणियों से चुनें — पार्टी झंडे, बैनर, पोस्टर, प्रचार टी-शर्ट्स, टोपी और प्रचार किट सीधे फैक्ट्री से मंगवाएं।";

    const seoKeywords = selectedCategory
      ? `${formattedCategoryName} प्रचार सामग्री, ${formattedCategoryName} झंडा, ${formattedCategoryName} बैनर, चुनाव 2026, चुनावी सामान`
      : "चुनाव श्रेणियाँ, चुनाव बैनर, पार्टी झंडे, प्रचार सामग्री, चुनावी टोपी, सरपंच चुनाव किट";

    const canonicalUrl = selectedCategory
      ? `https://www.chunavpracharsamagri.com/categories/${encodeURIComponent(selectedCategory)}`
      : "https://www.chunavpracharsamagri.com/categories";

    const collectionSchema = {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "name": seoTitle,
      "description": seoDescription,
      "url": canonicalUrl,
      "mainEntity": {
        "@type": "ItemList",
        "numberOfItems": filteredProducts.length,
        "itemListElement": filteredProducts.slice(0, 10).map((prod, index) => ({
          "@type": "ListItem",
          "position": index + 1,
          "name": prod.name,
          "url": canonicalUrl
        }))
      }
    };

    // ✅ Firebase se products fetch
    useEffect(() => {
        const unsub = onSnapshot(collection(db, "products"), (snapshot) => {
            const products = snapshot.docs.map((doc) => ({
                id: doc.id,
                ...doc.data(),
            }));
            setAllProducts(products);
            setLoading(false); // Data load ho gaya
        });
        return () => unsub();
    }, []);

    // ✅ Category ke hisaab se filter (support both product_category and party category)
    useEffect(() => {
        if (!loading) {
            if (selectedCategory) {
                const targetCategory = (categoryMap[selectedCategory] || selectedCategory).trim();

                const filtered = allProducts.filter((product) => {
                    const pCategory = (product.category || "").trim();
                    const pProductCat = (product.product_category || "").trim();
                    const pName = (product.name || "").trim();
                    const pDesc = (product.description || "").trim();

                    // 1. Direct match on product_category
                    if (pProductCat && (pProductCat === targetCategory || (productCategoryAliases[targetCategory] && productCategoryAliases[targetCategory].includes(pProductCat)))) {
                        return true;
                    }

                    // 2. Direct match on party category
                    if (pCategory && (pCategory === targetCategory || (categoryMap[selectedCategory] && pCategory === categoryMap[selectedCategory]))) {
                        return true;
                    }

                    // 3. Aliases match on product_category or category
                    if (productCategoryAliases[selectedCategory]) {
                        if (productCategoryAliases[selectedCategory].includes(pProductCat) || productCategoryAliases[selectedCategory].includes(pCategory)) {
                            return true;
                        }
                    }

                    // 4. Fallback search match in product name or description
                    if (pName.includes(targetCategory) || pDesc.includes(targetCategory)) {
                        return true;
                    }

                    return false;
                });

                setFilteredProducts(filtered);
            } else {
                // Show all products when no category is selected
                setFilteredProducts(allProducts);
            }
        }
    }, [allProducts, selectedCategory, loading]);

    // Update displayed products when filtered products change
    useEffect(() => {
        setDisplayedProducts(filteredProducts.slice(0, itemsToShow));
    }, [filteredProducts, itemsToShow]);

    const loadMore = () => {
        setItemsToShow(prev => prev + 8); // Load 8 more items
    };

    if (loading) {
        return (
            <div className="text-center py-20">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mb-4"></div>
                <p className="text-gray-600">लोड हो रहा है...</p>
            </div>
        );
    }

    const handleProductPopup = (product) => {
        setSelectedProduct(product);
        setIsPopupOpen(true);
    };

    const handleClosePopup = () => {
        setIsPopupOpen(false);
        setSelectedProduct(null);
    };

    return (
        <>
            <SEO
                title={seoTitle}
                description={seoDescription}
                keywords={seoKeywords}
                canonicalUrl={canonicalUrl}
                ogImage="https://www.chunavpracharsamagri.com/images/hero_artwork.jpg"
                schemaData={collectionSchema}
            />
            <div className="max-w-7xl mx-auto px-3 sm:px-4 py-6 sm:py-10">
                {/* Header Section */}
                <div className="mb-6 sm:mb-8">
                    {selectedCategory ? (
                        <div className="bg-gradient-to-r from-orange-500 to-red-600 text-white py-10 sm:py-16 px-4 sm:px-6 md:px-12 rounded-xl sm:rounded-2xl shadow-lg">
                            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold sm:font-extrabold mb-3 sm:mb-4 text-center">
                                {selectedCategory.replace(/-/g, " ")} <span className="text-yellow-200">उत्पाद</span>
                            </h1>
                            <p className="text-base sm:text-lg md:text-xl opacity-90 max-w-2xl mx-auto text-center">
                                हमारी विशेष श्रेणी <span className="font-semibold mx-1">{selectedCategory.replace(/-/g, " ")}</span>
                                में उपलब्ध बेहतरीन <span className="italic">उत्पाद</span> खोजें।
                            </p>
                        </div>
                    ) : (
                        <div className="bg-gradient-to-r from-orange-500 to-red-600 text-white py-10 sm:py-16 px-4 sm:px-6 md:px-12 rounded-xl sm:rounded-2xl shadow-lg">
                            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold sm:font-extrabold mb-3 sm:mb-4 text-center">
                                सभी <span className="text-yellow-200">उत्पाद</span>
                            </h1>
                            <p className="text-base sm:text-lg md:text-xl max-w-3xl mx-auto text-center">
                                उच्च गुणवत्ता वाले विशेष <span className="font-semibold">उत्पादों</span> का हमारा विस्तृत संग्रह खोजें।
                                यहाँ आपको <span className="font-semibold">धार्मिक सामग्री</span>,
                                <span className="font-semibold"> चुनावपार्टी प्रोडक्ट्स</span>,
                                <span className="font-semibold"> जैन सामग्री</span>,
                                और बहुत कुछ मिलेगा — सब एक ही जगह पर।
                            </p>
                        </div>
                    )}
                </div>

                {displayedProducts.length > 0 ? (
                    <>
                        <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                            {displayedProducts.map((product) => (
                                <div
                                    key={product.id}
                                    className="bg-white rounded-lg sm:rounded-xl shadow-sm sm:shadow-md overflow-hidden hover:shadow-md sm:hover:shadow-xl transition-shadow duration-300 border border-gray-100"
                                >
                                    <div className="relative overflow-hidden">
                                        <img
                                            src={
                                                product.imageUrls?.[0] ||
                                                product.image ||
                                                "/placeholder-image.jpg"
                                            }
                                            alt={`${product.name || "उत्पाद"} - 2026 चुनाव प्रचार सामग्री`}
                                            style={{ imageRendering: "-webkit-optimize-contrast" }}
                                            className="w-full h-48 sm:h-52 md:h-60 object-cover transition-transform duration-300 hover:scale-105 cursor-pointer contrast-[1.12] brightness-[1.08] saturate-[1.25]"
                                            onClick={() => handleProductPopup(product)}
                                        />
                                        {product.price && (
                                            <div className="absolute top-2 right-2 bg-blue-600 text-white px-2 py-1 rounded text-xs sm:text-sm font-semibold">
                                                {product.price} ₹
                                            </div>
                                        )}
                                    </div>

                                    <div className="p-3 sm:p-4">
                                        <h3 className="font-bold text-base sm:text-lg mb-1 sm:mb-2 text-gray-800 line-clamp-1">{product.name}</h3>

                                        {product.description && (
                                            <p className="text-gray-600 text-xs sm:text-sm mb-2 sm:mb-3 line-clamp-2">{product.description}</p>
                                        )}

                                        <div className="flex justify-between items-center mt-3 sm:mt-4">
                                            <button
                                                className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white px-3 py-1.5 sm:px-4 sm:py-2 md:px-5 md:py-2.5 rounded-full transition-all duration-300 text-xs sm:text-sm font-semibold shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-orange-300 flex items-center"
                                                onClick={() => handleProductPopup(product)}
                                            >
                                                संपर्क करें
                                                <FiArrowRight className="ml-1 sm:ml-2 inline" size={12} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {itemsToShow < filteredProducts.length && (
                            <div className="mt-8 sm:mt-10 text-center">
                                <button
                                    onClick={loadMore}
                                    className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-semibold py-2.5 sm:py-3 px-6 sm:px-8 rounded-lg shadow-md transition-all duration-300 transform hover:scale-105 text-sm sm:text-base"
                                >
                                    और उत्पाद देखें ({filteredProducts.length - itemsToShow} और बाकी)
                                </button>
                            </div>
                        )}
                    </>
                ) : (
                    <div className="text-center py-8 sm:py-12 bg-gray-50 rounded-lg">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 sm:h-16 sm:w-16 mx-auto text-gray-400 mb-3 sm:mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <p className="text-gray-500 text-base sm:text-lg">इस श्रेणी में कोई उत्पाद नहीं मिला।</p>
                        <p className="text-gray-400 mt-1 sm:mt-2 text-sm sm:text-base">कृपया बाद में पुनः प्रयास करें या किसी अन्य श्रेणी को देखें।</p>
                    </div>
                )}

                {/* Product Popup */}
                <ProductPopup
                    product={selectedProduct}
                    isOpen={isPopupOpen}
                    onClose={handleClosePopup}
                />

                {/* Naya icon-only section */}
                {/* <div>
                <NirdliyaIcons data={iconCategories} />
            </div> */}
            </div>
        </>
    );
};

export default AllCategories;