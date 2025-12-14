// import { useCallback, useEffect, useMemo, useState } from 'react';
// import { useLocation, useNavigate } from 'react-router-dom';
// import FeedbackMessage from '../components/FeedbackMessage.jsx';
// import Loader from '../components/Loader.jsx';
// import ProductCard from '../components/ProductCard.jsx';
// import { useAuth } from '../context/AuthContext.jsx';
// import api from '../services/api.js';

// const getErrorMessage = (error) => {
//   if (error?.response?.data?.detail) {
//     return error.response.data.detail;
//   }
//   return 'Could not load products, please try again.';
// };

// const ProductsPage = () => {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const { isAuthenticated, refreshCart, refreshWishlist, wishlistItems } = useAuth();

//   const params = useMemo(() => new URLSearchParams(location.search), [location.search]);

//   const [products, setProducts] = useState([]);
//   const [categories, setCategories] = useState([]);
//   const [selectedCategory, setSelectedCategory] = useState(params.get('category') || '');
//   const [searchTerm, setSearchTerm] = useState(params.get('search') || '');
//   const [ordering, setOrdering] = useState(params.get('ordering') || '');
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');
//   const [feedback, setFeedback] = useState({ message: '', type: 'success' });

//   const syncUrl = useCallback(
//     (newValues) => {
//       const query = new URLSearchParams(location.search);
//       Object.entries(newValues).forEach(([key, value]) => {
//         if (value) {
//           query.set(key, value);
//         } else {
//           query.delete(key);
//         }
//       });
//       navigate({ pathname: location.pathname, search: query.toString() ? `?${query}` : '' }, { replace: true });
//     },
//     [location.pathname, location.search, navigate],
//   );

//   const fetchCategories = useCallback(async () => {
//     try {
//       const { data } = await api.get('categories/');
//       setCategories(data);
//     } catch {
//       /* categories optional */
//     }
//   }, []);

//   const fetchProducts = useCallback(async () => {
//     setLoading(true);
//     setError('');
//     try {
//       const { data } = await api.get('products/', {
//         params: {
//           ...(selectedCategory ? { category: selectedCategory } : {}),
//           ...(searchTerm ? { search: searchTerm } : {}),
//           ...(ordering ? { ordering } : {}),
//         },
//       });
//       setProducts(data);
//     } catch (err) {
//       setError(getErrorMessage(err));
//     } finally {
//       setLoading(false);
//     }
//   }, [ordering, searchTerm, selectedCategory]);

//   useEffect(() => {
//     fetchCategories();
//   }, [fetchCategories]);

//   useEffect(() => {
//     fetchProducts();
//   }, [fetchProducts]);

//   useEffect(() => {
//     setSelectedCategory(params.get('category') || '');
//     setSearchTerm(params.get('search') || '');
//     setOrdering(params.get('ordering') || '');
//   }, [params]);

//   const handleCategoryChange = (slug) => {
//     const newValue = selectedCategory === slug ? '' : slug;
//     setSelectedCategory(newValue);
//     syncUrl({ category: newValue });
//   };

//   const handleSearchSubmit = (event) => {
//     event.preventDefault();
//     syncUrl({ search: searchTerm });
//   };

//   const handleOrderingChange = (event) => {
//     const value = event.target.value;
//     setOrdering(value);
//     syncUrl({ ordering: value });
//   };

//   const handleAddToCart = async (product) => {
//     if (!isAuthenticated) {
//       navigate('/signin');
//       return;
//     }
//     try {
//       await api.post('cart/', { product_id: product.id, quantity: 1 });
//       await refreshCart();
//       setFeedback({ message: `${product.name} added to cart.`, type: 'success' });
//     } catch (err) {
//       setFeedback({ message: getErrorMessage(err), type: 'danger' });
//     }
//   };

//   const handleToggleWishlist = async (product) => {
//     if (!isAuthenticated) {
//       navigate('/signin');
//       return;
//     }
//     try {
//       const existingItem = wishlistItems.find((item) => item.product.id === product.id);
//       if (existingItem) {
//         await api.delete(`wishlist/${existingItem.id}/`);
//         setFeedback({ message: `${product.name} removed from wishlist.`, type: 'warning' });
//       } else {
//         await api.post('wishlist/', { product_id: product.id });
//         setFeedback({ message: `${product.name} saved to wishlist.`, type: 'success' });
//       }
//       await refreshWishlist();
//     } catch (err) {
//       setFeedback({ message: getErrorMessage(err), type: 'danger' });
//     }
//   };

//   return (
//     <div className="container py-5">
//       <h1 className="h2 mb-4">Explore Cosmetics for Every Ritual</h1>
//       <FeedbackMessage
//         type={feedback.type}
//         message={feedback.message}
//         onClose={() => setFeedback({ message: '', type: 'success' })}
//       />

//       <div className="row g-4">
//         <aside className="col-lg-3">
//           <div className="border rounded-4 p-3 shadow-sm mb-4">
//             <h2 className="h5">Categories</h2>
//             <div className="d-flex flex-column gap-2">
//               {categories.map((category) => (
//                 <button
//                   key={category.id}
//                   type="button"
//                   className={`btn btn-sm ${selectedCategory === category.slug ? 'btn-primary' : 'btn-outline-primary'}`}
//                   onClick={() => handleCategoryChange(category.slug)}
//                 >
//                   {category.name}
//                 </button>
//               ))}
//               {categories.length === 0 && <p className="text-muted small">Categories will appear here once created.</p>}
//             </div>
//           </div>

//           <div className="border rounded-4 p-3 shadow-sm">
//             <h2 className="h5">Sort by</h2>
//             <select className="form-select" value={ordering} onChange={handleOrderingChange}>
//               <option value="">Recommended</option>
//               <option value="price">Price: Low to High</option>
//               <option value="-price">Price: High to Low</option>
//               <option value="-created_at">Newest</option>
//               <option value="name">Name A-Z</option>
//             </select>
//           </div>
//         </aside>

//         <main className="col-lg-9">
//           <form className="row g-2 align-items-center mb-4" onSubmit={handleSearchSubmit}>
//             <div className="col-md-10">
//               <input
//                 type="search"
//                 className="form-control"
//                 placeholder="Search for skin, hair, nail, fragrance essentials..."
//                 value={searchTerm}
//                 onChange={(event) => setSearchTerm(event.target.value)}
//               />
//             </div>
//             <div className="col-md-2 d-grid">
//               <button type="submit" className="btn btn-primary">
//                 Search
//               </button>
//             </div>
//           </form>

//           {loading ? (
//             <div className="d-flex justify-content-center py-5">
//               <Loader />
//             </div>
//           ) : error ? (
//             <div className="alert alert-danger" role="alert">
//               {error}
//             </div>
//           ) : products.length === 0 ? (
//             <p className="text-muted">No products match your filters yet. Try adjusting your search.</p>
//           ) : (
//             <div className="row g-4">
//               {products.map((product) => (
//                 <div key={product.id} className="col-sm-6 col-xl-4">
//                   <ProductCard
//                     product={product}
//                     onAddToCart={handleAddToCart}
//                     onToggleWishlist={handleToggleWishlist}
//                     isWishlisted={wishlistItems.some((item) => item.product.id === product.id)}
             
//                   />
//                 </div>
//               ))}
//             </div>
//           )}
//         </main>
//       </div>
//     </div>
//   );
// };

// export default ProductsPage;

// import { useCallback, useEffect, useMemo, useState } from 'react';
// import { useLocation, useNavigate } from 'react-router-dom';
// import FeedbackMessage from '../components/FeedbackMessage.jsx';
// import Loader from '../components/Loader.jsx';
// import ProductCard from '../components/ProductCard.jsx';
// import { useAuth } from '../context/AuthContext.jsx';
// import api from '../services/api.js';

// const getErrorMessage = (error) => {
//   if (error?.response?.data?.detail) {
//     return error.response.data.detail;
//   }
//   return 'Could not load products, please try again.';
// };

// const ProductsPage = () => {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const { isAuthenticated, refreshCart, refreshWishlist, wishlistItems } = useAuth();

//   const params = useMemo(() => new URLSearchParams(location.search), [location.search]);

//   const [products, setProducts] = useState([]);
//   const [categories, setCategories] = useState([]);
//   const [selectedCategory, setSelectedCategory] = useState(params.get('category') || '');
//   const [searchTerm, setSearchTerm] = useState(params.get('search') || '');
//   const [ordering, setOrdering] = useState(params.get('ordering') || '');
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');
//   const [feedback, setFeedback] = useState({ message: '', type: 'success' });

//   const syncUrl = useCallback(
//     (newValues) => {
//       const query = new URLSearchParams(location.search);
//       Object.entries(newValues).forEach(([key, value]) => {
//         if (value) {
//           query.set(key, value);
//         } else {
//           query.delete(key);
//         }
//       });
//       navigate({ pathname: location.pathname, search: query.toString() ? `?${query}` : '' }, { replace: true });
//     },
//     [location.pathname, location.search, navigate],
//   );

//   const fetchCategories = useCallback(async () => {
//     try {
//       const { data } = await api.get('categories/');
//       setCategories(data);
//     } catch {
//       /* categories optional */
//     }
//   }, []);

//   const fetchProducts = useCallback(async () => {
//     setLoading(true);
//     setError('');
//     try {
//       const { data } = await api.get('products/', {
//         params: {
//           ...(selectedCategory ? { category: selectedCategory } : {}),
//           ...(searchTerm ? { search: searchTerm } : {}),
//           ...(ordering ? { ordering } : {}),
//         },
//       });
//       setProducts(data);
//     } catch (err) {
//       setError(getErrorMessage(err));
//     } finally {
//       setLoading(false);
//     }
//   }, [ordering, searchTerm, selectedCategory]);

//   useEffect(() => {
//     fetchCategories();
//   }, [fetchCategories]);

//   useEffect(() => {
//     fetchProducts();
//   }, [fetchProducts]);

//   useEffect(() => {
//     setSelectedCategory(params.get('category') || '');
//     setSearchTerm(params.get('search') || '');
//     setOrdering(params.get('ordering') || '');
//   }, [params]);

//   const handleCategoryChange = (slug) => {
//     const newValue = selectedCategory === slug ? '' : slug;
//     setSelectedCategory(newValue);
//     syncUrl({ category: newValue });
//   };

//   const handleSearchSubmit = (event) => {
//     event.preventDefault();
//     syncUrl({ search: searchTerm });
//   };

//   const handleOrderingChange = (event) => {
//     const value = event.target.value;
//     setOrdering(value);
//     syncUrl({ ordering: value });
//   };

//   const handleAddToCart = async (product) => {
//     if (!isAuthenticated) {
//       navigate('/signin');
//       return;
//     }
//     try {
//       await api.post('cart/', { product_id: product.id, quantity: 1 });
//       await refreshCart();
//       setFeedback({ message: `${product.name} added to cart.`, type: 'success' });
//     } catch (err) {
//       setFeedback({ message: getErrorMessage(err), type: 'danger' });
//     }
//   };

//   const handleToggleWishlist = async (product) => {
//     if (!isAuthenticated) {
//       navigate('/signin');
//       return;
//     }
//     try {
//       const existingItem = (wishlistItems || []).find((item) => item.product.id === product.id);
//       if (existingItem) {
//         await api.delete(`wishlist/${existingItem.id}/`);
//         setFeedback({ message: `${product.name} removed from wishlist.`, type: 'warning' });
//       } else {
//         await api.post('wishlist/', { product_id: product.id });
//         setFeedback({ message: `${product.name} saved to wishlist.`, type: 'success' });
//       }
//       await refreshWishlist();
//     } catch (err) {
//       setFeedback({ message: getErrorMessage(err), type: 'danger' });
//     }
//   };

//   return (
//     <div className="container py-5">
//       <h1 className="h2 mb-4">Explore Cosmetics for Every Ritual</h1>
//       <FeedbackMessage
//         type={feedback.type}
//         message={feedback.message}
//         onClose={() => setFeedback({ message: '', type: 'success' })}
//       />

//       <div className="row g-4">
//         <aside className="col-lg-3">
//           <div className="border rounded-4 p-3 shadow-sm mb-4">
//             <h2 className="h5">Categories</h2>
//             <div className="d-flex flex-column gap-2">
//               {categories.map((category) => (
//                 <button
//                   key={category.id}
//                   type="button"
//                   className={`btn btn-sm ${selectedCategory === category.slug ? 'btn-primary' : 'btn-outline-primary'}`}
//                   onClick={() => handleCategoryChange(category.slug)}
//                 >
//                   {category.name}
//                 </button>
//               ))}
//               {categories.length === 0 && <p className="text-muted small">Categories will appear here once created.</p>}
//             </div>
//           </div>

//           <div className="border rounded-4 p-3 shadow-sm">
//             <h2 className="h5">Sort by</h2>
//             <select className="form-select" value={ordering} onChange={handleOrderingChange}>
//               <option value="">Recommended</option>
//               <option value="price">Price: Low to High</option>
//               <option value="-price">Price: High to Low</option>
//               <option value="-created_at">Newest</option>
//               <option value="name">Name A-Z</option>
//             </select>
//           </div>
//         </aside>

//         <main className="col-lg-9">
//           <form className="row g-2 align-items-center mb-4" onSubmit={handleSearchSubmit}>
//             <div className="col-md-10">
//               <input
//                 type="search"
//                 className="form-control"
//                 placeholder="Search for skin, hair, nail, fragrance essentials..."
//                 value={searchTerm}
//                 onChange={(event) => setSearchTerm(event.target.value)}
//               />
//             </div>
//             <div className="col-md-2 d-grid">
//               <button type="submit" className="btn btn-primary">
//                 Search
//               </button>
//             </div>
//           </form>

//           {loading ? (
//             <div className="d-flex justify-content-center py-5">
//               <Loader />
//             </div>
//           ) : error ? (
//             <div className="alert alert-danger" role="alert">
//               {error}
//             </div>
//           ) : products.length === 0 ? (
//             <p className="text-muted">No products match your filters yet. Try adjusting your search.</p>
//           ) : (
//             <div className="row g-4">
//               {products.map((product) => (
//                 <div key={product.id} className="col-sm-6 col-xl-4">
//                   <ProductCard
//                     product={product}
//                     onAddToCart={handleAddToCart}
//                     onToggleWishlist={handleToggleWishlist}
//                     isWishlisted={(wishlistItems || []).some((item) => item.product.id === product.id)}
//                   />
//                 </div>
//               ))}
//             </div>
//           )}
//         </main>
//       </div>
//     </div>
//   );
// };

// // export default ProductsPage;
// import { useCallback, useEffect, useMemo, useState } from 'react';
// import { useLocation, useNavigate } from 'react-router-dom';
// import FeedbackMessage from '../components/FeedbackMessage.jsx';
// import Loader from '../components/Loader.jsx';
// import ProductCard from '../components/ProductCard.jsx';
// import { useAuth } from '../context/AuthContext.jsx';
// import api from '../services/api.js';

// const getErrorMessage = (error) => error?.response?.data?.detail || 'Could not load products, please try again.';

// const ProductsPage = () => {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const { isAuthenticated, refreshCart, refreshWishlist, wishlistItems } = useAuth();

//   const params = useMemo(() => new URLSearchParams(location.search), [location.search]);

//   const [products, setProducts] = useState([]);
//   const [categories, setCategories] = useState([]);
//   const [selectedCategory, setSelectedCategory] = useState(params.get('category') || '');
//   const [searchTerm, setSearchTerm] = useState(params.get('search') || '');
//   const [ordering, setOrdering] = useState(params.get('ordering') || '');
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');
//   const [feedback, setFeedback] = useState({ message: '', type: 'success' });

//   const syncUrl = useCallback((newValues) => {
//     const query = new URLSearchParams(location.search);
//     Object.entries(newValues).forEach(([key, value]) => value ? query.set(key, value) : query.delete(key));
//     navigate({ pathname: location.pathname, search: query.toString() ? `?${query}` : '' }, { replace: true });
//   }, [location.pathname, location.search, navigate]);

//   const fetchCategories = useCallback(async () => {
//     try { const { data } = await api.get('categories/'); setCategories(data); } catch {}
//   }, []);

//   const fetchProducts = useCallback(async () => {
//     setLoading(true); setError('');
//     try {
//       const { data } = await api.get('products/', {
//         params: {
//           ...(selectedCategory ? { category: selectedCategory } : {}),
//           ...(searchTerm ? { search: searchTerm } : {}),
//           ...(ordering ? { ordering } : {}),
//         },
//       });
//       setProducts(data);
//     } catch (err) { setError(getErrorMessage(err)); }
//     finally { setLoading(false); }
//   }, [ordering, searchTerm, selectedCategory]);

//   useEffect(() => { fetchCategories(); }, [fetchCategories]);
//   useEffect(() => { fetchProducts(); }, [fetchProducts]);

//   useEffect(() => {
//     setSelectedCategory(params.get('category') || '');
//     setSearchTerm(params.get('search') || '');
//     setOrdering(params.get('ordering') || '');
//   }, [params]);

//   const handleCategoryChange = (slug) => { const newValue = selectedCategory === slug ? '' : slug; setSelectedCategory(newValue); syncUrl({ category: newValue }); };
//   const handleSearchSubmit = (e) => { e.preventDefault(); syncUrl({ search: searchTerm }); };
//   const handleOrderingChange = (e) => { const value = e.target.value; setOrdering(value); syncUrl({ ordering: value }); };

//   const handleAddToCart = async (product) => {
//     if (!isAuthenticated) { navigate('/signin'); return; }
//     try { await api.post('cart/', { product_id: product.id, quantity: 1 }); await refreshCart(); setFeedback({ message: `${product.name} added to cart.`, type: 'success' }); }
//     catch (err) { setFeedback({ message: getErrorMessage(err), type: 'danger' }); }
//   };

//   const handleToggleWishlist = async (product) => {
//     if (!isAuthenticated) { navigate('/signin'); return; }
//     try {
//       const existingItem = (wishlistItems || []).find((item) => item.product.id === product.id);
//       if (existingItem) { await api.delete(`wishlist/${existingItem.id}/`); setFeedback({ message: `${product.name} removed from wishlist.`, type: 'warning' }); }
//       else { await api.post('wishlist/', { product_id: product.id }); setFeedback({ message: `${product.name} saved to wishlist.`, type: 'success' }); }
//       await refreshWishlist();
//     } catch (err) { setFeedback({ message: getErrorMessage(err), type: 'danger' }); }
//   };

//   return (
//     <div className="container py-5">
//       <h1 className="h2 mb-4">Explore Cosmetics for Every Ritual</h1>
//       <FeedbackMessage type={feedback.type} message={feedback.message} onClose={() => setFeedback({ message: '', type: 'success' })} />

//       <div className="row g-4">
//         <aside className="col-lg-3">
//           <div className="border rounded-4 p-3 shadow-sm mb-4">
//             <h2 className="h5">Categories</h2>
//             <div className="d-flex flex-column gap-2">
//               {categories.map((category) => (
//                 <button key={category.id} type="button" className={`btn btn-sm ${selectedCategory === category.slug ? 'btn-primary' : 'btn-outline-primary'}`} onClick={() => handleCategoryChange(category.slug)}>{category.name}</button>
//               ))}
//               {categories.length === 0 && <p className="text-muted small">Categories will appear here once created.</p>}
//             </div>
//           </div>

//           <div className="border rounded-4 p-3 shadow-sm">
//             <h2 className="h5">Sort by</h2>
//             <select className="form-select" value={ordering} onChange={handleOrderingChange}>
//               <option value="">Recommended</option>
//               <option value="price">Price: Low to High</option>
//               <option value="-price">Price: High to Low</option>
//               <option value="-created_at">Newest</option>
//               <option value="name">Name A-Z</option>
//             </select>
//           </div>
//         </aside>

//         <main className="col-lg-9">
//           <form className="row g-2 align-items-center mb-4" onSubmit={handleSearchSubmit}>
//             <div className="col-md-10"><input type="search" className="form-control" placeholder="Search for skin, hair, nail, fragrance essentials..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} /></div>
//             <div className="col-md-2 d-grid"><button type="submit" className="btn btn-primary">Search</button></div>
//           </form>

//           {loading ? (<div className="d-flex justify-content-center py-5"><Loader /></div>)
//             : error ? (<div className="alert alert-danger">{error}</div>)
//             : products.length === 0 ? (<p className="text-muted">No products match your filters yet.</p>)
//             : (<div className="row g-4">
//               {products.map((product) => (
//                 <div key={product.id} className="col-sm-6 col-xl-4">
//                   <ProductCard
//                     product={product}
//                     onAddToCart={handleAddToCart}
//                     onToggleWishlist={handleToggleWishlist}
//                     isWishlisted={(wishlistItems || []).some((item) => item.product.id === product.id)}
//                   />
//                 </div>
//               ))}
//             </div>)
//           }
//         </main>
//       </div>
//     </div>
//   );
// };

// export default ProductsPage;
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import FeedbackMessage from '../components/FeedbackMessage.jsx';
import Loader from '../components/Loader.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import api from '../services/api.js';

const getErrorMessage = (error) => error?.response?.data?.detail || 'Could not load products, please try again.';

const ProductsPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, refreshCart, refreshWishlist, wishlistItems } = useAuth();

  const params = useMemo(() => new URLSearchParams(location.search), [location.search]);

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(params.get('category') || '');
  const [searchTerm, setSearchTerm] = useState(params.get('search') || '');
  const [ordering, setOrdering] = useState(params.get('ordering') || '');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState({ message: '', type: 'success' });

  const syncUrl = useCallback((newValues) => {
    const query = new URLSearchParams(location.search);
    Object.entries(newValues).forEach(([key, value]) => value ? query.set(key, value) : query.delete(key));
    navigate({ pathname: location.pathname, search: query.toString() ? `?${query}` : '' }, { replace: true });
  }, [location.pathname, location.search, navigate]);

  const fetchCategories = useCallback(async () => {
    try {
      const { data } = await api.get('categories/');
      setCategories(data);
    } catch {}
  }, []);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const { data } = await api.get('products/', {
        params: {
          ...(selectedCategory ? { category: selectedCategory } : {}),
          ...(searchTerm ? { search: searchTerm } : {}),
          ...(ordering ? { ordering } : {}),
        },
      });

      // ⭐ Ensure rating & reviews exist
      const mapped = data.map(p => ({
        ...p,
        average_rating: p.average_rating || 0,
        reviews: p.reviews || []
      }));

      setProducts(mapped);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [selectedCategory, searchTerm, ordering]);

  useEffect(() => { fetchCategories(); }, [fetchCategories]);
  useEffect(() => { fetchProducts(); }, [fetchProducts]);

  useEffect(() => {
    setSelectedCategory(params.get('category') || '');
    setSearchTerm(params.get('search') || '');
    setOrdering(params.get('ordering') || '');
  }, [params]);

  const handleCategoryChange = (slug) => {
    const newValue = selectedCategory === slug ? '' : slug;
    setSelectedCategory(newValue);
    syncUrl({ category: newValue });
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    syncUrl({ search: searchTerm });
  };

  const handleOrderingChange = (e) => {
    const value = e.target.value;
    setOrdering(value);
    syncUrl({ ordering: value });
  };

  const handleAddToCart = async (product) => {
    if (!isAuthenticated) { navigate('/signin'); return; }
    try {
      await api.post('cart/', { product_id: product.id, quantity: 1 });
      await refreshCart();
      setFeedback({ message: `${product.name} added to cart.`, type: 'success' });
    } catch (err) {
      setFeedback({ message: getErrorMessage(err), type: 'danger' });
    }
  };

  const handleToggleWishlist = async (product) => {
    if (!isAuthenticated) { navigate('/signin'); return; }
    try {
      const existingItem = (wishlistItems || []).find((item) => item.product.id === product.id);
      if (existingItem) {
        await api.delete(`wishlist/${existingItem.id}/`);
        setFeedback({ message: `${product.name} removed from wishlist.`, type: 'warning' });
      } else {
        await api.post('wishlist/', { product_id: product.id });
        setFeedback({ message: `${product.name} saved to wishlist.`, type: 'success' });
      }
      await refreshWishlist();
    } catch (err) {
      setFeedback({ message: getErrorMessage(err), type: 'danger' });
    }
  };

  return (
    <div className="container py-5">
      <h1 className="h2 mb-4">Explore Cosmetics for Every Ritual</h1>

      <FeedbackMessage type={feedback.type} message={feedback.message} onClose={() => setFeedback({ message: '', type: 'success' })} />

      <div className="row g-4">
        <aside className="col-lg-3">
          <div className="border rounded-4 p-3 shadow-sm mb-4">
            <h2 className="h5">Categories</h2>
            <div className="d-flex flex-column gap-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  className={`btn btn-sm ${selectedCategory === category.slug ? 'btn-primary' : 'btn-outline-primary'}`}
                  onClick={() => handleCategoryChange(category.slug)}
                >
                  {category.name}
                </button>
              ))}
              {categories.length === 0 && <p className="text-muted small">Categories will appear here once created.</p>}
            </div>
          </div>

          <div className="border rounded-4 p-3 shadow-sm">
            <h2 className="h5">Sort by</h2>
            <select className="form-select" value={ordering} onChange={handleOrderingChange}>
              <option value="">Recommended</option>
              <option value="price">Price: Low to High</option>
              <option value="-price">Price: High to Low</option>
              <option value="-created_at">Newest</option>
              <option value="name">Name A-Z</option>
            </select>
          </div>
        </aside>

        <main className="col-lg-9">
          <form className="row g-2 align-items-center mb-4" onSubmit={handleSearchSubmit}>
            <div className="col-md-10">
              <input
                type="search"
                className="form-control"
                placeholder="Search for skin, hair, nail, fragrance essentials..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="col-md-2 d-grid">
              <button type="submit" className="btn btn-primary">Search</button>
            </div>
          </form>

          {loading ? (
            <div className="d-flex justify-content-center py-5"><Loader /></div>
          ) : error ? (
            <div className="alert alert-danger">{error}</div>
          ) : products.length === 0 ? (
            <p className="text-muted">No products match your filters yet.</p>
          ) : (
            <div className="row g-4">
              {products.map((product) => (
                <div key={product.id} className="col-sm-6 col-xl-4">
                  <ProductCard
                    product={product}
                    onAddToCart={handleAddToCart}
                    onToggleWishlist={handleToggleWishlist}
                    isWishlisted={(wishlistItems || []).some((item) => item.product.id === product.id)}
                  />
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default ProductsPage;
