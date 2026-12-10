import React, { useState, useEffect } from 'react';
import { collection, addDoc, updateDoc, deleteDoc, doc, onSnapshot, setDoc } from 'firebase/firestore';
import { db } from '../Firebase';
import SEO from '../Component/SEO';
import MediaUploader from '../Component/MediaUploader';
import OptimizedImage from '../Component/OptimizedImage';
import OptimizedVideo from '../Component/OptimizedVideo';
import { 
  FiPackage, FiFileText, FiPlus, FiEdit, FiTrash2, 
  FiSearch, FiX, FiStar, 
  FiGrid, FiTrendingUp, FiExternalLink, FiImage
} from 'react-icons/fi';

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState('overview'); // 'overview', 'products', 'blogs'
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedProductCategory, setSelectedProductCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  const [blogs, setBlogs] = useState([]);
  const [blogSearchQuery, setBlogSearchQuery] = useState('');

  const [editingProduct, setEditingProduct] = useState(null);
  const [editingBlog, setEditingBlog] = useState(null);

  const [deleteConfirm, setDeleteConfirm] = useState({ show: false, id: null, type: null });

  // Initial Product State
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
    videoPosterUrl: ''
  };

  const [newProduct, setNewProduct] = useState(initialProductState);

  // Site Media State (Banners, Category overrides, Homepage Promotional Media)
  const [siteMedia, setSiteMedia] = useState({
    heroDesktopUrl: '',
    heroMobileUrl: '',
    promotionalImageUrl: '',
    promotionalVideoUrl: '',
    promotionalVideoPosterUrl: '',
    categoryImages: {}
  });
  const [selectedMediaCategory, setSelectedMediaCategory] = useState('बीजेपी');

  // Initial Blog State
  const initialBlogState = {
    title: '',
    author: 'आदित्यम् टीम',
    category: 'चुनाव',
    readTime: '4 min read',
    image: '',
    description: '',
    content: '',
    tags: 'चुनाव, प्रचार, बैनर'
  };

  const [newBlog, setNewBlog] = useState(initialBlogState);

  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);
  const [savingMedia, setSavingMedia] = useState(false);

  // Party Categories list
  const categories = [
    "बीजेपी",
    "कांग्रेस",
    "आरडीजे",
    "जेडीयू",
    "जैन",
    "साड़ियाँ",
    "शाल",
    "टोपी",
    "धार्मिक",
    "समारोह",
    "तिरंगा",
    "शिवसेना (तीर-कमान)",
    "NCP शरद पवार",
    "शिवसेना UBT",
    "महाराष्ट्र",
    "अन्य"
  ];

  // Product Item Categories (product_category) list for navbar & items division
  const productCategories = [
    "झंडा",
    "बैनर",
    "पोस्टर",
    "स्टिकर",
    "टोपी",
    "टी-शर्ट",
    "बैज",
    "कस्टम प्रिंटिंग",
    "कॉम्बो पैक",
    "अन्य"
  ];

  // Show Toast
  const showToast = (msg, isError = false) => {
    if (isError) {
      setError(msg);
      setTimeout(() => setError(null), 5000);
    } else {
      setSuccessMessage(msg);
      setTimeout(() => setSuccessMessage(null), 4000);
    }
  };

  // Auto assign product_category to existing products in Firestore for testing
  const autoAssignProductCategories = async () => {
    try {
      let updatedCount = 0;
      const assignableCats = productCategories.filter(c => c !== "अन्य");
      for (let i = 0; i < products.length; i++) {
        const prod = products[i];
        if (!prod.product_category) {
          const assignedCategory = assignableCats[i % assignableCats.length];
          const productRef = doc(db, 'products', prod.id);
          await updateDoc(productRef, { product_category: assignedCategory });
          updatedCount++;
        }
      }
      if (updatedCount > 0) {
        showToast(`${updatedCount} उत्पादों में 'उत्पाद श्रेणी' (product_category) अपडेट की गई!`);
      } else {
        showToast("सभी उत्पादों में पहले से उत्पाद श्रेणी उपलब्ध है!");
      }
    } catch (err) {
      showToast(`ऑटो-असाइन त्रुटि: ${err.message}`, true);
    }
  };

  // Firebase Realtime Listener for Products
  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'products'), (snapshot) => {
      const productsData = [];
      snapshot.forEach((doc) => {
        productsData.push({ id: doc.id, ...doc.data() });
      });
      setProducts(productsData);
    }, (err) => {
      showToast(`Products fetch error: ${err.message}`, true);
    });

    return () => unsubscribe();
  }, []);

  // Firebase Realtime Listener for Blogs
  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'blogs'), (snapshot) => {
      const blogsData = [];
      snapshot.forEach((doc) => {
        blogsData.push({ id: doc.id, ...doc.data() });
      });
      setBlogs(blogsData);
    }, (err) => {
      showToast(`Blogs fetch error: ${err.message}`, true);
    });

    return () => unsubscribe();
  }, []);

  // Filter products by Search, Category & Product Category
  useEffect(() => {
    let result = [...products];

    if (selectedCategory !== 'all') {
      result = result.filter(p => p.category === selectedCategory);
    }

    if (selectedProductCategory !== 'all') {
      result = result.filter(p => p.product_category === selectedProductCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p => 
        (p.name && p.name.toLowerCase().includes(q)) ||
        (p.category && p.category.toLowerCase().includes(q)) ||
        (p.product_category && p.product_category.toLowerCase().includes(q)) ||
        (p.description && p.description.toLowerCase().includes(q))
      );
    }

    setFilteredProducts(result);
  }, [selectedCategory, selectedProductCategory, searchQuery, products]);

  // Firebase Realtime Listener for Site Media (Banners, Categories, Promotional Media)
  useEffect(() => {
    const unsubscribe = onSnapshot(doc(db, 'site_media', 'homepage'), (snap) => {
      if (snap.exists()) {
        const data = snap.data();
        setSiteMedia((prev) => ({
          ...prev,
          ...data,
          categoryImages: data.categoryImages || {}
        }));
      }
    });
    return () => unsubscribe();
  }, []);

  // Save Site Media Config to Firestore
  const saveSiteMedia = async (updatedMedia) => {
    setSavingMedia(true);
    try {
      await setDoc(doc(db, 'site_media', 'homepage'), updatedMedia, { merge: true });
      showToast('मीडिया सेटिंग्स सफलतापूर्वक सहेजी गईं!');
    } catch (err) {
      showToast(`मीडिया सहेजने में त्रुटि: ${err.message}`, true);
    } finally {
      setSavingMedia(false);
    }
  };

  // Add Product
  const addProduct = async () => {
    if (!newProduct.category) {
      showToast('कृपया उत्पाद की श्रेणी चुनें', true);
      return;
    }

    if (newProduct.imageUrls.length === 0) {
      showToast('कृपया कम से कम एक उत्पाद छवि जोड़ें', true);
      return;
    }

    try {
      await addDoc(collection(db, 'products'), {
        ...newProduct,
        name: newProduct.name || newProduct.category + " सामग्री",
        createdAt: new Date()
      });
      setNewProduct(initialProductState);
      showToast('नया उत्पाद सफलतापूर्वक जोड़ा गया!');
    } catch (err) {
      showToast(`उत्पाद जोड़ने में त्रुटि: ${err.message}`, true);
    }
  };

  // Update Product
  const updateProduct = async () => {
    if (!editingProduct) return;
    try {
      const productRef = doc(db, 'products', editingProduct.id);
      await updateDoc(productRef, editingProduct);
      setEditingProduct(null);
      showToast('उत्पाद अद्यतन (Update) हो गया!');
    } catch (err) {
      showToast(`उत्पाद अपडेट में त्रुटि: ${err.message}`, true);
    }
  };

  // Quick Toggle Best Seller / New Arrival
  const toggleProductFlag = async (product, flagName) => {
    try {
      const productRef = doc(db, 'products', product.id);
      await updateDoc(productRef, {
        [flagName]: !product[flagName]
      });
      showToast(`उत्पाद का ${flagName === 'isBestSeller' ? 'बेस्ट सेलर' : 'न्यू अराइवल'} स्टेटस अपडेट किया गया`);
    } catch (err) {
      showToast(`अपडेट त्रुटि: ${err.message}`, true);
    }
  };

  // Delete Product
  const deleteProduct = async (id) => {
    try {
      await deleteDoc(doc(db, 'products', id));
      setDeleteConfirm({ show: false, id: null, type: null });
      showToast('उत्पाद सफलता से हटा दिया गया');
    } catch (err) {
      showToast(`हटाने में त्रुटि: ${err.message}`, true);
    }
  };

  // Add Blog
  const addBlog = async () => {
    if (!newBlog.title || !newBlog.content) {
      showToast('कृपया ब्लॉग शीर्षक और सामग्री भरें', true);
      return;
    }

    try {
      const tagsArray = typeof newBlog.tags === 'string' ? newBlog.tags.split(',').map(t => t.trim()) : newBlog.tags;

      await addDoc(collection(db, 'blogs'), {
        ...newBlog,
        tags: tagsArray,
        date: new Date().toLocaleDateString('hi-IN', { day: 'numeric', month: 'long' }),
        createdAt: new Date()
      });

      setNewBlog(initialBlogState);
      showToast('नया ब्लॉग सफलतापूर्वक प्रकाशित हुआ!');
    } catch (err) {
      showToast(`ब्लॉग जोड़ने में त्रुटि: ${err.message}`, true);
    }
  };

  // Update Blog
  const updateBlog = async () => {
    if (!editingBlog) return;
    try {
      const blogRef = doc(db, 'blogs', editingBlog.id);
      const tagsArray = typeof editingBlog.tags === 'string' ? editingBlog.tags.split(',').map(t => t.trim()) : editingBlog.tags;
      
      await updateDoc(blogRef, {
        ...editingBlog,
        tags: tagsArray
      });
      setEditingBlog(null);
      showToast('ब्लॉग अपडेट हो गया!');
    } catch (err) {
      showToast(`ब्लॉग अपडेट में त्रुटि: ${err.message}`, true);
    }
  };

  // Delete Blog
  const deleteBlog = async (id) => {
    try {
      await deleteDoc(doc(db, 'blogs', id));
      setDeleteConfirm({ show: false, id: null, type: null });
      showToast('ब्लॉग हटा दिया गया');
    } catch (err) {
      showToast(`ब्लॉग हटाने में त्रुटि: ${err.message}`, true);
    }
  };

  // Stats
  const bestSellerCount = products.filter(p => p.isBestSeller).length;
  const newArrivalCount = products.filter(p => p.isNewArrival).length;

  return (
    <>
      <SEO noindex={true} title="एडमिन कंट्रोल पैनल | चुनाव प्रचार सामग्री" description="वेबसाइट कंट्रोल पैनल" />
      
      <div className="min-h-screen bg-[#F4F6F9] font-sans">
        
        {/* Top Executive Header */}
        <header className="bg-[#0A2D62] text-white border-b-4 border-[#FF5A00] shadow-md sticky top-0 z-40">
          <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
            
            {/* Title */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#FF5A00] rounded-xl flex items-center justify-center text-white font-black text-xl shadow">
                अ
              </div>
              <div>
                <h1 className="text-xl md:text-2xl font-black tracking-tight flex items-center gap-2">
                  चुनाव प्रचार सामग्री — एडमिन पैनल
                </h1>
                <p className="text-xs text-orange-200 font-medium">संपूर्ण उत्पाद एवं ब्लॉग प्रबंधन डैशबोर्ड</p>
              </div>
            </div>

            {/* Header Action Buttons */}
            <div className="flex items-center gap-3">
              <a 
                href="/" 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-white text-xs font-bold px-3.5 py-2 rounded-lg backdrop-blur transition"
              >
                <FiExternalLink size={14} />
                <span>वेबसाइट देखें</span>
              </a>

              <button 
                onClick={() => {
                  setNewProduct(initialProductState);
                  setActiveTab('products');
                }}
                className="flex items-center gap-1.5 bg-[#FF5A00] hover:bg-[#FF7043] text-white text-xs font-extrabold px-4 py-2 rounded-lg shadow transition"
              >
                <FiPlus size={16} />
                <span>नया उत्पाद</span>
              </button>
            </div>

          </div>
        </header>

        {/* Toast Alerts */}
        {error && (
          <div className="max-w-7xl mx-auto px-4 mt-4">
            <div className="bg-red-500 text-white p-4 rounded-xl shadow-md flex justify-between items-center animate-fade-in">
              <span className="font-semibold text-sm">⚠️ {error}</span>
              <button onClick={() => setError(null)}><FiX size={18} /></button>
            </div>
          </div>
        )}

        {successMessage && (
          <div className="max-w-7xl mx-auto px-4 mt-4">
            <div className="bg-[#118C4F] text-white p-4 rounded-xl shadow-md flex justify-between items-center animate-fade-in">
              <span className="font-semibold text-sm">✅ {successMessage}</span>
              <button onClick={() => setSuccessMessage(null)}><FiX size={18} /></button>
            </div>
          </div>
        )}

        {/* Main Content Area */}
        <div className="max-w-7xl mx-auto px-4 py-6">

          {/* Stats Bar Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div 
              onClick={() => setActiveTab('products')}
              className="bg-white p-5 rounded-2xl border border-gray-200/80 shadow-sm hover:shadow-md transition cursor-pointer flex items-center justify-between"
            >
              <div>
                <span className="text-xs font-bold text-gray-500 uppercase tracking-wider block">कुल उत्पाद</span>
                <span className="text-2xl md:text-3xl font-black text-[#0A2D62] mt-1 block">{products.length}</span>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#0A2D62] flex items-center justify-center">
                <FiPackage size={22} />
              </div>
            </div>

            <div 
              onClick={() => { setActiveTab('products'); setSelectedCategory('all'); }}
              className="bg-white p-5 rounded-2xl border border-gray-200/80 shadow-sm hover:shadow-md transition cursor-pointer flex items-center justify-between"
            >
              <div>
                <span className="text-xs font-bold text-gray-500 uppercase tracking-wider block">बेस्ट सेलर</span>
                <span className="text-2xl md:text-3xl font-black text-[#FF5A00] mt-1 block">{bestSellerCount}</span>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-orange-50 text-[#FF5A00] flex items-center justify-center">
                <FiStar size={22} />
              </div>
            </div>

            <div 
              onClick={() => { setActiveTab('products'); setSelectedCategory('all'); }}
              className="bg-white p-5 rounded-2xl border border-gray-200/80 shadow-sm hover:shadow-md transition cursor-pointer flex items-center justify-between"
            >
              <div>
                <span className="text-xs font-bold text-gray-500 uppercase tracking-wider block">न्यू अराइवल</span>
                <span className="text-2xl md:text-3xl font-black text-[#118C4F] mt-1 block">{newArrivalCount}</span>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-green-50 text-[#118C4F] flex items-center justify-center">
                <FiTrendingUp size={22} />
              </div>
            </div>

            <div 
              onClick={() => setActiveTab('blogs')}
              className="bg-white p-5 rounded-2xl border border-gray-200/80 shadow-sm hover:shadow-md transition cursor-pointer flex items-center justify-between"
            >
              <div>
                <span className="text-xs font-bold text-gray-500 uppercase tracking-wider block">कुल ब्लॉग</span>
                <span className="text-2xl md:text-3xl font-black text-purple-600 mt-1 block">{blogs.length}</span>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center">
                <FiFileText size={22} />
              </div>
            </div>
          </div>

          {/* Tab Navigation Pill Bar */}
          <div className="flex border-b border-gray-200 bg-white rounded-2xl p-1.5 mb-8 shadow-xs">
            <button
              className={`flex-1 py-3 px-4 text-xs md:text-sm font-extrabold rounded-xl transition flex items-center justify-center gap-2 ${
                activeTab === 'overview' ? 'bg-[#0A2D62] text-white shadow-sm' : 'text-gray-600 hover:bg-gray-100'
              }`}
              onClick={() => setActiveTab('overview')}
            >
              <FiGrid size={16} />
              <span>डैशबोर्ड ओवरव्यू</span>
            </button>

            <button
              className={`flex-1 py-3 px-4 text-xs md:text-sm font-extrabold rounded-xl transition flex items-center justify-center gap-2 ${
                activeTab === 'products' ? 'bg-[#0A2D62] text-white shadow-sm' : 'text-gray-600 hover:bg-gray-100'
              }`}
              onClick={() => setActiveTab('products')}
            >
              <FiPackage size={16} />
              <span>उत्पाद प्रबंधन ({products.length})</span>
            </button>

            <button
              className={`flex-1 py-3 px-4 text-xs md:text-sm font-extrabold rounded-xl transition flex items-center justify-center gap-2 ${
                activeTab === 'blogs' ? 'bg-[#0A2D62] text-white shadow-sm' : 'text-gray-600 hover:bg-gray-100'
              }`}
              onClick={() => setActiveTab('blogs')}
            >
              <FiFileText size={16} />
              <span>ब्लॉग प्रबंधन ({blogs.length})</span>
            </button>

            <button
              className={`flex-1 py-3 px-4 text-xs md:text-sm font-extrabold rounded-xl transition flex items-center justify-center gap-2 ${
                activeTab === 'media' ? 'bg-[#0A2D62] text-white shadow-sm' : 'text-gray-600 hover:bg-gray-100'
              }`}
              onClick={() => setActiveTab('media')}
            >
              <FiImage size={16} />
              <span>मीडिया व बैनर</span>
            </button>
          </div>

          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              <div className="bg-gradient-to-r from-[#0A2D62] to-[#1E427B] text-white rounded-3xl p-8 shadow-md">
                <h2 className="text-2xl font-black mb-2">नमस्ते, एडमिन! 👋</h2>
                <p className="text-sm text-gray-200 max-w-2xl leading-relaxed">
                  आप यहाँ से आसानी से चुनाव प्रचार उत्पादों को जोड़ सकते हैं, फ़िल्टर कर सकते हैं, उनकी तस्वीरें अपडेट कर सकते हैं और ब्लॉग पोस्ट्स प्रकाशित कर सकते हैं।
                </p>
                <div className="flex flex-wrap gap-4 mt-6">
                  <button 
                    onClick={() => setActiveTab('products')}
                    className="bg-[#FF5A00] hover:bg-[#FF7043] text-white font-extrabold px-5 py-2.5 rounded-xl text-sm transition shadow"
                  >
                    + नया उत्पाद जोड़ें
                  </button>
                  <button 
                    onClick={() => setActiveTab('blogs')}
                    className="bg-white/20 hover:bg-white/30 text-white font-extrabold px-5 py-2.5 rounded-xl text-sm backdrop-blur transition"
                  >
                    + नया ब्लॉग लिखें
                  </button>
                </div>
              </div>

              {/* Category-wise Product Distribution Grid */}
              <div className="bg-white rounded-3xl p-6 border border-gray-200/80 shadow-xs">
                <h3 className="text-lg font-black text-[#0A2D62] mb-4">श्रेणी अनुसार उत्पाद (Category Breakdown)</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                  {categories.map((cat, idx) => {
                    const count = products.filter(p => p.category === cat).length;
                    return (
                      <div 
                        key={idx}
                        onClick={() => {
                          setSelectedCategory(cat);
                          setActiveTab('products');
                        }}
                        className="bg-[#F8FAFC] border border-gray-200/60 hover:border-[#FF5A00] rounded-2xl p-3.5 transition cursor-pointer text-center group"
                      >
                        <span className="block text-xs font-bold text-gray-600 group-hover:text-[#FF5A00] truncate">{cat}</span>
                        <span className="block text-xl font-black text-[#0A2D62] mt-1">{count}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: PRODUCTS MANAGEMENT */}
          {activeTab === 'products' && (
            <div className="space-y-8">
              
              {/* Product Add / Edit Form Box */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200/90 shadow-sm relative">
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
                  <h2 className="text-xl sm:text-2xl font-black text-[#0A2D62] flex items-center gap-2">
                    {editingProduct ? <FiEdit className="text-[#FF5A00]" /> : <FiPlus className="text-[#FF5A00]" />}
                    <span>{editingProduct ? 'उत्पाद संपादित करें (Edit Product)' : 'नया उत्पाद जोड़ें (Add New Product)'}</span>
                  </h2>

                  {editingProduct && (
                    <button 
                      onClick={() => setEditingProduct(null)}
                      className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold px-3 py-1.5 rounded-lg transition"
                    >
                      रद्द करें
                    </button>
                  )}
                </div>

                {/* Form Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
                  
                  {/* Name */}
                  <div>
                    <label className="block text-xs font-black text-[#0A2D62] mb-1.5">
                      उत्पाद का नाम <span className="text-[#FF5A00]">*</span>
                    </label>
                    <input 
                      type="text"
                      placeholder="उदाहरण: बीजेपी पार्टी झंडा (3x2 फीट)"
                      value={editingProduct ? editingProduct.name : newProduct.name}
                      onChange={(e) => {
                        if (editingProduct) {
                          setEditingProduct({ ...editingProduct, name: e.target.value });
                        } else {
                          setNewProduct({ ...newProduct, name: e.target.value });
                        }
                      }}
                      className="w-full bg-[#FAFAFA] border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-semibold focus:outline-none focus:border-[#FF5A00] focus:bg-white transition"
                    />
                  </div>

                  {/* Category (Party / Main Category) */}
                  <div>
                    <label className="block text-xs font-black text-[#0A2D62] mb-1.5">
                      श्रेणी (Category) <span className="text-[#FF5A00]">*</span>
                    </label>
                    <select
                      value={editingProduct ? editingProduct.category : newProduct.category}
                      onChange={(e) => {
                        if (editingProduct) {
                          setEditingProduct({ ...editingProduct, category: e.target.value });
                        } else {
                          setNewProduct({ ...newProduct, category: e.target.value });
                        }
                      }}
                      className="w-full bg-[#FAFAFA] border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-semibold focus:outline-none focus:border-[#FF5A00] focus:bg-white transition cursor-pointer"
                    >
                      <option value="">पार्टी श्रेणी चुनें</option>
                      {categories.map((cat, idx) => (
                        <option key={idx} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>

                  {/* Product Category (product_category - Flag, Cap, Tshirt etc.) */}
                  <div>
                    <label className="block text-xs font-black text-[#0A2D62] mb-1.5">
                      उत्पाद श्रेणी (Product Category) <span className="text-[#FF5A00]">*</span>
                    </label>
                    <select
                      value={editingProduct ? (editingProduct.product_category || '') : newProduct.product_category}
                      onChange={(e) => {
                        if (editingProduct) {
                          setEditingProduct({ ...editingProduct, product_category: e.target.value });
                        } else {
                          setNewProduct({ ...newProduct, product_category: e.target.value });
                        }
                      }}
                      className="w-full bg-[#FAFAFA] border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-semibold focus:outline-none focus:border-[#FF5A00] focus:bg-white transition cursor-pointer"
                    >
                      <option value="">सामग्री श्रेणी चुनें (जैसे झंडा, टोपी...)</option>
                      {productCategories.map((pCat, idx) => (
                        <option key={idx} value={pCat}>{pCat}</option>
                      ))}
                    </select>
                  </div>

                  {/* Price */}
                  <div>
                    <label className="block text-xs font-black text-[#0A2D62] mb-1.5">
                      कीमत (₹ Price)
                    </label>
                    <div className="flex gap-2">
                      <input 
                        type="text"
                        placeholder="उदाहरण: 120"
                        value={editingProduct ? editingProduct.price || '' : newProduct.price}
                        onChange={(e) => {
                          if (editingProduct) {
                            setEditingProduct({ ...editingProduct, price: e.target.value });
                          } else {
                            setNewProduct({ ...newProduct, price: e.target.value });
                          }
                        }}
                        className="w-full bg-[#FAFAFA] border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-semibold focus:outline-none focus:border-[#FF5A00] focus:bg-white transition"
                      />

                      <select
                        value={editingProduct ? editingProduct.unit || 'पीस' : newProduct.unit}
                        onChange={(e) => {
                          if (editingProduct) {
                            setEditingProduct({ ...editingProduct, unit: e.target.value });
                          } else {
                            setNewProduct({ ...newProduct, unit: e.target.value });
                          }
                        }}
                        className="bg-[#FAFAFA] border border-gray-200 rounded-xl px-3 py-2.5 text-xs font-bold text-gray-700"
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
                  <div className="md:col-span-3">
                    <label className="block text-xs font-black text-[#0A2D62] mb-1.5">
                      विवरण (Description)
                    </label>
                    <textarea
                      rows={2}
                      placeholder="उत्पाद की विशेषताएं और सामग्री विवरण लिखें..."
                      value={editingProduct ? editingProduct.description || '' : newProduct.description}
                      onChange={(e) => {
                        if (editingProduct) {
                          setEditingProduct({ ...editingProduct, description: e.target.value });
                        } else {
                          setNewProduct({ ...newProduct, description: e.target.value });
                        }
                      }}
                      className="w-full bg-[#FAFAFA] border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-semibold focus:outline-none focus:border-[#FF5A00] focus:bg-white transition resize-none"
                    />
                  </div>

                  {/* Status Flags Checkboxes */}
                  <div className="md:col-span-3 flex flex-wrap gap-6 bg-gray-50 p-4 rounded-xl border border-gray-200/60">
                    <label className="flex items-center gap-2.5 cursor-pointer">
                      <input 
                        type="checkbox"
                        checked={editingProduct ? editingProduct.isBestSeller : newProduct.isBestSeller}
                        onChange={(e) => {
                          if (editingProduct) {
                            setEditingProduct({ ...editingProduct, isBestSeller: e.target.checked });
                          } else {
                            setNewProduct({ ...newProduct, isBestSeller: e.target.checked });
                          }
                        }}
                        className="w-4 h-4 text-[#FF5A00] rounded focus:ring-orange-300 cursor-pointer"
                      />
                      <span className="text-xs font-extrabold text-[#0A2D62]">★ बेस्ट सेलर उत्पाद में शामिल करें</span>
                    </label>

                    <label className="flex items-center gap-2.5 cursor-pointer">
                      <input 
                        type="checkbox"
                        checked={editingProduct ? editingProduct.isNewArrival : newProduct.isNewArrival}
                        onChange={(e) => {
                          if (editingProduct) {
                            setEditingProduct({ ...editingProduct, isNewArrival: e.target.checked });
                          } else {
                            setNewProduct({ ...newProduct, isNewArrival: e.target.checked });
                          }
                        }}
                        className="w-4 h-4 text-[#118C4F] rounded focus:ring-green-300 cursor-pointer"
                      />
                      <span className="text-xs font-extrabold text-[#0A2D62]">⚡ न्यू अराइवल (New Arrival) में शामिल करें</span>
                    </label>
                  </div>

                  {/* Image Upload Area (Product + Gallery) */}
                  <div className="md:col-span-3">
                    <label className="block text-xs font-black text-[#0A2D62] mb-1.5">
                      उत्पाद व गैलरी छवियाँ (Product &amp; Gallery Images) <span className="text-[#FF5A00]">*</span>
                    </label>

                    <MediaUploader
                      context="product"
                      acceptType="image"
                      multiple={true}
                      label="उत्पाद छवियाँ चुनें या ड्रैग करें (स्वतः WebP अनुकूलन)"
                      onError={(msg) => showToast(msg, true)}
                      onUploadComplete={(results) => {
                        const urls = results.map((r) => r.secureUrl);
                        const thumbs = results.map((r) => r.thumbnailUrl);
                        if (editingProduct) {
                          setEditingProduct({
                            ...editingProduct,
                            imageUrls: [...(editingProduct.imageUrls || []), ...urls],
                            thumbnailUrls: [...(editingProduct.thumbnailUrls || []), ...thumbs]
                          });
                        } else {
                          setNewProduct({
                            ...newProduct,
                            imageUrls: [...newProduct.imageUrls, ...urls],
                            thumbnailUrls: [...(newProduct.thumbnailUrls || []), ...thumbs]
                          });
                        }
                        showToast(`${urls.length} अनुकूलित इमेज सफलतापूर्वक अपलोड हुई`);
                      }}
                    />

                    {/* Removable Image Previews */}
                    {((editingProduct ? editingProduct.imageUrls : newProduct.imageUrls) || []).length > 0 && (
                      <div className="mt-4">
                        <span className="text-xs font-bold text-gray-600 block mb-2">अपलोड की गई छवियाँ:</span>
                        <div className="flex flex-wrap gap-3">
                          {(editingProduct ? editingProduct.imageUrls : newProduct.imageUrls).map((url, idx) => (
                            <div key={idx} className="relative group rounded-xl overflow-hidden border border-gray-200 shadow-sm w-20 h-20 bg-gray-50">
                              <OptimizedImage
                                src={url}
                                variant="adminPreview"
                                alt={`Preview ${idx}`}
                                className="w-full h-full object-cover"
                              />
                              <button 
                                type="button"
                                onClick={() => {
                                  if (editingProduct) {
                                    const updated = editingProduct.imageUrls.filter((_, i) => i !== idx);
                                    const updatedThumbs = (editingProduct.thumbnailUrls || []).filter((_, i) => i !== idx);
                                    setEditingProduct({ ...editingProduct, imageUrls: updated, thumbnailUrls: updatedThumbs });
                                  } else {
                                    const updated = newProduct.imageUrls.filter((_, i) => i !== idx);
                                    const updatedThumbs = (newProduct.thumbnailUrls || []).filter((_, i) => i !== idx);
                                    setNewProduct({ ...newProduct, imageUrls: updated, thumbnailUrls: updatedThumbs });
                                  }
                                }}
                                className="absolute top-1 right-1 bg-red-600 text-white rounded-full p-1 shadow hover:bg-red-700 transition"
                              >
                                <FiX size={12} />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Optional Product Video Upload */}
                  <div className="md:col-span-3">
                    <label className="block text-xs font-black text-[#0A2D62] mb-1.5">
                      उत्पाद वीडियो (वैकल्पिक • 720p H.264 ऑप्टिमाइज़्ड डिलीवरी)
                    </label>
                    <MediaUploader
                      context="promotional"
                      acceptType="video"
                      multiple={false}
                      label="उत्पाद वीडियो अपलोड करें (MP4 / WebM / MOV)"
                      onError={(msg) => showToast(msg, true)}
                      onUploadComplete={(results) => {
                        const res = results[0];
                        if (!res) return;
                        if (editingProduct) {
                          setEditingProduct({
                            ...editingProduct,
                            videoUrl: res.secureUrl,
                            videoPosterUrl: res.thumbnailUrl
                          });
                        } else {
                          setNewProduct({
                            ...newProduct,
                            videoUrl: res.secureUrl,
                            videoPosterUrl: res.thumbnailUrl
                          });
                        }
                        showToast('उत्पाद वीडियो अपलोड पूर्ण!');
                      }}
                    />

                    {(editingProduct ? editingProduct.videoUrl : newProduct.videoUrl) && (
                      <div className="mt-3 relative max-w-xs">
                        <OptimizedVideo
                          src={editingProduct ? editingProduct.videoUrl : newProduct.videoUrl}
                          poster={editingProduct ? editingProduct.videoPosterUrl : newProduct.videoPosterUrl}
                          title="Product video preview"
                          className="w-full rounded-xl border border-gray-200 aspect-video bg-black"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            if (editingProduct) {
                              setEditingProduct({ ...editingProduct, videoUrl: '', videoPosterUrl: '' });
                            } else {
                              setNewProduct({ ...newProduct, videoUrl: '', videoPosterUrl: '' });
                            }
                          }}
                          className="mt-1 text-xs font-bold text-red-600 hover:underline"
                        >
                          वीडियो हटाएं
                        </button>
                      </div>
                    )}
                  </div>

                </div>

                {/* Form Action Buttons */}
                <div className="flex gap-4">
                  {editingProduct ? (
                    <>
                      <button 
                        onClick={updateProduct}
                        className="bg-[#118C4F] hover:bg-[#0E7743] text-white font-extrabold text-sm px-6 py-3 rounded-xl transition shadow"
                      >
                        अपडेट सहेजें (Save Changes)
                      </button>
                      <button 
                        onClick={() => setEditingProduct(null)}
                        className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-extrabold text-sm px-6 py-3 rounded-xl transition"
                      >
                        रद्द करें
                      </button>
                    </>
                  ) : (
                    <button 
                      onClick={addProduct}
                      className="bg-[#FF5A00] hover:bg-[#FF7043] text-white font-extrabold text-sm px-8 py-3 rounded-xl transition shadow shadow-orange-500/20"
                    >
                      + उत्पाद जोड़ें (Add Product)
                    </button>
                  )}
                </div>
              </div>

              {/* Product List Header, Search & Filter Controls */}
              <div className="bg-white rounded-3xl p-6 border border-gray-200/90 shadow-xs">
                
                <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
                  <div>
                    <h3 className="text-xl font-black text-[#0A2D62]">
                      उत्पाद सूची ({filteredProducts.length})
                    </h3>
                    <p className="text-xs text-gray-500 font-medium">सभी लाइव उत्पादों का प्रबंधन करें</p>
                  </div>

                  {/* Search, Category Select, Product Category Select and Auto-assign button */}
                  <div className="flex flex-wrap gap-3 w-full md:w-auto items-center">
                    
                    <button 
                      onClick={autoAssignProductCategories}
                      className="bg-[#0A2D62] hover:bg-[#164082] text-white text-xs font-bold px-3 py-2 rounded-xl transition shadow flex items-center gap-1.5"
                      title="टेस्टिंग हेतु मौजूदा उत्पादों में उत्पाद श्रेणी ऑटो-असाइन करें"
                    >
                      <span>⚡ ऑटो-असाइन श्रेणी</span>
                    </button>

                    {/* Search Bar */}
                    <div className="relative flex-1 md:w-48">
                      <input 
                        type="text"
                        placeholder="उत्पाद खोजें..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-[#FAFAFA] border border-gray-200 rounded-xl pl-9 pr-4 py-2 text-xs font-semibold focus:outline-none focus:border-[#FF5A00]"
                      />
                      <FiSearch className="absolute left-3 top-2.5 text-gray-400" size={14} />
                    </div>

                    {/* Party Category Filter */}
                    <select
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="bg-[#FAFAFA] border border-gray-200 rounded-xl px-3 py-2 text-xs font-extrabold text-[#0A2D62] cursor-pointer"
                    >
                      <option value="all">पार्टी श्रेणी: सभी ({products.length})</option>
                      {categories.map((cat, idx) => (
                        <option key={idx} value={cat}>{cat}</option>
                      ))}
                    </select>

                    {/* Product Category Filter */}
                    <select
                      value={selectedProductCategory}
                      onChange={(e) => setSelectedProductCategory(e.target.value)}
                      className="bg-[#FAFAFA] border border-gray-200 rounded-xl px-3 py-2 text-xs font-extrabold text-[#FF5A00] border-orange-200 cursor-pointer"
                    >
                      <option value="all">उत्पाद श्रेणी: सभी</option>
                      {productCategories.map((pCat, idx) => (
                        <option key={idx} value={pCat}>{pCat}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Products Table */}
                {filteredProducts.length > 0 ? (
                  <div className="overflow-x-auto rounded-2xl border border-gray-100">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-[#F8FAFC] border-b border-gray-200 text-xs font-black text-gray-500 uppercase tracking-wider">
                          <th className="p-4">उत्पाद</th>
                          <th className="p-4">पार्टी श्रेणी</th>
                          <th className="p-4">उत्पाद श्रेणी</th>
                          <th className="p-4">कीमत</th>
                          <th className="p-4">स्टेटस (Flags)</th>
                          <th className="p-4 text-right">क्रियाएं</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100 text-xs font-semibold text-gray-700">
                        {filteredProducts.map((prod) => {
                          const mainImg = prod.imageUrls && prod.imageUrls.length > 0 ? prod.imageUrls[0] : (prod.image || "/placeholder-image.jpg");
                          
                          return (
                            <tr key={prod.id} className="hover:bg-orange-50/30 transition">
                              <td className="p-4 flex items-center gap-3">
                                <OptimizedImage 
                                  src={mainImg} 
                                  variant="adminPreview"
                                  alt={prod.name || "Product"} 
                                  className="w-12 h-12 object-cover rounded-xl border border-gray-200 shrink-0"
                                />
                                <div>
                                  <span className="font-extrabold text-sm text-[#0A2D62] block line-clamp-1">{prod.name || "बिना नाम का उत्पाद"}</span>
                                  <span className="text-[11px] text-gray-500 block line-clamp-1">{prod.description || "कोई विवरण नहीं"}</span>
                                </div>
                              </td>

                              <td className="p-4">
                                <span className="bg-gray-100 text-gray-800 text-[11px] font-bold px-2.5 py-1 rounded-md">
                                  {prod.category || "सामान्य"}
                                </span>
                              </td>

                              <td className="p-4">
                                <span className="bg-orange-100 text-[#FF5A00] text-[11px] font-bold px-2.5 py-1 rounded-md border border-orange-200">
                                  {prod.product_category || "अनिर्दिष्ट"}
                                </span>
                              </td>

                              <td className="p-4 font-black text-[#FF3D00]">
                                {prod.price ? `₹${prod.price} / ${prod.unit || 'पीस'}` : 'मूल्य उपलब्ध नहीं'}
                              </td>

                              <td className="p-4">
                                <div className="flex flex-wrap gap-1.5">
                                  <button
                                    onClick={() => toggleProductFlag(prod, 'isBestSeller')}
                                    className={`px-2 py-0.5 rounded text-[10px] font-bold border transition ${
                                      prod.isBestSeller 
                                        ? "bg-amber-100 text-amber-800 border-amber-300" 
                                        : "bg-gray-50 text-gray-400 border-gray-200"
                                    }`}
                                  >
                                    ★ बेस्ट सेलर
                                  </button>

                                  <button
                                    onClick={() => toggleProductFlag(prod, 'isNewArrival')}
                                    className={`px-2 py-0.5 rounded text-[10px] font-bold border transition ${
                                      prod.isNewArrival 
                                        ? "bg-green-100 text-green-800 border-green-300" 
                                        : "bg-gray-50 text-gray-400 border-gray-200"
                                    }`}
                                  >
                                    ⚡ नया
                                  </button>
                                </div>
                              </td>

                              <td className="p-4 text-right">
                                <div className="flex justify-end gap-2">
                                  <button
                                    onClick={() => {
                                      setEditingProduct(prod);
                                      window.scrollTo({ top: 300, behavior: 'smooth' });
                                    }}
                                    className="p-2 bg-blue-50 text-blue-600 hover:bg-blue-100 rounded-lg transition"
                                    title="संपादित करें"
                                  >
                                    <FiEdit size={15} />
                                  </button>

                                  <button
                                    onClick={() => setDeleteConfirm({ show: true, id: prod.id, type: 'product' })}
                                    className="p-2 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg transition"
                                    title="हटाएं"
                                  >
                                    <FiTrash2 size={15} />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="text-center py-12 bg-gray-50 rounded-2xl">
                    <p className="text-gray-500 font-bold text-sm">कोई उत्पाद नहीं मिला।</p>
                    <p className="text-gray-400 text-xs mt-1">दूसरा कीवर्ड या श्रेणी चुनकर देखें।</p>
                  </div>
                )}

              </div>

            </div>
          )}

          {/* TAB 4: SITE MEDIA, BANNERS, CATEGORIES & PROMOTIONAL VIDEO */}
          {activeTab === 'media' && (
            <div className="space-y-8">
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

                {/* Category Image Override */}
                <div className="border-t border-gray-100 pt-6 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-black text-[#0A2D62]">श्रेणी आइकन / इमेज (Category Images)</h3>
                      <p className="text-xs text-gray-500">किसी श्रेणी के लिए कस्टम अनुकूलित आइकन इमेज अपलोड करें</p>
                    </div>
                    <select
                      value={selectedMediaCategory}
                      onChange={(e) => setSelectedMediaCategory(e.target.value)}
                      className="bg-[#FAFAFA] border border-gray-200 rounded-xl px-4 py-2 text-xs font-extrabold text-[#0A2D62]"
                    >
                      {categories.map((cat) => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>

                  <MediaUploader
                    context="category"
                    acceptType="image"
                    label={`"${selectedMediaCategory}" श्रेणी इमेज अपलोड करें`}
                    onError={(msg) => showToast(msg, true)}
                    onUploadComplete={(results) => {
                      const res = results[0];
                      if (!res) return;
                      const next = {
                        ...siteMedia,
                        categoryImages: {
                          ...(siteMedia.categoryImages || {}),
                          [selectedMediaCategory]: res.secureUrl
                        }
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
                    <h3 className="text-sm font-black text-[#0A2D62]">होमपेज प्रचार इमेज (Promotional Image)</h3>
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
                    <h3 className="text-sm font-black text-[#0A2D62]">होमपेज प्रचार वीडियो (Promotional Video)</h3>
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
                          promotionalVideoPosterUrl: res.thumbnailUrl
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
                              promotionalVideoPosterUrl: ''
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
            </div>
          )}

          {/* TAB 3: BLOGS MANAGEMENT */}
          {activeTab === 'blogs' && (
            <div className="space-y-8">
              
              {/* Blog Form */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200/90 shadow-sm relative">
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
                  <h2 className="text-xl sm:text-2xl font-black text-[#0A2D62] flex items-center gap-2">
                    {editingBlog ? <FiEdit className="text-[#FF5A00]" /> : <FiPlus className="text-[#FF5A00]" />}
                    <span>{editingBlog ? 'ब्लॉग संपादित करें' : 'नया ब्लॉग लिखें (Write Blog)'}</span>
                  </h2>

                  {editingBlog && (
                    <button 
                      onClick={() => setEditingBlog(null)}
                      className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold px-3 py-1.5 rounded-lg transition"
                    >
                      रद्द करें
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
                  
                  {/* Title */}
                  <div className="md:col-span-2">
                    <label className="block text-xs font-black text-[#0A2D62] mb-1.5">
                      ब्लॉग शीर्षक (Blog Title) <span className="text-[#FF5A00]">*</span>
                    </label>
                    <input 
                      type="text"
                      placeholder="उदाहरण: चुनाव प्रचार सामग्री क्यों जरूरी है?"
                      value={editingBlog ? editingBlog.title : newBlog.title}
                      onChange={(e) => {
                        if (editingBlog) {
                          setEditingBlog({ ...editingBlog, title: e.target.value });
                        } else {
                          setNewBlog({ ...newBlog, title: e.target.value });
                        }
                      }}
                      className="w-full bg-[#FAFAFA] border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-semibold focus:outline-none focus:border-[#FF5A00] transition"
                    />
                  </div>

                  {/* Author */}
                  <div>
                    <label className="block text-xs font-black text-[#0A2D62] mb-1.5">लेखक (Author)</label>
                    <input 
                      type="text"
                      value={editingBlog ? editingBlog.author : newBlog.author}
                      onChange={(e) => {
                        if (editingBlog) {
                          setEditingBlog({ ...editingBlog, author: e.target.value });
                        } else {
                          setNewBlog({ ...newBlog, author: e.target.value });
                        }
                      }}
                      className="w-full bg-[#FAFAFA] border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-semibold"
                    />
                  </div>

                  {/* Category */}
                  <div>
                    <label className="block text-xs font-black text-[#0A2D62] mb-1.5">श्रेणी</label>
                    <input 
                      type="text"
                      value={editingBlog ? editingBlog.category : newBlog.category}
                      onChange={(e) => {
                        if (editingBlog) {
                          setEditingBlog({ ...editingBlog, category: e.target.value });
                        } else {
                          setNewBlog({ ...newBlog, category: e.target.value });
                        }
                      }}
                      className="w-full bg-[#FAFAFA] border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-semibold"
                    />
                  </div>

                  {/* Image Upload */}
                  <div className="md:col-span-2">
                    <label className="block text-xs font-black text-[#0A2D62] mb-1.5">ब्लॉग कवर इमेज</label>
                    <MediaUploader
                      context="blog"
                      acceptType="image"
                      multiple={false}
                      label="ब्लॉग कवर इमेज अपलोड करें (WebP अनुकूलन)"
                      onError={(msg) => showToast(msg, true)}
                      onUploadComplete={(results) => {
                        const res = results[0];
                        if (!res) return;
                        if (editingBlog) {
                          setEditingBlog({ ...editingBlog, image: res.secureUrl });
                        } else {
                          setNewBlog({ ...newBlog, image: res.secureUrl });
                        }
                        showToast('ब्लॉग कवर इमेज अपलोड पूर्ण!');
                      }}
                    />
                    {((editingBlog ? editingBlog.image : newBlog.image)) && (
                      <div className="mt-3 flex items-center gap-3">
                        <OptimizedImage
                          src={editingBlog ? editingBlog.image : newBlog.image}
                          variant="adminPreview"
                          alt="Blog preview"
                          className="w-20 h-16 object-cover rounded-xl border"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            if (editingBlog) {
                              setEditingBlog({ ...editingBlog, image: '' });
                            } else {
                              setNewBlog({ ...newBlog, image: '' });
                            }
                          }}
                          className="text-xs font-bold text-red-600 hover:underline"
                        >
                          कवर इमेज हटाएं
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Description */}
                  <div className="md:col-span-2">
                    <label className="block text-xs font-black text-[#0A2D62] mb-1.5">संक्षिप्त विवरण (Short Description)</label>
                    <input 
                      type="text"
                      placeholder="संक्षिप्त विवरण..."
                      value={editingBlog ? editingBlog.description || '' : newBlog.description}
                      onChange={(e) => {
                        if (editingBlog) {
                          setEditingBlog({ ...editingBlog, description: e.target.value });
                        } else {
                          setNewBlog({ ...newBlog, description: e.target.value });
                        }
                      }}
                      className="w-full bg-[#FAFAFA] border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-semibold"
                    />
                  </div>

                  {/* Content */}
                  <div className="md:col-span-2">
                    <label className="block text-xs font-black text-[#0A2D62] mb-1.5">
                      मुख्य लेख (Full Content) <span className="text-[#FF5A00]">*</span>
                    </label>
                    <textarea 
                      rows={6}
                      placeholder="यहाँ अपना ब्लॉग लेख विस्तार से लिखें..."
                      value={editingBlog ? editingBlog.content : newBlog.content}
                      onChange={(e) => {
                        if (editingBlog) {
                          setEditingBlog({ ...editingBlog, content: e.target.value });
                        } else {
                          setNewBlog({ ...newBlog, content: e.target.value });
                        }
                      }}
                      className="w-full bg-[#FAFAFA] border border-gray-200 rounded-xl px-4 py-3 text-sm font-medium focus:outline-none focus:border-[#FF5A00]"
                    />
                  </div>

                </div>

                <div className="flex gap-4">
                  {editingBlog ? (
                    <>
                      <button 
                        onClick={updateBlog}
                        className="bg-[#118C4F] hover:bg-[#0E7743] text-white font-extrabold text-sm px-6 py-3 rounded-xl transition shadow"
                      >
                        ब्लॉग अपडेट करें
                      </button>
                      <button 
                        onClick={() => setEditingBlog(null)}
                        className="bg-gray-200 text-gray-800 font-extrabold text-sm px-6 py-3 rounded-xl transition"
                      >
                        रद्द करें
                      </button>
                    </>
                  ) : (
                    <button 
                      onClick={addBlog}
                      className="bg-[#FF5A00] hover:bg-[#FF7043] text-white font-extrabold text-sm px-8 py-3 rounded-xl transition shadow"
                    >
                      + ब्लॉग प्रकाशित करें (Publish Blog)
                    </button>
                  )}
                </div>
              </div>

              {/* Blogs List */}
              <div className="bg-white rounded-3xl p-6 border border-gray-200/90 shadow-xs">
                <h3 className="text-xl font-black text-[#0A2D62] mb-6">प्रकाशित ब्लॉग्स ({blogs.length})</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {blogs.map((b) => (
                    <div key={b.id} className="border border-gray-200/80 rounded-2xl p-4 bg-[#FAFAFA] flex gap-4 justify-between items-start">
                      <div className="flex gap-3">
                        <OptimizedImage 
                          src={b.image || "/images/blog_card_1.jpg"} 
                          variant="adminPreview"
                          alt={b.title} 
                          className="w-20 h-20 object-cover rounded-xl border border-gray-200 shrink-0" 
                        />
                        <div>
                          <span className="text-[10px] font-extrabold bg-orange-100 text-[#FF5A00] px-2 py-0.5 rounded">{b.category || "चुनाव"}</span>
                          <h4 className="font-black text-sm text-[#0A2D62] mt-1 line-clamp-1">{b.title}</h4>
                          <span className="text-xs text-gray-400 block mt-1">{b.date || 'हाल ही में'} • {b.author || 'लेखक'}</span>
                        </div>
                      </div>

                      <div className="flex gap-1 shrink-0">
                        <button 
                          onClick={() => {
                            setEditingBlog(b);
                            window.scrollTo({ top: 300, behavior: 'smooth' });
                          }}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
                          title="संपादित करें"
                        >
                          <FiEdit size={16} />
                        </button>
                        <button 
                          onClick={() => setDeleteConfirm({ show: true, id: b.id, type: 'blog' })}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                          title="हटाएं"
                        >
                          <FiTrash2 size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* TAB 4: SITE MEDIA, BANNERS, CATEGORIES & PROMOTIONAL VIDEO */}
          {activeTab === 'media' && (
            <div className="space-y-8">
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

                {/* Category Image Override */}
                <div className="border-t border-gray-100 pt-6 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-black text-[#0A2D62]">श्रेणी आइकन / इमेज (Category Images)</h3>
                      <p className="text-xs text-gray-500">किसी श्रेणी के लिए कस्टम अनुकूलित आइकन इमेज अपलोड करें</p>
                    </div>
                    <select
                      value={selectedMediaCategory}
                      onChange={(e) => setSelectedMediaCategory(e.target.value)}
                      className="bg-[#FAFAFA] border border-gray-200 rounded-xl px-4 py-2 text-xs font-extrabold text-[#0A2D62]"
                    >
                      {categories.map((cat) => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>

                  <MediaUploader
                    context="category"
                    acceptType="image"
                    label={`"${selectedMediaCategory}" श्रेणी इमेज अपलोड करें`}
                    onError={(msg) => showToast(msg, true)}
                    onUploadComplete={(results) => {
                      const res = results[0];
                      if (!res) return;
                      const next = {
                        ...siteMedia,
                        categoryImages: {
                          ...(siteMedia.categoryImages || {}),
                          [selectedMediaCategory]: res.secureUrl
                        }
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
                    <h3 className="text-sm font-black text-[#0A2D62]">होमपेज प्रचार इमेज (Promotional Image)</h3>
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
                    <h3 className="text-sm font-black text-[#0A2D62]">होमपेज प्रचार वीडियो (Promotional Video)</h3>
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
                          promotionalVideoPosterUrl: res.thumbnailUrl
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
                              promotionalVideoPosterUrl: ''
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
            </div>
          )}

        </div>

        {/* Delete Confirmation Modal */}
        {deleteConfirm.show && (
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
            <div className="bg-white rounded-3xl p-6 max-w-sm w-full text-center shadow-2xl border border-gray-100">
              <div className="w-14 h-14 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto mb-4">
                <FiTrash2 size={24} />
              </div>
              <h3 className="text-lg font-black text-gray-900 mb-2">क्या आप निश्चित हैं?</h3>
              <p className="text-xs text-gray-500 font-semibold mb-6">
                यह कार्य वापस नहीं लिया जा सकता। क्या आप इस {deleteConfirm.type === 'product' ? 'उत्पाद' : 'ब्लॉग'} को स्थायी रूप से हटाना चाहते हैं?
              </p>
              <div className="flex gap-3">
                <button 
                  onClick={() => {
                    if (deleteConfirm.type === 'product') {
                      deleteProduct(deleteConfirm.id);
                    } else {
                      deleteBlog(deleteConfirm.id);
                    }
                  }}
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs py-3 rounded-xl transition"
                >
                  हाँ, बताएं
                </button>
                <button 
                  onClick={() => setDeleteConfirm({ show: false, id: null, type: null })}
                  className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-extrabold text-xs py-3 rounded-xl transition"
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