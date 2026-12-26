import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getCountFromServer,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  setDoc,
  startAfter,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { db } from '../Firebase';
import { invalidateSiteMediaCache, useSiteMedia } from '../context/siteMediaStore';
import SEO from '../Component/SEO';
import MediaUploader from '../Component/MediaUploader';
import OptimizedImage from '../Component/OptimizedImage';
import OptimizedVideo from '../Component/OptimizedVideo';
import {
  ALL_ADMIN_CATEGORIES,
  EXTRA_CATEGORIES,
  HOME_CATEGORIES,
  PRODUCT_ITEM_CATEGORIES,
  getCategoryDisplayLabel,
} from '../config/categoriesConfig';
import {
  FiPackage,
  FiFileText,
  FiPlus,
  FiEdit,
  FiTrash2,
  FiSearch,
  FiX,
  FiStar,
  FiGrid,
  FiTrendingUp,
  FiExternalLink,
  FiImage,
  FiMenu,
  FiLayers,
  FiLogOut,
} from 'react-icons/fi';

const PRODUCT_PAGE_SIZE = 25;
const BLOG_PAGE_SIZE = 20;

function buildProductSearchKeywords(prod) {
  const raw = [
    prod.name || '',
    prod.category || '',
    prod.product_category || '',
    prod.description || '',
  ]
    .join(' ')
    .toLowerCase();

  const tokens = raw
    .split(/[\s,./()\-_|:;]+/)
    .map((t) => t.trim())
    .filter((t) => t.length >= 2);

  return Array.from(new Set(tokens)).slice(0, 40);
}

const initialProductState = {
  name: '',
  price: '',
  unit: 'पीस',
  category: '',
  product_category: '',
  description: '',
  isBestSeller: false,
  isNewArrival: true,
  imageUrls: [],
  thumbnailUrls: [],
  videoUrl: '',
  videoPosterUrl: '',
};

const initialBlogState = {
  title: '',
  author: 'आदित्यम् टीम',
  category: 'चुनाव',
  readTime: '4 min read',
  image: '',
  description: '',
  content: '',
  tags: 'चुनाव, प्रचार, बैनर',
};

/**
 * Shared Product Form Fields used by both Add Product view and Edit Product Modal.
 */
const ProductFormFields = ({ data, onChange, onToast }) => {
  const imageUrls = data.imageUrls || [];
  const thumbnailUrls = data.thumbnailUrls || [];

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Name */}
        <div>
          <label className="block text-xs font-black text-[#0A2D62] mb-1.5">
            उत्पाद का नाम <span className="text-[#FF5A00]">*</span>
          </label>
          <input
            type="text"
            placeholder="उदाहरण: बीजेपी पार्टी झंडा (3x2 फीट)"
            value={data.name || ''}
            onChange={(e) => onChange({ ...data, name: e.target.value })}
            className="w-full bg-[#FAFAFA] border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-semibold focus:outline-none focus:border-[#FF5A00] focus:bg-white transition"
          />
        </div>

        {/* Website Category (Homepage Category) */}
        <div>
          <label className="block text-xs font-black text-[#0A2D62] mb-1.5">
            वेबसाइट श्रेणी (कहाँ दिखेगा) <span className="text-[#FF5A00]">*</span>
          </label>
          <select
            value={data.category || ''}
            onChange={(e) => onChange({ ...data, category: e.target.value })}
            className="w-full bg-[#FAFAFA] border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-semibold focus:outline-none focus:border-[#FF5A00] focus:bg-white transition cursor-pointer"
          >
            <option value="">वेबसाइट श्रेणी चुनें</option>
            <optgroup label="होमपेज मुख्य श्रेणियाँ (Homepage Categories)">
              {HOME_CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.firebaseValue}>
                  {cat.adminLabel}
                </option>
              ))}
            </optgroup>
            <optgroup label="अतिरिक्त / क्षेत्रीय श्रेणियाँ">
              {EXTRA_CATEGORIES.map((cat) => (
                <option key={cat.firebaseValue} value={cat.firebaseValue}>
                  {cat.adminLabel}
                </option>
              ))}
            </optgroup>
          </select>
        </div>

        {/* Product Item Category */}
        <div>
          <label className="block text-xs font-black text-[#0A2D62] mb-1.5">
            सामग्री प्रकार (Product Type)
          </label>
          <select
            value={data.product_category || ''}
            onChange={(e) => onChange({ ...data, product_category: e.target.value })}
            className="w-full bg-[#FAFAFA] border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-semibold focus:outline-none focus:border-[#FF5A00] focus:bg-white transition cursor-pointer"
          >
            <option value="">सामग्री प्रकार चुनें (जैसे झंडा, टोपी...)</option>
            {PRODUCT_ITEM_CATEGORIES.map((pCat) => (
              <option key={pCat} value={pCat}>
                {pCat}
              </option>
            ))}
          </select>
        </div>

        {/* Unit */}
        <div>
          <label className="block text-xs font-black text-[#0A2D62] mb-1.5">
            इकाई (Unit)
          </label>
          <select
            value={data.unit || 'पीस'}
            onChange={(e) => onChange({ ...data, unit: e.target.value })}
            className="w-full bg-[#FAFAFA] border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-semibold focus:outline-none focus:border-[#FF5A00] focus:bg-white transition cursor-pointer"
          >
            <option value="पीस">/ पीस</option>
            <option value="मीटर">/ मीटर</option>
            <option value="पैकेट">/ पैकेट</option>
            <option value="दर्जन">/ दर्जन</option>
            <option value="किट">/ किट</option>
          </select>
        </div>
      </div>

      {/* Description */}
      <div>
        <label className="block text-xs font-black text-[#0A2D62] mb-1.5">
          विवरण (Description)
        </label>
        <textarea
          rows={2}
          placeholder="उत्पाद की विशेषताएं और सामग्री विवरण लिखें..."
          value={data.description || ''}
          onChange={(e) => onChange({ ...data, description: e.target.value })}
          className="w-full bg-[#FAFAFA] border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-semibold focus:outline-none focus:border-[#FF5A00] focus:bg-white transition resize-none"
        />
      </div>

      {/* Visibility & Placement Controls */}
      <div className="bg-orange-50/50 p-4 rounded-2xl border border-orange-100 space-y-3">
        <div className="flex flex-wrap gap-6">
          <label className="flex items-center gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={Boolean(data.isBestSeller)}
              onChange={(e) => onChange({ ...data, isBestSeller: e.target.checked })}
              className="w-4 h-4 text-[#FF5A00] rounded focus:ring-orange-300 cursor-pointer"
            />
            <span className="text-xs font-extrabold text-[#0A2D62]">
              ★ बेस्ट सेलर में दिखाएं
            </span>
          </label>

          <label className="flex items-center gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={Boolean(data.isNewArrival)}
              onChange={(e) => onChange({ ...data, isNewArrival: e.target.checked })}
              className="w-4 h-4 text-[#118C4F] rounded focus:ring-green-300 cursor-pointer"
            />
            <span className="text-xs font-extrabold text-[#0A2D62]">
              ⚡ न्यू अराइवल (New Arrival) में दिखाएं
            </span>
          </label>
        </div>

        <p className="text-[11px] font-bold text-gray-600">
          प्रदर्शन स्थान:{' '}
          <span className="text-[#0A2D62]">
            {data.category ? getCategoryDisplayLabel(data.category) : 'कोई श्रेणी चयनित नहीं'}
          </span>
          {data.product_category ? ` • प्रकार: ${data.product_category}` : ''}
          {data.isNewArrival ? ' • न्यू अराइवल' : ''}
          {data.isBestSeller ? ' • बेस्ट सेलर' : ''}
        </p>
      </div>

      {/* Product & Gallery Image Uploader */}
      <div>
        <label className="block text-xs font-black text-[#0A2D62] mb-1.5">
          उत्पाद व गैलरी छवियाँ (Product &amp; Gallery Images) <span className="text-[#FF5A00]">*</span>
        </label>
        <MediaUploader
          context="product"
          acceptType="image"
          multiple={true}
          label="उत्पाद छवियाँ चुनें या ड्रैग करें (स्वतः WebP अनुकूलन)"
          onError={(msg) => onToast(msg, true)}
          onUploadComplete={(results) => {
            const urls = results.map((r) => r.secureUrl);
            const thumbs = results.map((r) => r.thumbnailUrl);
            onChange({
              ...data,
              imageUrls: [...imageUrls, ...urls],
              thumbnailUrls: [...thumbnailUrls, ...thumbs],
            });
            onToast(`${urls.length} अनुकूलित इमेज सफलतापूर्वक अपलोड हुई`);
          }}
        />

        {imageUrls.length > 0 && (
          <div className="mt-3">
            <span className="text-xs font-bold text-gray-600 block mb-2">
              अपलोड की गई छवियाँ ({imageUrls.length}):
            </span>
            <div className="flex flex-wrap gap-3">
              {imageUrls.map((url, idx) => (
                <div
                  key={idx}
                  className="relative rounded-xl overflow-hidden border border-gray-200 shadow-sm w-20 h-20 bg-gray-50"
                >
                  <OptimizedImage
                    src={url}
                    variant="adminPreview"
                    alt={`Preview ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const updated = imageUrls.filter((_, i) => i !== idx);
                      const updatedThumbs = thumbnailUrls.filter((_, i) => i !== idx);
                      onChange({
                        ...data,
                        imageUrls: updated,
                        thumbnailUrls: updatedThumbs,
                      });
                    }}
                    className="absolute top-1 right-1 bg-red-600 text-white rounded-full p-1 shadow hover:bg-red-700 transition"
                    title="छवि हटाएं"
                  >
                    <FiX size={12} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Optional Product Video */}
      <div>
        <label className="block text-xs font-black text-[#0A2D62] mb-1.5">
          उत्पाद वीडियो (वैकल्पिक • 720p H.264 ऑप्टिमाइज़्ड डिलीवरी)
        </label>
        <MediaUploader
          context="promotional"
          acceptType="video"
          multiple={false}
          label="उत्पाद वीडियो अपलोड करें (MP4 / WebM / MOV)"
          onError={(msg) => onToast(msg, true)}
          onUploadComplete={(results) => {
            const res = results[0];
            if (!res) return;
            onChange({
              ...data,
              videoUrl: res.secureUrl,
              videoPosterUrl: res.thumbnailUrl,
            });
            onToast('उत्पाद वीडियो अपलोड पूर्ण!');
          }}
        />

        {data.videoUrl && (
          <div className="mt-3 max-w-xs">
            <OptimizedVideo
              src={data.videoUrl}
              poster={data.videoPosterUrl}
              title="Product video preview"
              className="w-full rounded-xl border border-gray-200 aspect-video bg-black"
            />
            <button
              type="button"
              onClick={() => onChange({ ...data, videoUrl: '', videoPosterUrl: '' })}
              className="mt-1 text-xs font-bold text-red-600 hover:underline"
            >
              वीडियो हटाएं
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

/**
 * Shared Blog Form Fields used by both Write Blog view and Edit Blog Modal.
 */
const BlogFormFields = ({ data, onChange, onToast }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    <div className="md:col-span-2">
      <label className="block text-xs font-black text-[#0A2D62] mb-1.5">
        ब्लॉग शीर्षक (Blog Title) <span className="text-[#FF5A00]">*</span>
      </label>
      <input
        type="text"
        placeholder="उदाहरण: चुनाव प्रचार सामग्री क्यों जरूरी है?"
        value={data.title || ''}
        onChange={(e) => onChange({ ...data, title: e.target.value })}
        className="w-full bg-[#FAFAFA] border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-semibold focus:outline-none focus:border-[#FF5A00]"
      />
    </div>

    <div>
      <label className="block text-xs font-black text-[#0A2D62] mb-1.5">लेखक (Author)</label>
      <input
        type="text"
        value={data.author || ''}
        onChange={(e) => onChange({ ...data, author: e.target.value })}
        className="w-full bg-[#FAFAFA] border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-semibold"
      />
    </div>

    <div>
      <label className="block text-xs font-black text-[#0A2D62] mb-1.5">श्रेणी</label>
      <input
        type="text"
        value={data.category || ''}
        onChange={(e) => onChange({ ...data, category: e.target.value })}
        className="w-full bg-[#FAFAFA] border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-semibold"
      />
    </div>

    <div className="md:col-span-2">
      <label className="block text-xs font-black text-[#0A2D62] mb-1.5">ब्लॉग कवर इमेज</label>
      <MediaUploader
        context="blog"
        acceptType="image"
        multiple={false}
        label="ब्लॉग कवर इमेज अपलोड करें (WebP अनुकूलन)"
        onError={(msg) => onToast(msg, true)}
        onUploadComplete={(results) => {
          const res = results[0];
          if (!res) return;
          onChange({ ...data, image: res.secureUrl });
          onToast('ब्लॉग कवर इमेज अपलोड पूर्ण!');
        }}
      />
      {data.image && (
        <div className="mt-3 flex items-center gap-3">
          <OptimizedImage
            src={data.image}
            variant="adminPreview"
            alt="Blog preview"
            className="w-20 h-16 object-cover rounded-xl border"
          />
          <button
            type="button"
            onClick={() => onChange({ ...data, image: '' })}
            className="text-xs font-bold text-red-600 hover:underline"
          >
            कवर इमेज हटाएं
          </button>
        </div>
      )}
    </div>

    <div className="md:col-span-2">
      <label className="block text-xs font-black text-[#0A2D62] mb-1.5">
        संक्षिप्त विवरण (Short Description)
      </label>
      <input
        type="text"
        placeholder="संक्षिप्त विवरण..."
        value={data.description || ''}
        onChange={(e) => onChange({ ...data, description: e.target.value })}
        className="w-full bg-[#FAFAFA] border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-semibold"
      />
    </div>

    <div className="md:col-span-2">
      <label className="block text-xs font-black text-[#0A2D62] mb-1.5">
        मुख्य लेख (Full Content) <span className="text-[#FF5A00]">*</span>
      </label>
      <textarea
        rows={6}
        placeholder="यहाँ अपना ब्लॉग लेख विस्तार से लिखें..."
        value={data.content || ''}
        onChange={(e) => onChange({ ...data, content: e.target.value })}
        className="w-full bg-[#FAFAFA] border border-gray-200 rounded-xl px-4 py-3 text-sm font-medium focus:outline-none focus:border-[#FF5A00]"
      />
    </div>
  </div>
);

const AdminPanel = ({ user, onLogout }) => {
  const { refreshSiteMedia } = useSiteMedia();
  const [activeSection, setActiveSection] = useState('products'); // 'overview' | 'products' | 'add-product' | 'blogs' | 'add-blog' | 'media'
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Server-side paginated product state (25 per page)
  const [products, setProducts] = useState([]);
  const [productsLoading, setProductsLoading] = useState(true);
  const [productPageIndex, setProductPageIndex] = useState(0);
  const [hasNextProductPage, setHasNextProductPage] = useState(false);
  const productCursorsRef = useRef([null]);

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedProductCategory, setSelectedProductCategory] = useState('all');
  const [productSort, setProductSort] = useState('newest'); // 'newest' | 'name'
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  // Server-side paginated blog state (20 per page)
  const [blogs, setBlogs] = useState([]);
  const [blogsLoading, setBlogsLoading] = useState(true);
  const [blogPageIndex, setBlogPageIndex] = useState(0);
  const [hasNextBlogPage, setHasNextBlogPage] = useState(false);
  const blogCursorsRef = useRef([null]);
  const [blogSearchQuery, setBlogSearchQuery] = useState('');

  // Aggregate counts via getCountFromServer (zero full-collection downloads)
  const [stats, setStats] = useState({
    totalProducts: 0,
    bestSellerCount: 0,
    newArrivalCount: 0,
    totalBlogs: 0,
  });
  const [categoryCounts, setCategoryCounts] = useState({});

  const [editingProduct, setEditingProduct] = useState(null);
  const [editingBlog, setEditingBlog] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState({ show: false, id: null, type: null });

  const [newProduct, setNewProduct] = useState(initialProductState);
  const [newBlog, setNewBlog] = useState(initialBlogState);

  const [siteMedia, setSiteMedia] = useState({
    heroDesktopUrl: '',
    heroMobileUrl: '',
    promotionalImageUrl: '',
    promotionalVideoUrl: '',
    promotionalVideoPosterUrl: '',
    categoryImages: {},
  });
  const [selectedMediaCategory, setSelectedMediaCategory] = useState(HOME_CATEGORIES[0].firebaseValue);

  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);
  const [savingMedia, setSavingMedia] = useState(false);

  const showToast = useCallback((msg, isError = false) => {
    if (isError) {
      setError(msg);
      setTimeout(() => setError(null), 5000);
    } else {
      setSuccessMessage(msg);
      setTimeout(() => setSuccessMessage(null), 4000);
    }
  }, []);

  // Debounce product search query
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery.trim().toLowerCase());
    }, 350);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Fetch aggregate dashboard counts without downloading documents
  const fetchStats = useCallback(async () => {
    try {
      const prodCol = collection(db, 'products');
      const blogCol = collection(db, 'blogs');
      const [totalSnap, bestSnap, newSnap, blogSnap] = await Promise.all([
        getCountFromServer(prodCol),
        getCountFromServer(query(prodCol, where('isBestSeller', '==', true))),
        getCountFromServer(query(prodCol, where('isNewArrival', '==', true))),
        getCountFromServer(blogCol),
      ]);
      setStats({
        totalProducts: totalSnap.data().count,
        bestSellerCount: bestSnap.data().count,
        newArrivalCount: newSnap.data().count,
        totalBlogs: blogSnap.data().count,
      });
    } catch {
      // Non-fatal stats error
    }
  }, []);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  // Fetch category counts only when Overview is opened
  useEffect(() => {
    if (activeSection !== 'overview') return;
    let active = true;
    async function loadCatCounts() {
      try {
        const prodCol = collection(db, 'products');
        const entries = await Promise.all(
          ALL_ADMIN_CATEGORIES.map(async (cat) => {
            const snap = await getCountFromServer(
              query(prodCol, where('category', '==', cat.firebaseValue))
            );
            return [cat.firebaseValue, snap.data().count];
          })
        );
        if (active) {
          setCategoryCounts(Object.fromEntries(entries));
        }
      } catch {
        // Non-fatal count error
      }
    }
    loadCatCounts();
    return () => {
      active = false;
    };
  }, [activeSection]);

  // Fetch current page of products from Firestore (limit 25 + cursor)
  const fetchProductsPage = useCallback(
    async (targetPageIndex = 0) => {
      setProductsLoading(true);
      try {
        const prodCol = collection(db, 'products');
        const cursorDoc = productCursorsRef.current[targetPageIndex] || null;

        const buildParts = (useOrder) => {
          const parts = [];
          if (selectedCategory !== 'all') {
            parts.push(where('category', '==', selectedCategory));
          }
          if (selectedProductCategory !== 'all') {
            parts.push(where('product_category', '==', selectedProductCategory));
          }
          if (debouncedSearch) {
            const token = debouncedSearch.split(/\s+/)[0];
            parts.push(where('searchKeywords', 'array-contains', token));
          }
          if (useOrder) {
            if (productSort === 'name') {
              parts.push(orderBy('name', 'asc'));
            } else {
              parts.push(orderBy('createdAt', 'desc'));
            }
          }
          if (cursorDoc) {
            parts.push(startAfter(cursorDoc));
          }
          parts.push(limit(PRODUCT_PAGE_SIZE + 1)); // +1 probe for accurate Next button
          return parts;
        };

        let snap;
        try {
          snap = await getDocs(query(prodCol, ...buildParts(true)));
        } catch (err) {
          if (err?.code === 'failed-precondition') {
            snap = await getDocs(query(prodCol, ...buildParts(false)));
          } else {
            throw err;
          }
        }

        const docs = snap.docs;
        const hasMore = docs.length > PRODUCT_PAGE_SIZE;
        const pageDocs = hasMore ? docs.slice(0, PRODUCT_PAGE_SIZE) : docs;

        productCursorsRef.current[targetPageIndex + 1] =
          pageDocs.length > 0 ? pageDocs[pageDocs.length - 1] : null;

        setProducts(pageDocs.map((d) => ({ id: d.id, ...d.data() })));
        setProductPageIndex(targetPageIndex);
        setHasNextProductPage(hasMore);
      } catch (err) {
        showToast(`उत्पाद लोड करने में त्रुटि: ${err.message}`, true);
      } finally {
        setProductsLoading(false);
      }
    },
    [selectedCategory, selectedProductCategory, debouncedSearch, productSort, showToast]
  );

  useEffect(() => {
    productCursorsRef.current = [null];
    fetchProductsPage(0);
  }, [fetchProductsPage]);

  // Fetch current page of blogs from Firestore (limit 20 + cursor)
  const fetchBlogsPage = useCallback(
    async (targetPageIndex = 0) => {
      setBlogsLoading(true);
      try {
        const blogCol = collection(db, 'blogs');
        const cursorDoc = blogCursorsRef.current[targetPageIndex] || null;
        const buildParts = (useOrder) => {
          const parts = [];
          if (useOrder) parts.push(orderBy('createdAt', 'desc'));
          if (cursorDoc) parts.push(startAfter(cursorDoc));
          parts.push(limit(BLOG_PAGE_SIZE + 1));
          return parts;
        };

        let snap;
        try {
          snap = await getDocs(query(blogCol, ...buildParts(true)));
        } catch (err) {
          if (err?.code === 'failed-precondition') {
            snap = await getDocs(query(blogCol, ...buildParts(false)));
          } else {
            throw err;
          }
        }

        const docs = snap.docs;
        const hasMore = docs.length > BLOG_PAGE_SIZE;
        const pageDocs = hasMore ? docs.slice(0, BLOG_PAGE_SIZE) : docs;

        blogCursorsRef.current[targetPageIndex + 1] =
          pageDocs.length > 0 ? pageDocs[pageDocs.length - 1] : null;

        setBlogs(pageDocs.map((d) => ({ id: d.id, ...d.data() })));
        setBlogPageIndex(targetPageIndex);
        setHasNextBlogPage(hasMore);
      } catch (err) {
        showToast(`ब्लॉग लोड करने में त्रुटि: ${err.message}`, true);
      } finally {
        setBlogsLoading(false);
      }
    },
    [showToast]
  );

  useEffect(() => {
    blogCursorsRef.current = [null];
    fetchBlogsPage(0);
  }, [fetchBlogsPage]);

  // Fetch live Site Media directly for Admin editing (bypasses public cache)
  useEffect(() => {
    getDoc(doc(db, 'site_media', 'homepage'))
      .then((snap) => {
        if (snap.exists()) {
          const data = snap.data();
          setSiteMedia((prev) => ({
            ...prev,
            ...data,
            categoryImages: data.categoryImages || {},
          }));
        }
      })
      .catch(() => {});
  }, []);

  // Client-side filter on the current 20-blog page for search box
  const filteredBlogs = blogs.filter((b) => {
    if (!blogSearchQuery.trim()) return true;
    const q = blogSearchQuery.toLowerCase();
    return (
      (b.title && b.title.toLowerCase().includes(q)) ||
      (b.category && b.category.toLowerCase().includes(q)) ||
      (b.author && b.author.toLowerCase().includes(q))
    );
  });

  const saveSiteMedia = async (updatedMedia) => {
    setSavingMedia(true);
    try {
      await setDoc(doc(db, 'site_media', 'homepage'), updatedMedia, { merge: true });
      invalidateSiteMediaCache();
      await refreshSiteMedia();
      showToast('मीडिया सेटिंग्स सफलतापूर्वक सहेजी गईं!');
    } catch (err) {
      showToast(`मीडिया सहेजने में त्रुटि: ${err.message}`, true);
    } finally {
      setSavingMedia(false);
    }
  };

  const autoAssignProductCategories = async () => {
    try {
      const assignableCats = PRODUCT_ITEM_CATEGORIES.filter((c) => c !== 'अन्य');
      const batch = writeBatch(db);
      let updatedCount = 0;

      products.forEach((prod, i) => {
        if (!prod.product_category) {
          const assignedCategory = assignableCats[i % assignableCats.length];
          batch.update(doc(db, 'products', prod.id), { product_category: assignedCategory });
          updatedCount++;
        }
      });

      if (updatedCount > 0) {
        await batch.commit();
        await fetchProductsPage(productPageIndex);
        showToast(`${updatedCount} उत्पादों में 'सामग्री प्रकार' बैच अपडेट की गई!`);
      } else {
        showToast('वर्तमान पेज के सभी उत्पादों में पहले से सामग्री प्रकार उपलब्ध है!');
      }
    } catch (err) {
      showToast(`ऑटो-असाइन त्रुटि: ${err.message}`, true);
    }
  };

  // Product CRUD
  const addProduct = async () => {
    if (!newProduct.category) {
      showToast('कृपया उत्पाद की वेबसाइट श्रेणी चुनें', true);
      return;
    }
    if (newProduct.imageUrls.length === 0) {
      showToast('कृपया कम से कम एक उत्पाद छवि जोड़ें', true);
      return;
    }
    try {
      const finalName = newProduct.name || `${getCategoryDisplayLabel(newProduct.category)} सामग्री`;
      const payload = {
        ...newProduct,
        name: finalName,
        searchKeywords: buildProductSearchKeywords({ ...newProduct, name: finalName }),
        createdAt: new Date(),
      };
      await addDoc(collection(db, 'products'), payload);
      setNewProduct(initialProductState);
      showToast('नया उत्पाद सफलतापूर्वक जोड़ा गया!');
      productCursorsRef.current = [null];
      await Promise.all([fetchProductsPage(0), fetchStats()]);
      setActiveSection('products');
    } catch (err) {
      showToast(`उत्पाद जोड़ने में त्रुटि: ${err.message}`, true);
    }
  };

  const updateProduct = async () => {
    if (!editingProduct) return;
    if (!editingProduct.category) {
      showToast('कृपया उत्पाद की वेबसाइट श्रेणी चुनें', true);
      return;
    }
    try {
      const { id, ...payload } = editingProduct;
      const updatedPayload = {
        ...payload,
        searchKeywords: buildProductSearchKeywords(payload),
        createdAt: payload.createdAt || new Date(),
      };
      await updateDoc(doc(db, 'products', id), updatedPayload);
      setEditingProduct(null);
      showToast('उत्पाद सफलतापूर्वक अपडेट हो गया!');
      await Promise.all([fetchProductsPage(productPageIndex), fetchStats()]);
    } catch (err) {
      showToast(`उत्पाद अपडेट में त्रुटि: ${err.message}`, true);
    }
  };

  const toggleProductFlag = async (product, flagName) => {
    try {
      const nextVal = !product[flagName];
      await updateDoc(doc(db, 'products', product.id), {
        [flagName]: nextVal,
      });
      setProducts((prev) =>
        prev.map((p) => (p.id === product.id ? { ...p, [flagName]: nextVal } : p))
      );
      await fetchStats();
      showToast(
        `उत्पाद का ${flagName === 'isBestSeller' ? 'बेस्ट सेलर' : 'न्यू अराइवल'} स्टेटस अपडेट किया गया`
      );
    } catch (err) {
      showToast(`अपडेट त्रुटि: ${err.message}`, true);
    }
  };

  const deleteProduct = async (id) => {
    try {
      await deleteDoc(doc(db, 'products', id));
      setDeleteConfirm({ show: false, id: null, type: null });
      showToast('उत्पाद सफलता से हटा दिया गया');
      await Promise.all([fetchProductsPage(productPageIndex), fetchStats()]);
    } catch (err) {
      showToast(`हटाने में त्रुटि: ${err.message}`, true);
    }
  };

  // Blog CRUD
  const addBlog = async () => {
    if (!newBlog.title || !newBlog.content) {
      showToast('कृपया ब्लॉग शीर्षक और सामग्री भरें', true);
      return;
    }
    try {
      const tagsArray =
        typeof newBlog.tags === 'string'
          ? newBlog.tags.split(',').map((t) => t.trim())
          : newBlog.tags;

      await addDoc(collection(db, 'blogs'), {
        ...newBlog,
        tags: tagsArray,
        date: new Date().toLocaleDateString('hi-IN', { day: 'numeric', month: 'long' }),
        createdAt: new Date(),
      });
      setNewBlog(initialBlogState);
      showToast('नया ब्लॉग सफलतापूर्वक प्रकाशित हुआ!');
      blogCursorsRef.current = [null];
      await Promise.all([fetchBlogsPage(0), fetchStats()]);
      setActiveSection('blogs');
    } catch (err) {
      showToast(`ब्लॉग जोड़ने में त्रुटि: ${err.message}`, true);
    }
  };

  const updateBlog = async () => {
    if (!editingBlog) return;
    try {
      const { id, ...rest } = editingBlog;
      const tagsArray =
        typeof rest.tags === 'string' ? rest.tags.split(',').map((t) => t.trim()) : rest.tags;
      await updateDoc(doc(db, 'blogs', id), {
        ...rest,
        tags: tagsArray,
      });
      setEditingBlog(null);
      showToast('ब्लॉग अपडेट हो गया!');
      await fetchBlogsPage(blogPageIndex);
    } catch (err) {
      showToast(`ब्लॉग अपडेट में त्रुटि: ${err.message}`, true);
    }
  };

  const deleteBlog = async (id) => {
    try {
      await deleteDoc(doc(db, 'blogs', id));
      setDeleteConfirm({ show: false, id: null, type: null });
      showToast('ब्लॉग हटा दिया गया');
      await Promise.all([fetchBlogsPage(blogPageIndex), fetchStats()]);
    } catch (err) {
      showToast(`ब्लॉग हटाने में त्रुटि: ${err.message}`, true);
    }
  };

  const sidebarItems = [
    { id: 'overview', label: 'डैशबोर्ड ओवरव्यू', icon: <FiGrid size={17} /> },
    { id: 'products', label: 'उत्पाद सूची', icon: <FiPackage size={17} />, count: stats.totalProducts },
    { id: 'add-product', label: 'नया उत्पाद जोड़ें', icon: <FiPlus size={17} /> },
    { id: 'blogs', label: 'ब्लॉग सूची', icon: <FiFileText size={17} />, count: stats.totalBlogs },
    { id: 'add-blog', label: 'नया ब्लॉग लिखें', icon: <FiEdit size={17} /> },
    { id: 'media', label: 'मीडिया व बैनर', icon: <FiImage size={17} /> },
  ];

  const switchSection = (id) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <SEO
        noindex={true}
        title="एडमिन कंट्रोल पैनल | चुनाव प्रचार सामग्री"
        description="वेबसाइट कंट्रोल पैनल"
      />

      <div className="min-h-screen bg-[#F4F6F9] font-sans">
        {/* Top Header */}
        <header className="bg-[#0A2D62] text-white border-b-4 border-[#FF5A00] shadow-md sticky top-0 z-40">
          <div className="max-w-7xl mx-auto px-4 py-3.5 flex justify-between items-center gap-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white"
                aria-label="Toggle Admin Menu"
              >
                <FiMenu size={20} />
              </button>
              <div className="w-9 h-9 bg-[#FF5A00] rounded-xl flex items-center justify-center text-white font-black text-lg shadow shrink-0">
                अ
              </div>
              <div>
                <h1 className="text-base sm:text-xl font-black tracking-tight">
                  चुनाव प्रचार सामग्री — एडमिन पैनल
                </h1>
                <p className="text-[11px] text-orange-200 font-medium hidden sm:block">
                  आसान साइडबार प्रबंधन • सूची-वार संपादन
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <a
                href="/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-white text-xs font-bold px-3 py-2 rounded-lg transition"
              >
                <FiExternalLink size={14} />
                <span className="hidden sm:inline">वेबसाइट देखें</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  setNewProduct(initialProductState);
                  switchSection('add-product');
                }}
                className="flex items-center gap-1.5 bg-[#FF5A00] hover:bg-[#FF7043] text-white text-xs font-extrabold px-3.5 py-2 rounded-lg shadow transition"
              >
                <FiPlus size={15} />
                <span>नया उत्पाद</span>
              </button>

              {onLogout && (
                <button
                  type="button"
                  onClick={onLogout}
                  title={user?.email ? `लॉग आउट (${user.email})` : 'लॉग आउट'}
                  className="flex items-center gap-1.5 bg-red-500/90 hover:bg-red-600 text-white text-xs font-extrabold px-3 py-2 rounded-lg shadow transition cursor-pointer"
                >
                  <FiLogOut size={14} />
                  <span className="hidden sm:inline">लॉग आउट</span>
                </button>
              )}
            </div>
          </div>
        </header>

        {/* Floating Toasts */}
        {error && (
          <div className="max-w-7xl mx-auto px-4 mt-4">
            <div className="bg-red-500 text-white p-3.5 rounded-xl shadow-md flex justify-between items-center">
              <span className="font-semibold text-sm">⚠️ {error}</span>
              <button onClick={() => setError(null)}>
                <FiX size={18} />
              </button>
            </div>
          </div>
        )}

        {successMessage && (
          <div className="max-w-7xl mx-auto px-4 mt-4">
            <div className="bg-[#118C4F] text-white p-3.5 rounded-xl shadow-md flex justify-between items-center">
              <span className="font-semibold text-sm">✅ {successMessage}</span>
              <button onClick={() => setSuccessMessage(null)}>
                <FiX size={18} />
              </button>
            </div>
          </div>
        )}

        {/* Main Sidebar + Right Content Layout */}
        <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col lg:flex-row gap-6 items-start">
          {/* LEFT SIDEBAR */}
          <aside
            className={`w-full lg:w-68 shrink-0 bg-white rounded-3xl border border-gray-200/80 shadow-sm p-4 lg:sticky lg:top-24 ${
              mobileMenuOpen ? 'block' : 'hidden lg:block'
            }`}
          >
            <div className="px-3 pb-3 mb-3 border-b border-gray-100">
              <span className="text-[11px] font-black uppercase tracking-wider text-gray-400">
                प्रबंधन विकल्प
              </span>
            </div>

            <nav className="space-y-1.5">
              {sidebarItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => switchSection(item.id)}
                    className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-xs sm:text-sm font-extrabold transition cursor-pointer ${
                      isActive
                        ? 'bg-[#0A2D62] text-white shadow-sm'
                        : 'text-gray-700 hover:bg-orange-50 hover:text-[#FF5A00]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <span className={isActive ? 'text-[#FF5A00]' : 'text-gray-400'}>
                        {item.icon}
                      </span>
                      <span>{item.label}</span>
                    </span>
                    {typeof item.count === 'number' && (
                      <span
                        className={`text-[11px] font-black px-2 py-0.5 rounded-full ${
                          isActive
                            ? 'bg-white/20 text-white'
                            : 'bg-gray-100 text-gray-600'
                        }`}
                      >
                        {item.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Quick Stats Summary in Sidebar */}
            <div className="mt-6 pt-4 border-t border-gray-100 grid grid-cols-2 gap-2.5">
              <div className="bg-orange-50/80 rounded-2xl p-3 text-center">
                <span className="block text-lg font-black text-[#FF5A00]">{stats.bestSellerCount}</span>
                <span className="block text-[10px] font-bold text-gray-600">बेस्ट सेलर</span>
              </div>
              <div className="bg-green-50/80 rounded-2xl p-3 text-center">
                <span className="block text-lg font-black text-[#118C4F]">{stats.newArrivalCount}</span>
                <span className="block text-[10px] font-bold text-gray-600">न्यू अराइवल</span>
              </div>
            </div>
          </aside>

          {/* Mobile Quick Section Strip */}
          <div className="flex lg:hidden w-full gap-2 overflow-x-auto pb-1">
            {sidebarItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => switchSection(item.id)}
                  className={`shrink-0 flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold transition ${
                    isActive
                      ? 'bg-[#0A2D62] text-white shadow-sm'
                      : 'bg-white text-gray-700 border border-gray-200'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                  {typeof item.count === 'number' && (
                    <span className="opacity-80">({item.count})</span>
                  )}
                </button>
              );
            })}
          </div>

          {/* RIGHT SIDE CONTENT AREA */}
          <main className="flex-1 w-full min-w-0 space-y-6">
            {/* SECTION 1: OVERVIEW */}
            {activeSection === 'overview' && (
              <div className="space-y-6">
                <div className="bg-gradient-to-r from-[#0A2D62] to-[#1E427B] text-white rounded-3xl p-6 sm:p-8 shadow-md">
                  <h2 className="text-xl sm:text-2xl font-black mb-2">नमस्ते, एडमिन! 👋</h2>
                  <p className="text-xs sm:text-sm text-gray-200 max-w-2xl leading-relaxed">
                    बाएँ साइडबार से किसी भी सेक्शन को चुनें। अब किसी भी उत्पाद या ब्लॉग को एडिट करने पर वहीं पॉपअप खुलेगा — बार-बार ऊपर स्क्रॉल करने की ज़रूरत नहीं।
                  </p>
                  <div className="flex flex-wrap gap-3 mt-5">
                    <button
                      type="button"
                      onClick={() => switchSection('add-product')}
                      className="bg-[#FF5A00] hover:bg-[#FF7043] text-white font-extrabold px-5 py-2.5 rounded-xl text-xs sm:text-sm transition shadow"
                    >
                      + नया उत्पाद जोड़ें
                    </button>
                    <button
                      type="button"
                      onClick={() => switchSection('products')}
                      className="bg-white/20 hover:bg-white/30 text-white font-extrabold px-5 py-2.5 rounded-xl text-xs sm:text-sm transition"
                    >
                      उत्पाद सूची देखें ({stats.totalProducts})
                    </button>
                  </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div
                    onClick={() => switchSection('products')}
                    className="bg-white p-4 rounded-2xl border border-gray-200/80 shadow-sm hover:shadow-md transition cursor-pointer flex items-center justify-between"
                  >
                    <div>
                      <span className="text-[11px] font-bold text-gray-500 block">कुल उत्पाद</span>
                      <span className="text-2xl font-black text-[#0A2D62] mt-1 block">
                        {stats.totalProducts}
                      </span>
                    </div>
                    <FiPackage size={22} className="text-[#0A2D62]" />
                  </div>
                  <div
                    onClick={() => switchSection('products')}
                    className="bg-white p-4 rounded-2xl border border-gray-200/80 shadow-sm hover:shadow-md transition cursor-pointer flex items-center justify-between"
                  >
                    <div>
                      <span className="text-[11px] font-bold text-gray-500 block">बेस्ट सेलर</span>
                      <span className="text-2xl font-black text-[#FF5A00] mt-1 block">
                        {stats.bestSellerCount}
                      </span>
                    </div>
                    <FiStar size={22} className="text-[#FF5A00]" />
                  </div>
                  <div
                    onClick={() => switchSection('products')}
                    className="bg-white p-4 rounded-2xl border border-gray-200/80 shadow-sm hover:shadow-md transition cursor-pointer flex items-center justify-between"
                  >
                    <div>
                      <span className="text-[11px] font-bold text-gray-500 block">न्यू अराइवल</span>
                      <span className="text-2xl font-black text-[#118C4F] mt-1 block">
                        {stats.newArrivalCount}
                      </span>
                    </div>
                    <FiTrendingUp size={22} className="text-[#118C4F]" />
                  </div>
                  <div
                    onClick={() => switchSection('blogs')}
                    className="bg-white p-4 rounded-2xl border border-gray-200/80 shadow-sm hover:shadow-md transition cursor-pointer flex items-center justify-between"
                  >
                    <div>
                      <span className="text-[11px] font-bold text-gray-500 block">कुल ब्लॉग</span>
                      <span className="text-2xl font-black text-purple-600 mt-1 block">
                        {stats.totalBlogs}
                      </span>
                    </div>
                    <FiFileText size={22} className="text-purple-600" />
                  </div>
                </div>

                {/* All Homepage + Extra Category Breakdown */}
                <div className="bg-white rounded-3xl p-6 border border-gray-200/80 shadow-xs">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-base sm:text-lg font-black text-[#0A2D62] flex items-center gap-2">
                      <FiLayers className="text-[#FF5A00]" />
                      <span>वेबसाइट श्रेणी अनुसार उत्पाद (क्लिक कर उत्पाद देखें)</span>
                    </h3>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                    {ALL_ADMIN_CATEGORIES.map((cat) => {
                      const count = categoryCounts[cat.firebaseValue] ?? '—';
                      return (
                        <button
                          key={cat.firebaseValue}
                          type="button"
                          onClick={() => {
                            setSelectedCategory(cat.firebaseValue);
                            switchSection('products');
                          }}
                          className="bg-[#F8FAFC] border border-gray-200/70 hover:border-[#FF5A00] rounded-2xl p-3 transition cursor-pointer text-center group"
                        >
                          <span className="block text-xs font-bold text-gray-700 group-hover:text-[#FF5A00] truncate">
                            {cat.adminLabel}
                          </span>
                          <span className="block text-xl font-black text-[#0A2D62] mt-1">
                            {count}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* SECTION 2: PRODUCTS LIST (Server-Side Paginated 25/page) */}
            {activeSection === 'products' && (
              <div className="bg-white rounded-3xl p-5 sm:p-6 border border-gray-200/90 shadow-sm space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-4">
                  <div>
                    <h2 className="text-xl font-black text-[#0A2D62]">
                      उत्पाद सूची (पेज {productPageIndex + 1} • {products.length} लोड / कुल {stats.totalProducts})
                    </h2>
                    <p className="text-xs text-gray-500 font-medium">
                      सर्वर-साइड पेजिनेशन (25 प्रति पेज) • प्रत्येक उत्पाद तुरंत संपादित या हटाएं
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={autoAssignProductCategories}
                      className="bg-[#0A2D62] hover:bg-[#164082] text-white text-xs font-bold px-3 py-2 rounded-xl transition"
                    >
                      ⚡ ऑटो-असाइन प्रकार
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setNewProduct(initialProductState);
                        switchSection('add-product');
                      }}
                      className="bg-[#FF5A00] hover:bg-[#FF7043] text-white text-xs font-extrabold px-4 py-2 rounded-xl transition flex items-center gap-1.5"
                    >
                      <FiPlus size={14} />
                      <span>नया उत्पाद जोड़ें</span>
                    </button>
                  </div>
                </div>

                {/* Filter & Sort Controls */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="कीवर्ड खोजें (नाम / श्रेणी)..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full bg-[#FAFAFA] border border-gray-200 rounded-xl pl-9 pr-4 py-2.5 text-xs font-semibold focus:outline-none focus:border-[#FF5A00]"
                    />
                    <FiSearch className="absolute left-3 top-3 text-gray-400" size={14} />
                  </div>

                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="bg-[#FAFAFA] border border-gray-200 rounded-xl px-3 py-2.5 text-xs font-extrabold text-[#0A2D62] cursor-pointer"
                  >
                    <option value="all">वेबसाइट श्रेणी: सभी ({stats.totalProducts})</option>
                    {ALL_ADMIN_CATEGORIES.map((cat) => (
                      <option key={cat.firebaseValue} value={cat.firebaseValue}>
                        {cat.adminLabel}
                      </option>
                    ))}
                  </select>

                  <select
                    value={selectedProductCategory}
                    onChange={(e) => setSelectedProductCategory(e.target.value)}
                    className="bg-[#FAFAFA] border border-orange-200 rounded-xl px-3 py-2.5 text-xs font-extrabold text-[#FF5A00] cursor-pointer"
                  >
                    <option value="all">सामग्री प्रकार: सभी</option>
                    {PRODUCT_ITEM_CATEGORIES.map((pCat) => (
                      <option key={pCat} value={pCat}>
                        {pCat}
                      </option>
                    ))}
                  </select>

                  <select
                    value={productSort}
                    onChange={(e) => setProductSort(e.target.value)}
                    className="bg-[#FAFAFA] border border-gray-200 rounded-xl px-3 py-2.5 text-xs font-extrabold text-gray-700 cursor-pointer"
                  >
                    <option value="newest">क्रम: नवीनतम पहले</option>
                    <option value="name">क्रम: नाम (A–Z)</option>
                  </select>
                </div>

                {/* List-wise Products */}
                {productsLoading ? (
                  <div className="py-12 text-center">
                    <div className="w-8 h-8 rounded-full border-3 border-[#0A2D62]/20 border-t-[#FF5A00] animate-spin mx-auto mb-2" />
                    <p className="text-xs font-bold text-gray-500">उत्पाद लोड हो रहे हैं...</p>
                  </div>
                ) : products.length > 0 ? (
                  <>
                    <div className="divide-y divide-gray-100 border border-gray-100 rounded-2xl overflow-hidden">
                      {products.map((prod) => {
                        const mainImg =
                          prod.imageUrls && prod.imageUrls.length > 0
                            ? prod.imageUrls[0]
                            : prod.image || '/images/optimized/bestseller_bjp_flag.webp';

                      return (
                        <div
                          key={prod.id}
                          className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-orange-50/30 transition"
                        >
                          {/* Product Info */}
                          <div className="flex items-center gap-3.5 min-w-0 flex-1">
                            <OptimizedImage
                              src={mainImg}
                              variant="adminPreview"
                              alt={prod.name || 'Product'}
                              className="w-14 h-14 object-cover rounded-xl border border-gray-200 shrink-0"
                            />
                            <div className="min-w-0 flex-1">
                              <h3 className="font-extrabold text-sm text-[#0A2D62] truncate">
                                {prod.name || 'बिना नाम का उत्पाद'}
                              </h3>
                              <p className="text-xs text-gray-500 truncate mt-0.5">
                                {prod.description || 'कोई विवरण नहीं'}
                              </p>
                              <div className="flex flex-wrap items-center gap-1.5 mt-2">
                                <span className="bg-blue-50 text-[#0A2D62] text-[10px] font-extrabold px-2 py-0.5 rounded-md border border-blue-100">
                                  {getCategoryDisplayLabel(prod.category)}
                                </span>
                                <span className="bg-orange-50 text-[#FF5A00] text-[10px] font-bold px-2 py-0.5 rounded-md border border-orange-100">
                                  {prod.product_category || 'प्रकार अनिर्दिष्ट'}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => toggleProductFlag(prod, 'isBestSeller')}
                                  className={`px-2 py-0.5 rounded text-[10px] font-bold border transition cursor-pointer ${
                                    prod.isBestSeller
                                      ? 'bg-amber-100 text-amber-800 border-amber-300'
                                      : 'bg-gray-50 text-gray-400 border-gray-200'
                                  }`}
                                >
                                  ★ बेस्ट सेलर
                                </button>
                                <button
                                  type="button"
                                  onClick={() => toggleProductFlag(prod, 'isNewArrival')}
                                  className={`px-2 py-0.5 rounded text-[10px] font-bold border transition cursor-pointer ${
                                    prod.isNewArrival
                                      ? 'bg-green-100 text-green-800 border-green-300'
                                      : 'bg-gray-50 text-gray-400 border-gray-200'
                                  }`}
                                >
                                  ⚡ नया
                                </button>
                              </div>
                            </div>
                          </div>

                          {/* Action Buttons */}
                          <div className="flex items-center gap-2 shrink-0 self-end md:self-center">
                            <button
                              type="button"
                              onClick={() => setEditingProduct({ ...prod })}
                              className="flex items-center gap-1.5 px-3 py-2 bg-blue-50 text-blue-700 hover:bg-blue-100 rounded-xl text-xs font-extrabold transition cursor-pointer"
                            >
                              <FiEdit size={14} />
                              <span>संपादित करें</span>
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                setDeleteConfirm({ show: true, id: prod.id, type: 'product' })
                              }
                              className="flex items-center gap-1.5 px-3 py-2 bg-red-50 text-red-600 hover:bg-red-100 rounded-xl text-xs font-extrabold transition cursor-pointer"
                            >
                              <FiTrash2 size={14} />
                              <span>हटाएं</span>
                            </button>
                          </div>
                        </div>
                      );
                    })}
                    </div>

                    {/* Cursor Pagination Controls */}
                    <div className="flex items-center justify-between pt-2">
                      <span className="text-xs font-bold text-gray-500">
                        पेज {productPageIndex + 1} • दिखाए गए: {products.length}
                      </span>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          disabled={productPageIndex === 0 || productsLoading}
                          onClick={() => fetchProductsPage(productPageIndex - 1)}
                          className="px-4 py-2 rounded-xl text-xs font-extrabold border border-gray-200 bg-white hover:bg-gray-50 disabled:opacity-40 cursor-pointer"
                        >
                          ← पिछला पेज
                        </button>
                        <button
                          type="button"
                          disabled={!hasNextProductPage || productsLoading}
                          onClick={() => fetchProductsPage(productPageIndex + 1)}
                          className="px-4 py-2 rounded-xl text-xs font-extrabold bg-[#0A2D62] text-white hover:bg-[#164082] disabled:opacity-40 cursor-pointer"
                        >
                          अगला पेज →
                        </button>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="text-center py-12 bg-gray-50 rounded-2xl">
                    <p className="text-gray-500 font-bold text-sm">कोई उत्पाद नहीं मिला।</p>
                    <p className="text-gray-400 text-xs mt-1">
                      दूसरा कीवर्ड या श्रेणी चुनकर देखें, या नया उत्पाद जोड़ें।
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* SECTION 3: ADD PRODUCT */}
            {activeSection === 'add-product' && (
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200/90 shadow-sm space-y-6">
                <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                  <h2 className="text-xl font-black text-[#0A2D62] flex items-center gap-2">
                    <FiPlus className="text-[#FF5A00]" />
                    <span>नया उत्पाद जोड़ें (Add New Product)</span>
                  </h2>
                  <button
                    type="button"
                    onClick={() => switchSection('products')}
                    className="text-xs font-bold text-[#0A2D62] bg-gray-100 hover:bg-gray-200 px-3 py-1.5 rounded-lg"
                  >
                    उत्पाद सूची देखें
                  </button>
                </div>

                <ProductFormFields data={newProduct} onChange={setNewProduct} onToast={showToast} />

                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={addProduct}
                    className="bg-[#FF5A00] hover:bg-[#FF7043] text-white font-extrabold text-sm px-8 py-3 rounded-xl transition shadow shadow-orange-500/20 cursor-pointer"
                  >
                    + उत्पाद जोड़ें (Save Product)
                  </button>
                  <button
                    type="button"
                    onClick={() => setNewProduct(initialProductState)}
                    className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-extrabold text-sm px-5 py-3 rounded-xl transition cursor-pointer"
                  >
                    रीसेट करें
                  </button>
                </div>
              </div>
            )}

            {/* SECTION 4: BLOGS LIST (Server-Side Paginated 20/page) */}
            {activeSection === 'blogs' && (
              <div className="bg-white rounded-3xl p-5 sm:p-6 border border-gray-200/90 shadow-sm space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-4">
                  <div>
                    <h2 className="text-xl font-black text-[#0A2D62]">
                      प्रकाशित ब्लॉग्स (पेज {blogPageIndex + 1} • कुल {stats.totalBlogs})
                    </h2>
                    <p className="text-xs text-gray-500 font-medium">
                      सर्वर-साइड पेजिनेशन (20 प्रति पेज) • तुरंत संपादित या हटाएं
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setNewBlog(initialBlogState);
                      switchSection('add-blog');
                    }}
                    className="bg-[#FF5A00] hover:bg-[#FF7043] text-white text-xs font-extrabold px-4 py-2.5 rounded-xl transition flex items-center gap-1.5 self-start sm:self-auto"
                  >
                    <FiPlus size={14} />
                    <span>नया ब्लॉग लिखें</span>
                  </button>
                </div>

                {/* Blog Search */}
                <div className="relative max-w-md">
                  <input
                    type="text"
                    placeholder="ब्लॉग शीर्षक या श्रेणी खोजें..."
                    value={blogSearchQuery}
                    onChange={(e) => setBlogSearchQuery(e.target.value)}
                    className="w-full bg-[#FAFAFA] border border-gray-200 rounded-xl pl-9 pr-4 py-2.5 text-xs font-semibold focus:outline-none focus:border-[#FF5A00]"
                  />
                  <FiSearch className="absolute left-3 top-3 text-gray-400" size={14} />
                </div>

                {/* List-wise Blogs */}
                {blogsLoading ? (
                  <div className="py-12 text-center">
                    <div className="w-8 h-8 rounded-full border-3 border-[#0A2D62]/20 border-t-[#FF5A00] animate-spin mx-auto mb-2" />
                    <p className="text-xs font-bold text-gray-500">ब्लॉग लोड हो रहे हैं...</p>
                  </div>
                ) : filteredBlogs.length > 0 ? (
                  <>
                    <div className="divide-y divide-gray-100 border border-gray-100 rounded-2xl overflow-hidden">
                      {filteredBlogs.map((b) => (
                        <div
                          key={b.id}
                          className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-orange-50/30 transition"
                        >
                          <div className="flex items-center gap-3.5 min-w-0 flex-1">
                            <OptimizedImage
                              src={b.image || '/images/optimized/blog_card_1.webp'}
                              variant="adminPreview"
                              alt={b.title}
                              className="w-16 h-16 object-cover rounded-xl border border-gray-200 shrink-0"
                            />
                          <div className="min-w-0 flex-1">
                            <span className="text-[10px] font-extrabold bg-orange-100 text-[#FF5A00] px-2 py-0.5 rounded">
                              {b.category || 'चुनाव'}
                            </span>
                            <h4 className="font-black text-sm text-[#0A2D62] mt-1 truncate">
                              {b.title}
                            </h4>
                            <span className="text-xs text-gray-400 block mt-0.5">
                              {b.date || 'हाल ही में'} • {b.author || 'लेखक'}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                          <button
                            type="button"
                            onClick={() => setEditingBlog({ ...b })}
                            className="flex items-center gap-1.5 px-3 py-2 bg-blue-50 text-blue-700 hover:bg-blue-100 rounded-xl text-xs font-extrabold transition cursor-pointer"
                          >
                            <FiEdit size={14} />
                            <span>संपादित करें</span>
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setDeleteConfirm({ show: true, id: b.id, type: 'blog' })
                            }
                            className="flex items-center gap-1.5 px-3 py-2 bg-red-50 text-red-600 hover:bg-red-100 rounded-xl text-xs font-extrabold transition cursor-pointer"
                          >
                            <FiTrash2 size={14} />
                            <span>हटाएं</span>
                          </button>
                        </div>
                      </div>
                    ))}
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <span className="text-xs font-bold text-gray-500">
                        पेज {blogPageIndex + 1} • दिखाए गए: {filteredBlogs.length}
                      </span>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          disabled={blogPageIndex === 0 || blogsLoading}
                          onClick={() => fetchBlogsPage(blogPageIndex - 1)}
                          className="px-4 py-2 rounded-xl text-xs font-extrabold border border-gray-200 bg-white hover:bg-gray-50 disabled:opacity-40 cursor-pointer"
                        >
                          ← पिछला पेज
                        </button>
                        <button
                          type="button"
                          disabled={!hasNextBlogPage || blogsLoading}
                          onClick={() => fetchBlogsPage(blogPageIndex + 1)}
                          className="px-4 py-2 rounded-xl text-xs font-extrabold bg-[#0A2D62] text-white hover:bg-[#164082] disabled:opacity-40 cursor-pointer"
                        >
                          अगला पेज →
                        </button>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="text-center py-12 bg-gray-50 rounded-2xl">
                    <p className="text-gray-500 font-bold text-sm">कोई ब्लॉग नहीं मिला।</p>
                  </div>
                )}
              </div>
            )}

            {/* SECTION 5: ADD BLOG */}
            {activeSection === 'add-blog' && (
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200/90 shadow-sm space-y-6">
                <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                  <h2 className="text-xl font-black text-[#0A2D62] flex items-center gap-2">
                    <FiEdit className="text-[#FF5A00]" />
                    <span>नया ब्लॉग लिखें (Write Blog)</span>
                  </h2>
                  <button
                    type="button"
                    onClick={() => switchSection('blogs')}
                    className="text-xs font-bold text-[#0A2D62] bg-gray-100 hover:bg-gray-200 px-3 py-1.5 rounded-lg"
                  >
                    ब्लॉग सूची देखें
                  </button>
                </div>

                <BlogFormFields data={newBlog} onChange={setNewBlog} onToast={showToast} />

                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={addBlog}
                    className="bg-[#FF5A00] hover:bg-[#FF7043] text-white font-extrabold text-sm px-8 py-3 rounded-xl transition shadow cursor-pointer"
                  >
                    + ब्लॉग प्रकाशित करें (Publish Blog)
                  </button>
                  <button
                    type="button"
                    onClick={() => setNewBlog(initialBlogState)}
                    className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-extrabold text-sm px-5 py-3 rounded-xl transition cursor-pointer"
                  >
                    रीसेट करें
                  </button>
                </div>
              </div>
            )}

            {/* SECTION 6: SITE MEDIA, BANNERS & CATEGORY OVERRIDES */}
            {activeSection === 'media' && (
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200/90 shadow-sm space-y-8">
                <div className="border-b border-gray-100 pb-4">
                  <h2 className="text-xl sm:text-2xl font-black text-[#0A2D62]">
                    वेबसाइट बैनर, श्रेणी और प्रचार मीडिया प्रबंधन
                  </h2>
                  <p className="text-xs sm:text-sm text-gray-500 mt-1">
                    यहाँ से अपलोड की गई सभी छवियाँ व वीडियो स्वतः संपीड़ित होकर Cloudinary CDN (f_auto, q_auto) पर सहेजे जाते हैं।
                  </p>
                </div>

                {/* Banner Images */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <h3 className="text-sm font-black text-[#0A2D62]">डेस्कटॉप हीरो बैनर बैकग्राउंड</h3>
                    <MediaUploader
                      context="banner"
                      acceptType="image"
                      label="डेस्कटॉप बैनर इमेज अपलोड करें"
                      onError={(msg) => showToast(msg, true)}
                      onUploadComplete={(results) => {
                        const res = results[0];
                        if (!res) return;
                        const next = { ...siteMedia, heroDesktopUrl: res.secureUrl };
                        setSiteMedia(next);
                        saveSiteMedia(next);
                      }}
                    />
                    {siteMedia.heroDesktopUrl && (
                      <div className="flex items-center gap-3">
                        <OptimizedImage
                          src={siteMedia.heroDesktopUrl}
                          variant="adminPreview"
                          alt="Desktop Banner Preview"
                          className="w-28 h-16 object-cover rounded-xl border"
                        />
                        <button
                          type="button"
                          disabled={savingMedia}
                          onClick={() => {
                            const next = { ...siteMedia, heroDesktopUrl: '' };
                            setSiteMedia(next);
                            saveSiteMedia(next);
                          }}
                          className="text-xs font-bold text-red-600 hover:underline"
                        >
                          डिफ़ॉल्ट पर रीसेट करें
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-sm font-black text-[#0A2D62]">मोबाइल हीरो बैनर इमेज</h3>
                    <MediaUploader
                      context="banner"
                      acceptType="image"
                      label="मोबाइल बैनर इमेज अपलोड करें"
                      onError={(msg) => showToast(msg, true)}
                      onUploadComplete={(results) => {
                        const res = results[0];
                        if (!res) return;
                        const next = { ...siteMedia, heroMobileUrl: res.secureUrl };
                        setSiteMedia(next);
                        saveSiteMedia(next);
                      }}
                    />
                    {siteMedia.heroMobileUrl && (
                      <div className="flex items-center gap-3">
                        <OptimizedImage
                          src={siteMedia.heroMobileUrl}
                          variant="adminPreview"
                          alt="Mobile Banner Preview"
                          className="w-20 h-16 object-cover rounded-xl border"
                        />
                        <button
                          type="button"
                          disabled={savingMedia}
                          onClick={() => {
                            const next = { ...siteMedia, heroMobileUrl: '' };
                            setSiteMedia(next);
                            saveSiteMedia(next);
                          }}
                          className="text-xs font-bold text-red-600 hover:underline"
                        >
                          डिफ़ॉल्ट पर रीसेट करें
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Category Image Override (All Homepage + Extra Categories) */}
                <div className="border-t border-gray-100 pt-6 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-black text-[#0A2D62]">
                        श्रेणी आइकन / इमेज (Category Images)
                      </h3>
                      <p className="text-xs text-gray-500">
                        होमपेज की किसी भी श्रेणी के लिए कस्टम आइकन इमेज अपलोड करें
                      </p>
                    </div>
                    <select
                      value={selectedMediaCategory}
                      onChange={(e) => setSelectedMediaCategory(e.target.value)}
                      className="bg-[#FAFAFA] border border-gray-200 rounded-xl px-4 py-2 text-xs font-extrabold text-[#0A2D62]"
                    >
                      {ALL_ADMIN_CATEGORIES.map((cat) => (
                        <option key={cat.firebaseValue} value={cat.firebaseValue}>
                          {cat.adminLabel}
                        </option>
                      ))}
                    </select>
                  </div>

                  <MediaUploader
                    context="category"
                    acceptType="image"
                    label={`"${getCategoryDisplayLabel(selectedMediaCategory)}" श्रेणी इमेज अपलोड करें`}
                    onError={(msg) => showToast(msg, true)}
                    onUploadComplete={(results) => {
                      const res = results[0];
                      if (!res) return;
                      const next = {
                        ...siteMedia,
                        categoryImages: {
                          ...(siteMedia.categoryImages || {}),
                          [selectedMediaCategory]: res.secureUrl,
                        },
                      };
                      setSiteMedia(next);
                      saveSiteMedia(next);
                    }}
                  />

                  {siteMedia.categoryImages?.[selectedMediaCategory] && (
                    <div className="flex items-center gap-3">
                      <OptimizedImage
                        src={siteMedia.categoryImages[selectedMediaCategory]}
                        variant="categoryIcon"
                        alt={selectedMediaCategory}
                        className="w-16 h-16 rounded-full object-cover border"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const updatedCats = { ...(siteMedia.categoryImages || {}) };
                          delete updatedCats[selectedMediaCategory];
                          const next = { ...siteMedia, categoryImages: updatedCats };
                          setSiteMedia(next);
                          saveSiteMedia(next);
                        }}
                        className="text-xs font-bold text-red-600 hover:underline"
                      >
                        हटाएं
                      </button>
                    </div>
                  )}
                </div>

                {/* Homepage Promotional Image & Video */}
                <div className="border-t border-gray-100 pt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <h3 className="text-sm font-black text-[#0A2D62]">
                      होमपेज प्रचार इमेज (Promotional Image)
                    </h3>
                    <MediaUploader
                      context="promotional"
                      acceptType="image"
                      label="प्रचार इमेज अपलोड करें"
                      onError={(msg) => showToast(msg, true)}
                      onUploadComplete={(results) => {
                        const res = results[0];
                        if (!res) return;
                        const next = { ...siteMedia, promotionalImageUrl: res.secureUrl };
                        setSiteMedia(next);
                        saveSiteMedia(next);
                      }}
                    />
                    {siteMedia.promotionalImageUrl && (
                      <div className="flex items-center gap-3">
                        <OptimizedImage
                          src={siteMedia.promotionalImageUrl}
                          variant="adminPreview"
                          alt="Promotional Preview"
                          className="w-24 h-16 object-cover rounded-xl border"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const next = { ...siteMedia, promotionalImageUrl: '' };
                            setSiteMedia(next);
                            saveSiteMedia(next);
                          }}
                          className="text-xs font-bold text-red-600 hover:underline"
                        >
                          हटाएं
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-sm font-black text-[#0A2D62]">
                      होमपेज प्रचार वीडियो (Promotional Video)
                    </h3>
                    <MediaUploader
                      context="promotional"
                      acceptType="video"
                      label="प्रचार वीडियो अपलोड करें (MP4 / WebM / MOV)"
                      onError={(msg) => showToast(msg, true)}
                      onUploadComplete={(results) => {
                        const res = results[0];
                        if (!res) return;
                        const next = {
                          ...siteMedia,
                          promotionalVideoUrl: res.secureUrl,
                          promotionalVideoPosterUrl: res.thumbnailUrl,
                        };
                        setSiteMedia(next);
                        saveSiteMedia(next);
                      }}
                    />
                    {siteMedia.promotionalVideoUrl && (
                      <div>
                        <OptimizedVideo
                          src={siteMedia.promotionalVideoUrl}
                          poster={siteMedia.promotionalVideoPosterUrl}
                          title="Promotional video preview"
                          className="w-full max-w-xs rounded-xl border aspect-video bg-black"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const next = {
                              ...siteMedia,
                              promotionalVideoUrl: '',
                              promotionalVideoPosterUrl: '',
                            };
                            setSiteMedia(next);
                            saveSiteMedia(next);
                          }}
                          className="mt-1 text-xs font-bold text-red-600 hover:underline"
                        >
                          वीडियो हटाएं
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </main>
        </div>

        {/* EDIT PRODUCT MODAL (No Scroll Needed!) */}
        {editingProduct && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl w-full max-w-3xl max-h-[90vh] flex flex-col shadow-2xl border border-gray-100 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-[#FDFBF7]">
                <h3 className="text-lg font-black text-[#0A2D62] flex items-center gap-2">
                  <FiEdit className="text-[#FF5A00]" />
                  <span>उत्पाद संपादित करें (Edit Product)</span>
                </h3>
                <button
                  type="button"
                  onClick={() => setEditingProduct(null)}
                  className="p-2 rounded-full hover:bg-gray-200 text-gray-600 transition"
                >
                  <FiX size={20} />
                </button>
              </div>

              <div className="p-6 overflow-y-auto flex-1">
                <ProductFormFields
                  data={editingProduct}
                  onChange={setEditingProduct}
                  onToast={showToast}
                />
              </div>

              <div className="px-6 py-4 border-t border-gray-100 bg-gray-50 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setEditingProduct(null)}
                  className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-extrabold text-xs sm:text-sm px-5 py-2.5 rounded-xl transition cursor-pointer"
                >
                  रद्द करें
                </button>
                <button
                  type="button"
                  onClick={updateProduct}
                  className="bg-[#118C4F] hover:bg-[#0E7743] text-white font-extrabold text-xs sm:text-sm px-6 py-2.5 rounded-xl transition shadow cursor-pointer"
                >
                  अपडेट सहेजें (Save Changes)
                </button>
              </div>
            </div>
          </div>
        )}

        {/* EDIT BLOG MODAL (No Scroll Needed!) */}
        {editingBlog && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl w-full max-w-3xl max-h-[90vh] flex flex-col shadow-2xl border border-gray-100 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-[#FDFBF7]">
                <h3 className="text-lg font-black text-[#0A2D62] flex items-center gap-2">
                  <FiEdit className="text-[#FF5A00]" />
                  <span>ब्लॉग संपादित करें (Edit Blog)</span>
                </h3>
                <button
                  type="button"
                  onClick={() => setEditingBlog(null)}
                  className="p-2 rounded-full hover:bg-gray-200 text-gray-600 transition"
                >
                  <FiX size={20} />
                </button>
              </div>

              <div className="p-6 overflow-y-auto flex-1">
                <BlogFormFields data={editingBlog} onChange={setEditingBlog} onToast={showToast} />
              </div>

              <div className="px-6 py-4 border-t border-gray-100 bg-gray-50 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setEditingBlog(null)}
                  className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-extrabold text-xs sm:text-sm px-5 py-2.5 rounded-xl transition cursor-pointer"
                >
                  रद्द करें
                </button>
                <button
                  type="button"
                  onClick={updateBlog}
                  className="bg-[#118C4F] hover:bg-[#0E7743] text-white font-extrabold text-xs sm:text-sm px-6 py-2.5 rounded-xl transition shadow cursor-pointer"
                >
                  ब्लॉग अपडेट करें
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Delete Confirmation Modal */}
        {deleteConfirm.show && (
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl p-6 max-w-sm w-full text-center shadow-2xl border border-gray-100">
              <div className="w-14 h-14 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto mb-4">
                <FiTrash2 size={24} />
              </div>
              <h3 className="text-lg font-black text-gray-900 mb-2">क्या आप निश्चित हैं?</h3>
              <p className="text-xs text-gray-500 font-semibold mb-6">
                यह कार्य वापस नहीं लिया जा सकता। क्या आप इस{' '}
                {deleteConfirm.type === 'product' ? 'उत्पाद' : 'ब्लॉग'} को स्थायी रूप से हटाना चाहते हैं?
              </p>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => {
                    if (deleteConfirm.type === 'product') {
                      deleteProduct(deleteConfirm.id);
                    } else {
                      deleteBlog(deleteConfirm.id);
                    }
                  }}
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs py-3 rounded-xl transition cursor-pointer"
                >
                  हाँ, हटाएं
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteConfirm({ show: false, id: null, type: null })}
                  className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-extrabold text-xs py-3 rounded-xl transition cursor-pointer"
                >
                  रद्द करें
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default AdminPanel;
