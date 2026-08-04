import React, { useState, useEffect } from 'react';
import { collection, addDoc, updateDoc, deleteDoc, doc, onSnapshot } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage } from '../Firebase';
import axios from "axios";
import SEO from '../Component/SEO';

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState('products');
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [blogs, setBlogs] = useState([]);

  const [editingProduct, setEditingProduct] = useState(null);
  const [editingBlog, setEditingBlog] = useState(null);
  const [newProduct, setNewProduct] = useState({
    description: '',
    category: '',
    isBestSeller: true,
    isNewArrival: true,
    imageUrls: [] // Changed from imageUrl to imageUrls (array)
  });

  const [newBlog, setNewBlog] = useState({ title: '', content: '' });
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState(null);
  const [progress, setProgress] = useState(0);

  // Categories
  const categories = [
    "जैन",
    "साड़ियाँ",
   "शाल",
    "टोपी",
    "बीजेपी",
    "कांग्रेस",
    'आरडीजे',
    'जेडीयू',
    "धार्मिक",
    "समारोह",
    "तिरंगा",
    "शिवसेना (तीर-कमान)",
    "NCP शरद पवार",
    "शिवसेना UBT",
    "महाराष्ट्र",
    "अन्य"
  ];


  // Filter products when category changes or products are updated
  useEffect(() => {
    if (selectedCategory === 'all') {
      setFilteredProducts(products);
    } else {
      const filtered = products.filter(product => product.category === selectedCategory);
      setFilteredProducts(filtered);
    }
  }, [selectedCategory, products]);

  // Firebase से products fetch करें
  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'products'), (snapshot) => {
      const productsData = [];
      snapshot.forEach((doc) => {
        productsData.push({ id: doc.id, ...doc.data() });
      });
      setProducts(productsData);
      setFilteredProducts(productsData); // Initialize filtered products with all products
    });

    return () => unsubscribe();
  }, []);

  // Firebase से blogs fetch करें
  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'blogs'), (snapshot) => {
      const blogsData = [];
      snapshot.forEach((doc) => {
        blogsData.push({ id: doc.id, ...doc.data() });
      });
      setBlogs(blogsData);
    });

    return () => unsubscribe();
  }, []);

  // Fixed Image upload function for multiple files
  const handleImageUpload = async (files) => {
    if (!files || files.length === 0) {
      setError("कृपया पहले एक फाइल चुनें");
      return [];
    }

    setUploading(true);
    setError(null);

    try {
      // सभी फाइल्स को एक साथ अपलोड करने के लिए Promise.all का इस्तेमाल
      const uploadPromises = files.map((file) => {
        return new Promise(async (resolve, reject) => {
          if (!file.type.match("image.*")) {
            reject("कृपया एक इमेज फाइल चुनें (JPEG, PNG, GIF, आदि)");
            return;
          }

          if (file.size > 5 * 1024 * 1024) {
            reject("फाइल का आकार बहुत बड़ा है। अधिकतम आकार 5MB है");
            return;
          }

          try {
            const formData = new FormData();
            formData.append("file", file);
            formData.append("upload_preset", "Chunnav"); // Cloudinary preset

            const response = await axios.post(
              "https://api.cloudinary.com/v1_1/dp3nm0gjy/image/upload",
              formData,
              {
                onUploadProgress: (progressEvent) => {
                  const percentCompleted = Math.round(
                    (progressEvent.loaded * 100) / progressEvent.total
                  );
                  setProgress(percentCompleted);
                },
              }
            );

            resolve(response.data.secure_url);
          } catch (err) {
            reject("अपलोड विफल: " + err.message);
          }
        });
      });

      // सभी uploads के पूरे होने का इंतज़ार
      const uploadedUrls = await Promise.all(uploadPromises);

      setUploading(false);
      setProgress(100);
      return uploadedUrls;
    } catch (error) {
      console.error("Error uploading images:", error);
      setError(error.toString());
      setUploading(false);
      return [];
    }
  };

  // Product Functions with Firebase
  const addProduct = async () => {
    if (!newProduct.category) {
      setError('कृपया श्रेणी चुनें');
      return;
    }

    if (newProduct.imageUrls.length === 0) {
      setError('कृपया कम से कम एक छवि जोड़ें');
      return;
    }

    if (uploading) {
      setError('कृपया इमेज के अपलोड होने का इंतज़ार करें');
      return;
    }

    try {
      await addDoc(collection(db, 'products'), {
        ...newProduct,
        createdAt: new Date()
      });
      setNewProduct({
        description: '',
        category: '',
        isBestSeller:  false,
        isNewArrival:  false,
        imageUrls: []
      });
      setError(null);
    } catch (error) {
      console.error('Error adding product:', error);
      setError(`उत्पाद जोड़ने में त्रुटि: ${error.message}`);
    }
  };

  const editProduct = (product) => {
    setEditingProduct({ ...product });
  };

  const updateProduct = async () => {
    try {
      const productRef = doc(db, 'products', editingProduct.id);
      await updateDoc(productRef, editingProduct);
      setEditingProduct(null);
      setError(null);
    } catch (error) {
      console.error('Error updating product:', error);
      setError(`उत्पाद अपडेट करने में त्रुटि: ${error.message}`);
    }
  };

  const deleteProduct = async (id) => {
    try {
      await deleteDoc(doc(db, 'products', id));
      setError(null);
    } catch (error) {
      console.error('Error deleting product:', error);
      setError(`उत्पाद हटाने में त्रुटि: ${error.message}`);
    }
  };

  // Blog Functions with Firebase
  const addBlog = async () => {
    if (newBlog.title && newBlog.content) {
      try {
        await addDoc(collection(db, 'blogs'), {
          ...newBlog,
          date: new Date().toLocaleDateString('hi-IN', { day: 'numeric', month: 'long', year: 'numeric' }),
          createdAt: new Date()
        });
        setNewBlog({ title: '', content: '' });
        setError(null);
      } catch (error) {
        console.error('Error adding blog:', error);
        setError(`ब्लॉग जोड़ने में त्रुटि: ${error.message}`);
      }
    }
  };

  const editBlog = (blog) => {
    setEditingBlog({ ...blog });
  };

  const updateBlog = async () => {
    try {
      const blogRef = doc(db, 'blogs', editingBlog.id);
      await updateDoc(blogRef, editingBlog);
      setEditingBlog(null);
      setError(null);
    } catch (error) {
      console.error('Error updating blog:', error);
      setError(`ब्लॉग अपडेट करने में त्रुटि: ${error.message}`);
    }
  };

  const deleteBlog = async (id) => {
    try {
      await deleteDoc(doc(db, 'blogs', id));
      setError(null);
    } catch (error) {
      console.error('Error deleting blog:', error);
      setError(`ब्लॉग हटाने में त्रुटि: ${error.message}`);
    }
  };

  // Function to remove an image from the new product
  const removeImage = (index) => {
    const updatedImages = [...newProduct.imageUrls];
    updatedImages.splice(index, 1);
    setNewProduct({ ...newProduct, imageUrls: updatedImages });
  };

  // Function to remove an image from the editing product
  const removeEditingImage = (index) => {
    const updatedImages = [...editingProduct.imageUrls];
    updatedImages.splice(index, 1);
    setEditingProduct({ ...editingProduct, imageUrls: updatedImages });
  };

  return (
    <>
      <SEO noindex={true} title="एडमिन पैनल | चुनाव प्रचार सामग्री" description="एडमिन पैनल" />
      <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-md overflow-hidden">
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-[#ff6a00] to-[#ff2d00] text-white">
          <h1 className="text-2xl font-bold">एडमिन पैनल</h1>
          <p className="mt-2">चुनाव प्रचार सामग्री वेबसाइट प्रबंधन</p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mx-6 mt-4">
            <p>{error}</p>
          </div>
        )}

        {/* Tabs */}
        <div className="flex border-b">
          <button
            className={`py-4 px-6 font-medium ${activeTab === 'products' ? 'border-b-2 border-[#ff6a00] text-[#ff6a00]' : 'text-gray-500'}`}
            onClick={() => setActiveTab('products')}
          >
            उत्पाद प्रबंधन
          </button>
          <button
            className={`py-4 px-6 font-medium ${activeTab === 'blogs' ? 'border-b-2 border-[#ff6a00] text-[#ff6a00]' : 'text-gray-500'}`}
            onClick={() => setActiveTab('blogs')}
          >
            ब्लॉग प्रबंधन
          </button>
        </div>

        {/* Products Tab */}
        {activeTab === 'products' && (
          <div className="p-6">
            <h2 className="text-xl font-semibold mb-4">उत्पाद जोड़ें</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              <input
                type="text"
                placeholder="विवरण (वैकल्पिक)"
                className="p-3 border rounded-md"
                value={newProduct.description}
                onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
              />
              <select
                className="p-3 border rounded-md"
                value={newProduct.category}
                onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
              >
                <option value="">श्रेणी चुनें *</option>
                {categories.map((category, index) => (
                  <option key={index} value={category}>{category}</option>
                ))}
              </select>

              {/* Multiple Image Upload */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">उत्पाद छवियाँ * (एक से अधिक चुन सकते हैं)</label>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={async (e) => {
                    const files = Array.from(e.target.files);
                    if (files.length > 0) {
                      const imageUrls = await handleImageUpload(files);
                      if (imageUrls.length > 0) {
                        setNewProduct({
                          ...newProduct,
                          imageUrls: [...newProduct.imageUrls, ...imageUrls]
                        });
                      }
                    }
                  }}
                  className="p-2 border rounded-md w-full"
                  disabled={uploading}
                />

                {uploading && (
                  <div className="mt-2">
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                      <div
                        className="bg-blue-600 h-2.5 rounded-full"
                        style={{ width: `${progress}%` }}
                      ></div>
                    </div>
                    <p className="text-sm text-blue-600 mt-1">छवियाँ अपलोड हो रही हैं... {progress}%</p>
                  </div>
                )}

                {newProduct.imageUrls.length > 0 && (
                  <div className="mt-4">
                    <h4 className="text-sm font-medium text-gray-700 mb-2">चयनित छवियाँ:</h4>
                    <div className="flex flex-wrap gap-2">
                      {newProduct.imageUrls.map((url, index) => (
                        <div key={index} className="relative">
                          <img src={url} alt={`Preview ${index}`} className="h-20 w-20 object-cover rounded-md" />
                          <button
                            onClick={() => removeImage(index)}
                            className="absolute top-0 right-0 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
                          >
                            ×
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Checkboxes */}
              <div className="flex space-x-4 md:col-span-2">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={newProduct.isBestSeller}
                    onChange={(e) => setNewProduct({ ...newProduct, isBestSeller: e.target.checked })}
                    className="h-4 w-4 text-[#ff6a00] rounded"
                  />
                  <span className="ml-2 text-gray-700">बेस्ट सेलर</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={newProduct.isNewArrival}
                    onChange={(e) => setNewProduct({ ...newProduct, isNewArrival: e.target.checked })}
                    className="h-4 w-4 text-[#ff6a00] rounded"
                  />
                  <span className="ml-2 text-gray-700">न्यू अराइवल</span>
                </label>
              </div>
            </div>
            <button
              className="bg-[#ff6a00] text-white py-2 px-6 rounded-md hover:bg-[#ff2d00] transition disabled:opacity-50"
              onClick={addProduct}
              disabled={uploading || !newProduct.category || newProduct.imageUrls.length === 0}
            >
              {uploading ? 'जोड़ रहे हैं...' : 'उत्पाद जोड़ें'}
            </button>

            {editingProduct && (
              <div className="mt-8 p-4 border rounded-lg bg-yellow-50">
                <h3 className="text-lg font-semibold mb-3">उत्पाद संपादित करें</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    className="p-2 border rounded-md"
                    placeholder="विवरण (वैकल्पिक)"
                    value={editingProduct.description}
                    onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })}
                  />
                  <select
                    className="p-2 border rounded-md"
                    value={editingProduct.category}
                    onChange={(e) => setEditingProduct({ ...editingProduct, category: e.target.value })}
                  >
                    <option value="">श्रेणी चुनें *</option>
                    {categories.map((category, index) => (
                      <option key={index} value={category}>{category}</option>
                    ))}
                  </select>

                  {/* Multiple Image Upload for Editing */}
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">अधिक छवियाँ जोड़ें</label>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={async (e) => {
                        const files = Array.from(e.target.files);
                        if (files.length > 0) {
                          const imageUrls = await handleImageUpload(files);
                          if (imageUrls.length > 0) {
                            setEditingProduct({
                              ...editingProduct,
                              imageUrls: [...editingProduct.imageUrls, ...imageUrls]
                            });
                          }
                        }
                      }}
                      className="p-2 border rounded-md w-full"
                      disabled={uploading}
                    />

                    {editingProduct.imageUrls && editingProduct.imageUrls.length > 0 && (
                      <div className="mt-4">
                        <h4 className="text-sm font-medium text-gray-700 mb-2">उत्पाद छवियाँ:</h4>
                        <div className="flex flex-wrap gap-2">
                          {editingProduct.imageUrls.map((url, index) => (
                            <div key={index} className="relative">
                              <img src={url} alt={`Preview ${index}`} className="h-20 w-20 object-cover rounded-md" />
                              <button
                                onClick={() => removeEditingImage(index)}
                                className="absolute top-0 right-0 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
                              >
                                ×
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex space-x-4 md:col-span-2">
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={editingProduct.isBestSeller}
                        onChange={(e) => setEditingProduct({ ...editingProduct, isBestSeller: e.target.checked })}
                        className="h-4 w-4 text-[#ff6a00] rounded"
                      />
                      <span className="ml-2 text-gray-700">बेस्ट सेलर</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={editingProduct.isNewArrival}
                        onChange={(e) => setEditingProduct({ ...editingProduct, isNewArrival: e.target.checked })}
                        className="h-4 w-4 text-[#ff6a00] rounded"
                      />
                      <span className="ml-2 text-gray-700">न्यू अराइवल</span>
                    </label>
                  </div>
                </div>
                <div className="mt-4 flex space-x-2">
                  <button
                    className="bg-green-600 text-white py-2 px-4 rounded-md"
                    onClick={updateProduct}
                    disabled={!editingProduct.category || editingProduct.imageUrls.length === 0}
                  >
                    अपडेट करें
                  </button>
                  <button
                    className="bg-gray-500 text-white py-2 px-4 rounded-md"
                    onClick={() => setEditingProduct(null)}
                  >
                    रद्द करें
                  </button>
                </div>
              </div>
            )}

            <h2 className="text-xl font-semibold mt-8 mb-4">उत्पाद सूची ({filteredProducts.length})</h2>
            <div className="overflow-x-auto">
              <table className="min-w-full bg-white">
                <thead>
                  <tr className="bg-gray-200 text-gray-600 uppercase text-sm leading-normal">
                    <th className="py-3 px-6 text-left">श्रेणी</th>
                    <th className="py-3 px-6 text-left">विवरण</th>
                    <th className="py-3 px-6 text-left">छवियाँ</th>
                    <th className="py-3 px-6 text-left">फीचर्ड</th>
                    <th className="py-3 px-6 text-center">क्रियाएं</th>
                  </tr>
                </thead>
                <tbody className="text-gray-600 text-sm">
                  {filteredProducts.map((product) => (
                    <tr key={product.id} className="border-b border-gray-200 hover:bg-gray-50">
                      <td className="py-3 px-6 text-left">{product.category}</td>
                      <td className="py-3 px-6 text-left">{product.description}</td>
                      <td className="py-3 px-6 text-left">
                        {product.imageUrls && product.imageUrls.length > 0 && (
                          <div className="flex gap-1">
                            {product.imageUrls.slice(0, 3).map((url, index) => (
                              <img
                                key={index}
                                src={url}
                                alt={`Product ${index}`}
                                className="h-10 w-10 object-cover rounded"
                              />
                            ))}
                            {product.imageUrls.length > 3 && (
                              <span className="text-xs bg-gray-200 rounded-full h-10 w-10 flex items-center justify-center">
                                +{product.imageUrls.length - 3}
                              </span>
                            )}
                          </div>
                        )}
                      </td>
                      <td className="py-3 px-6 text-left">
                        {product.isBestSeller && <span className="bg-red-100 text-red-800 text-xs font-medium px-2.5 py-0.5 rounded">बेस्ट सेलर</span>}
                        {product.isNewArrival && <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded ml-1">न्यू</span>}
                      </td>
                      <td className="py-3 px-6 text-center">
                        <button
                          className="bg-blue-500 text-white py-1 px-3 rounded-md mr-2"
                          onClick={() => editProduct(product)}
                        >
                          संपादित
                        </button>
                        <button
                          className="bg-red-500 text-white py-1 px-3 rounded-md"
                          onClick={() => deleteProduct(product.id)}
                        >
                          हटाएं
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Category Filter */}
        {activeTab === 'products' && (
          <div className="mb-4">
            <label htmlFor="categoryFilter" className="block text-sm font-medium text-gray-700 mb-1">
              श्रेणी के अनुसार फ़िल्टर करें:
            </label>
            <select
              id="categoryFilter"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full md:w-1/3 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">सभी श्रेणियाँ</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        )}
        {/* Blogs Tab */}
        {activeTab === 'blogs' && (
          <div className="p-6">
            <h2 className="text-xl font-semibold mb-4">ब्लॉग जोड़ें</h2>
            <div className="mb-4">
              <input
                type="text"
                placeholder="ब्लॉग शीर्षक"
                className="w-full p-3 border rounded-md mb-3"
                value={newBlog.title}
                onChange={(e) => setNewBlog({ ...newBlog, title: e.target.value })}
              />
              <textarea
                placeholder="ब्लॉग सामग्री"
                className="w-full p-3 border rounded-md h-32"
                value={newBlog.content}
                onChange={(e) => setNewBlog({ ...newBlog, content: e.target.value })}
              ></textarea>
            </div>
            <button
              className="bg-[#ff6a00] text-white py-2 px-6 rounded-md hover:bg-[#ff2d00] transition"
              onClick={addBlog}
            >
              ब्लॉग जोड़ें
            </button>

            {editingBlog && (
              <div className="mt-8 p-4 border rounded-lg bg-yellow-50">
                <h3 className="text-lg font-semibold mb-3">ब्लॉग संपादित करें</h3>
                <input
                  type="text"
                  className="w-full p-2 border rounded-md mb-3"
                  value={editingBlog.title}
                  onChange={(e) => setEditingBlog({ ...editingBlog, title: e.target.value })}
                />
                <textarea
                  className="w-full p-2 border rounded-md h-32 mb-3"
                  value={editingBlog.content}
                  onChange={(e) => setEditingBlog({ ...editingBlog, content: e.target.value })}
                ></textarea>
                <div className="flex space-x-2">
                  <button
                    className="bg-green-600 text-white py-2 px-4 rounded-md"
                    onClick={updateBlog}
                  >
                    अपडेट करें
                  </button>
                  <button
                    className="bg-gray-500 text-white py-2 px-4 rounded-md"
                    onClick={() => setEditingBlog(null)}
                  >
                    रद्द करें
                  </button>
                </div>
              </div>
            )}

            <h2 className="text-xl font-semibold mt-8 mb-4">ब्लॉग सूची ({blogs.length})</h2>
            <div className="space-y-4">
              {blogs.map((blog) => (
                <div key={blog.id} className="border rounded-lg p-4">
                  <h3 className="text-lg font-semibold">{blog.title}</h3>
                  <p className="text-gray-600 text-sm mt-1">{blog.date}</p>
                  <p className="mt-2 text-gray-700">{blog.content.substring(0, 100)}...</p>
                  <div className="mt-3">
                    <button
                      className="bg-blue-500 text-white py-1 px-3 rounded-md mr-2"
                      onClick={() => editBlog(blog)}
                    >
                      संपादित
                    </button>
                    <button
                      className="bg-red-500 text-white py-1 px-3 rounded-md"
                      onClick={() => deleteBlog(blog.id)}
                    >
                      हटाएं
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
    </>
  );
};

export default AdminPanel;