import React, { useCallback, useEffect, useRef, useState } from "react";
import { db } from "../Firebase";
import {
  collection,
  getDocs,
  limit,
  orderBy,
  query,
  startAfter,
  where,
} from "firebase/firestore";
import { useParams, useSearchParams } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import ProductPopup from "../Component/ProductPopup";
import SEO from "../Component/SEO";
import OptimizedImage from "../Component/OptimizedImage";
import { HOME_CATEGORIES, resolveCategoryTargets } from "../config/categoriesConfig";

const PAGE_SIZE = 8;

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
  "stickers-badges": ["स्टिकर", "बैज"],
};

function buildCategoryFilterValues(selectedCategory) {
  const baseTargets = resolveCategoryTargets(selectedCategory);
  const aliasTargets = productCategoryAliases[selectedCategory] || [];
  const combined = Array.from(new Set([...baseTargets, ...aliasTargets])).filter(Boolean);
  return combined.slice(0, 10); // Firestore `in` supports up to 10/30 values safely
}

const AllCategories = () => {
  const { category } = useParams();
  const [searchParams] = useSearchParams();
  const selectedCategory = category ? category.trim() : null;
  const searchTerm = (searchParams.get("search") || "").trim().toLowerCase();

  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(false);
  const [fetchError, setFetchError] = useState("");

  // Cursor state for server-side Firestore pagination
  const cursorRef = useRef({
    mode: "all", // 'all' | 'category' | 'product_category' | 'search'
    lastDoc: null,
    seenIds: new Set(),
  });

  const matchedHomeCategory = selectedCategory
    ? HOME_CATEGORIES.find(
        (c) =>
          c.slug === selectedCategory ||
          c.firebaseValue === selectedCategory ||
          c.name === selectedCategory
      )
    : null;

  const formattedCategoryName = selectedCategory
    ? matchedHomeCategory?.name || selectedCategory.replace(/-/g, " ")
    : searchTerm
    ? `"${searchTerm}"`
    : "सभी";

  const seoTitle = selectedCategory
    ? `${formattedCategoryName} चुनाव प्रचार सामग्री | ऑनलाइन ऑर्डर`
    : "चुनावी श्रेणियाँ & उत्पाद | झंडे, बैनर, पोस्टर, टोपियाँ";

  const seoDescription = selectedCategory
    ? `${formattedCategoryName} के लिए उच्च गुणवत्ता वाले चुनाव प्रचार सामग्री — झंडे, बैनर, स्टिकर, टोपी और टी-शर्ट्स थोक मूल्य पर ऑर्डर करें।`
    : "विभिन्न चुनावी श्रेणियों से चुनें — पार्टी झंडे, बैनर, पोस्टर, प्रचार टी-शर्ट्स, टोपी और प्रचार किट सीधे फैक्ट्री से मंगवाएं।";

  const seoKeywords = selectedCategory
    ? `${formattedCategoryName} प्रचार सामग्री, ${formattedCategoryName} झंडा, ${formattedCategoryName} बैनर, चुनाव प्रचार, चुनावी सामान`
    : "चुनाव श्रेणियाँ, चुनाव बैनर, पार्टी झंडे, प्रचार सामग्री, चुनावी टोपी, चुनाव किट";

  const canonicalUrl = selectedCategory
    ? `https://www.chunavpracharsamagri.com/categories/${encodeURIComponent(selectedCategory)}`
    : "https://www.chunavpracharsamagri.com/categories";

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: seoTitle,
    description: seoDescription,
    url: canonicalUrl,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: products.length,
      itemListElement: products.slice(0, 10).map((prod, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: prod.name,
        url: canonicalUrl,
      })),
    },
  };

  const runPagedQuery = useCallback(
    async ({ isNextPage = false }) => {
      const colRef = collection(db, "products");
      const cursorDoc = isNextPage ? cursorRef.current.lastDoc : null;

      const buildConstraints = (field, values, withOrder) => {
        const parts = [];
        if (field === "searchKeywords") {
          parts.push(where("searchKeywords", "array-contains", values));
        } else if (field && Array.isArray(values)) {
          if (values.length === 1) {
            parts.push(where(field, "==", values[0]));
          } else if (values.length > 1) {
            parts.push(where(field, "in", values));
          }
        }
        if (withOrder) parts.push(orderBy("createdAt", "desc"));
        if (cursorDoc) parts.push(startAfter(cursorDoc));
        parts.push(limit(PAGE_SIZE));
        return parts;
      };

      const executeWithOrderFallback = async (field, values) => {
        try {
          return await getDocs(query(colRef, ...buildConstraints(field, values, true)));
        } catch (err) {
          // Graceful fallback if composite index isn't ready yet
          if (err?.code === "failed-precondition") {
            return await getDocs(query(colRef, ...buildConstraints(field, values, false)));
          }
          throw err;
        }
      };

      if (searchTerm) {
        cursorRef.current.mode = "search";
        const firstToken = searchTerm.split(/\s+/)[0];
        let snap = await executeWithOrderFallback("searchKeywords", firstToken);

        // Legacy fallback when docs lack searchKeywords: check category aliases on Firestore first
        if (snap.empty && !isNextPage) {
          const aliasTargets = buildCategoryFilterValues(
            searchTerm.toUpperCase() === "BJP"
              ? "बीजेपी"
              : searchTerm.toLowerCase() === "rjd"
              ? "आरडीजे-पार्टी"
              : searchTerm.toLowerCase() === "jdu"
              ? "जेडीयू-पार्टी"
              : searchTerm
          );
          if (aliasTargets.length > 0) {
            const catSnap = await executeWithOrderFallback("category", aliasTargets);
            if (!catSnap.empty) {
              return {
                docs: catSnap.docs,
                lastVisible: catSnap.docs[catSnap.docs.length - 1] || null,
                hasNext: catSnap.docs.length === PAGE_SIZE,
              };
            }
          }

          const fallbackSnap = await executeWithOrderFallback(null, null);
          const matched = fallbackSnap.docs.filter((d) => {
            const p = d.data();
            return (
              (p.name || "").toLowerCase().includes(searchTerm) ||
              (p.category || "").toLowerCase().includes(searchTerm) ||
              (p.product_category || "").toLowerCase().includes(searchTerm) ||
              (p.description || "").toLowerCase().includes(searchTerm)
            );
          });
          return {
            docs: matched,
            lastVisible: fallbackSnap.docs[fallbackSnap.docs.length - 1] || null,
            hasNext: fallbackSnap.docs.length === PAGE_SIZE,
          };
        }
        return {
          docs: snap.docs,
          lastVisible: snap.docs[snap.docs.length - 1] || null,
          hasNext: snap.docs.length === PAGE_SIZE,
        };
      }

      if (selectedCategory) {
        const values = buildCategoryFilterValues(selectedCategory);
        const isProductTypeRoute = Boolean(productCategoryAliases[selectedCategory]);

        if (!isNextPage) {
          cursorRef.current.mode = isProductTypeRoute ? "product_category" : "category";
        }

        let snap = await executeWithOrderFallback(cursorRef.current.mode, values);

        // If primary field returned 0 on page 1, check the secondary category field
        if (snap.empty && !isNextPage) {
          const altMode =
            cursorRef.current.mode === "category" ? "product_category" : "category";
          const altSnap = await executeWithOrderFallback(altMode, values);
          if (!altSnap.empty) {
            cursorRef.current.mode = altMode;
            snap = altSnap;
          }
        }

        return {
          docs: snap.docs,
          lastVisible: snap.docs[snap.docs.length - 1] || null,
          hasNext: snap.docs.length === PAGE_SIZE,
        };
      }

      cursorRef.current.mode = "all";
      const snap = await executeWithOrderFallback(null, null);
      return {
        docs: snap.docs,
        lastVisible: snap.docs[snap.docs.length - 1] || null,
        hasNext: snap.docs.length === PAGE_SIZE,
      };
    },
    [selectedCategory, searchTerm]
  );

  // Initial page load on route/search change
  useEffect(() => {
    let active = true;
    cursorRef.current = { mode: "all", lastDoc: null, seenIds: new Set() };
    setLoading(true);
    setFetchError("");

    runPagedQuery({ isNextPage: false })
      .then(({ docs, lastVisible, hasNext }) => {
        if (!active) return;
        const uniqueItems = [];
        docs.forEach((docSnap) => {
          if (!cursorRef.current.seenIds.has(docSnap.id)) {
            cursorRef.current.seenIds.add(docSnap.id);
            uniqueItems.push({ id: docSnap.id, ...docSnap.data() });
          }
        });
        cursorRef.current.lastDoc = lastVisible;
        setProducts(uniqueItems);
        setHasMore(hasNext);
      })
      .catch((err) => {
        if (!active) return;
        setFetchError(err?.message || "उत्पाद लोड करने में त्रुटि हुई।");
        setProducts([]);
        setHasMore(false);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [runPagedQuery]);

  const loadMore = async () => {
    if (loadingMore || !hasMore || !cursorRef.current.lastDoc) return;
    setLoadingMore(true);
    try {
      const { docs, lastVisible, hasNext } = await runPagedQuery({ isNextPage: true });
      const appended = [];
      docs.forEach((docSnap) => {
        if (!cursorRef.current.seenIds.has(docSnap.id)) {
          cursorRef.current.seenIds.add(docSnap.id);
          appended.push({ id: docSnap.id, ...docSnap.data() });
        }
      });
      cursorRef.current.lastDoc = lastVisible || cursorRef.current.lastDoc;
      setProducts((prev) => [...prev, ...appended]);
      setHasMore(hasNext && appended.length > 0);
    } catch (err) {
      setFetchError(err?.message || "और उत्पाद लोड करने में त्रुटि हुई।");
    } finally {
      setLoadingMore(false);
    }
  };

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
      <div className="max-w-7xl mx-auto px-3 sm:px-4 py-6 sm:py-10 min-h-[75vh]">
        {/* Header Section (Rendered immediately to prevent CLS) */}
        <div className="mb-6 sm:mb-8">
          {selectedCategory || searchTerm ? (
            <div className="bg-gradient-to-r from-orange-500 to-red-600 text-white py-10 sm:py-16 px-4 sm:px-6 md:px-12 rounded-xl sm:rounded-2xl shadow-lg">
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold sm:font-extrabold mb-3 sm:mb-4 text-center">
                {formattedCategoryName} <span className="text-yellow-200">उत्पाद</span>
              </h1>
              <p className="text-base sm:text-lg md:text-xl opacity-90 max-w-2xl mx-auto text-center">
                हमारी विशेष श्रेणी <span className="font-semibold mx-1">{formattedCategoryName}</span>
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

        {fetchError && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm font-semibold">
            {fetchError}
          </div>
        )}

        {loading ? (
          <>
            <div
              aria-label="उत्पाद लोड हो रहे हैं"
              className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6"
            >
              {Array.from({ length: PAGE_SIZE }).map((_, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-lg sm:rounded-xl shadow-sm overflow-hidden border border-gray-100 animate-pulse flex flex-col"
                >
                  <div className="w-full h-48 sm:h-52 md:h-60 bg-gray-200 shrink-0" />
                  <div className="p-3 sm:p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="h-6 sm:h-7 bg-gray-200 rounded w-3/4 mb-1 sm:mb-2" />
                      <div className="h-8 bg-gray-100 rounded w-full mb-2 sm:mb-3" />
                    </div>
                    <div className="h-8 sm:h-10 bg-orange-100 rounded-full w-28 mt-2" />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 sm:mt-10 h-12" aria-hidden="true" />
          </>
        ) : products.length > 0 ? (
          <>
            <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="bg-white rounded-lg sm:rounded-xl shadow-sm sm:shadow-md overflow-hidden hover:shadow-md sm:hover:shadow-xl transition-shadow duration-300 border border-gray-100 flex flex-col"
                >
                  <div className="relative overflow-hidden w-full h-48 sm:h-52 md:h-60 bg-gray-100 shrink-0">
                    <OptimizedImage
                      src={
                        product.imageUrls?.[0] ||
                        product.image ||
                        "/images/optimized/bestseller_bjp_flag.webp"
                      }
                      variant="card"
                      width={450}
                      height={240}
                      blurPlaceholder={false}
                      fallbackSrc="/images/optimized/bestseller_bjp_flag.webp"
                      alt={`${product.name || "उत्पाद"} - चुनाव प्रचार सामग्री`}
                      style={{ imageRendering: "-webkit-optimize-contrast" }}
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-105 cursor-pointer contrast-[1.12] brightness-[1.08] saturate-[1.25]"
                      onClick={() => handleProductPopup(product)}
                    />
                  </div>

                  <div className="p-3 sm:p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-bold text-base sm:text-lg mb-1 sm:mb-2 text-gray-800 line-clamp-1">
                        {product.name}
                      </h3>

                      <p className="text-gray-600 text-xs sm:text-sm mb-2 sm:mb-3 line-clamp-2 min-h-[2rem]">
                        {product.description || ""}
                      </p>
                    </div>

                    <div className="flex justify-between items-center mt-2">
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

            {hasMore && (
              <div className="mt-8 sm:mt-10 text-center">
                <button
                  onClick={loadMore}
                  disabled={loadingMore}
                  className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-semibold py-2.5 sm:py-3 px-6 sm:px-8 rounded-lg shadow-md transition-all duration-300 transform hover:scale-105 text-sm sm:text-base disabled:opacity-60 cursor-pointer"
                >
                  {loadingMore ? "लोड हो रहा है..." : "और उत्पाद देखें"}
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-8 sm:py-12 bg-gray-50 rounded-lg">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-12 w-12 sm:h-16 sm:w-16 mx-auto text-gray-400 mb-3 sm:mb-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <p className="text-gray-500 text-base sm:text-lg">इस श्रेणी में कोई उत्पाद नहीं मिला।</p>
            <p className="text-gray-400 mt-1 sm:mt-2 text-sm sm:text-base">
              कृपया बाद में पुनः प्रयास करें या किसी अन्य श्रेणी को देखें।
            </p>
          </div>
        )}

        {/* Product Popup */}
        <ProductPopup
          product={selectedProduct}
          isOpen={isPopupOpen}
          onClose={handleClosePopup}
        />
      </div>
    </>
  );
};

export default AllCategories;
