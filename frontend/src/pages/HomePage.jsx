// import { useEffect, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import HeroSection from '../components/HeroSection.jsx';
// import Loader from '../components/Loader.jsx';
// import ProductCard from '../components/ProductCard.jsx';
// import FeedbackMessage from '../components/FeedbackMessage.jsx';
// import { useAuth } from '../context/AuthContext.jsx';
// import api from '../services/api.js';

// const getErrorMessage = (error) => {
//   if (error?.response?.data) {
//     const data = error.response.data;
//     if (typeof data === 'string') return data;
//     if (data.detail) return data.detail;
//   }
//   return 'Unable to process your request. Please try again.';
// };

// const HomePage = () => {
//   const [content, setContent] = useState(null);
//   const [isLoading, setIsLoading] = useState(true);
//   const [error, setError] = useState('');
//   const [feedback, setFeedback] = useState({ message: '', type: 'success' });

//   const navigate = useNavigate();
//   const { isAuthenticated, refreshCart, refreshWishlist, wishlistItems } = useAuth();

//   useEffect(() => {
//     const fetchContent = async () => {
//       try {
//         const { data } = await api.get('home/');
//         setContent(data);
//       } catch (err) {
//         setError(getErrorMessage(err));
//       } finally {
//         setIsLoading(false);
//       }
//     };
//     fetchContent();
//   }, []);

//   const handleSearch = (query) => {
//     navigate(`/products?search=${encodeURIComponent(query)}`);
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
//         setFeedback({ message: `${product.name} added to wishlist.`, type: 'success' });
//       }
//       await refreshWishlist();
//     } catch (err) {
//       setFeedback({ message: getErrorMessage(err), type: 'danger' });
//     }
//   };

//   if (isLoading) {
//     return (
//       <div className="container py-5 d-flex justify-content-center">
//         <Loader />
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="container py-5">
//         <div className="alert alert-danger">{error}</div>
//       </div>
//     );
//   }

//   return (
//     <div className="container py-4">

//       {/* 🔔 FEEDBACK MESSAGE */}
//       <FeedbackMessage
//         type={feedback.type}
//         message={feedback.message}
//         onClose={() => setFeedback({ message: '', type: 'success' })}
//       />

//       {/* 🎯 HERO SECTION */}
//       {content && <HeroSection content={content} onSearch={handleSearch} />}

//       {/* 🎀 JOIN USERS SECTION */}
//       <section className="bg-danger-subtle py-5 my-5 rounded-4">
//         <div className="container text-center">
//           <div className="d-flex justify-content-center mb-4">
//             <div className="d-flex">
//               <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROX2bt0q8uPMAjY8UJkMiKYJfPOCuMwrbx8g&s"
//                 alt="Customer 1" className="rounded-circle border border-4 border-white me-n3" width="80" height="80" />
//               <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxbm_70jiwCHjGf6X8RKLVz604FdBdrbb_jg&s"
//                 alt="Customer 2" className="rounded-circle border border-4 border-white me-n3" width="80" height="80" />
//               <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTn_wcilnQgqExUvPXg2m4TduqQFy2HJUrycw&s"
//                 alt="Customer 3" className="rounded-circle border border-4 border-white me-n3" width="80" height="80" />
//               <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFHKAOE-7ze_BU6MoZB39yV55TWXrWnYLF4w&s"
//                 alt="Customer 4" className="rounded-circle border border-4 border-white" width="80" height="80" />
//             </div>
//           </div>

//           <h2 className="fw-bold display-6 mb-3">
//             Join <span className="border-bottom border-4 border-danger">5,000+</span> Beauty Lovers 💄
//           </h2>
//           <p className="lead text-secondary mx-auto mb-4" style={{ maxWidth: "600px" }}>
//             Step into a world of radiance. Join our beauty community and shine every day!
//           </p>

//           <button className="btn btn-danger btn-lg rounded-pill px-4 py-2 shadow-sm">Join Now</button>
//         </div>
//       </section>

//       {/* ❓ FAQ SECTION */}
//       <section className="mb-5">
//         <h2 className="fw-bold mb-3">Frequently Asked Questions</h2>
//         <div className="accordion" id="faqAccordion">
//           {[
//             { q: "Are your products cruelty-free?", a: "Yes! All our cosmetics are 100% cruelty-free." },
//             { q: "Do you offer fast delivery?", a: "We provide 2–5 day express delivery across India." },
//             { q: "Can I return a product?", a: "Yes, unopened products can be returned within 7 days." },
//           ].map((item, index) => (
//             <div className="accordion-item mb-2 shadow-sm" key={index}>
//               <h2 className="accordion-header">
//                 <button
//                   className="accordion-button collapsed fw-semibold"
//                   data-bs-toggle="collapse"
//                   data-bs-target={`#faq${index}`}
//                 >
//                   {item.q}
//                 </button>
//               </h2>
//               <div id={`faq${index}`} className="accordion-collapse collapse">
//                 <div className="accordion-body text-muted">{item.a}</div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* 👩‍💼 TEAM SECTION */}
//       <section className="py-5" style={{ background: "linear-gradient(135deg, #ffe6f2, #fff0f5)" }}>
//         <div className="container text-center">
//           <h2 className="fw-bold mb-4 text-danger">👩‍💼 Meet Our Team</h2>
//           <div className="row justify-content-center">
//             {[
//               {
//                 name: "Vineeta Singh",
//                 role: "Founder & CEO",
//                 img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRc_Cu3GCZxO5a0gT_Rz7PeuLLiPE0XJ8Uaaw&s",
//               },
//               {
//                 name: "Kaushik",
//                 role: "Product Manager",
//                 img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCXsOxjeI37Qp95FeznqxxK939zwrCKBsXUg&s",
//               },
//               {
//                 name: "Shrutika Arjun",
//                 role: "Lead Designer",
//                 img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKCXd3yKsQgIzD8MCAW6W50bjbApVaGBLbUQ&s",
//               },
//             ].map((member, index) => (
//               <div className="col-md-4 mb-4" key={index}>
//                 <div
//                   className="card border-0 shadow-lg p-4 h-100"
//                   style={{ borderRadius: "20px", transition: "0.3s" }}
//                   onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
//                   onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
//                 >
//                   <img
//                     src={member.img}
//                     alt={member.name}
//                     className="rounded-circle mb-3 mx-auto border border-3 border-white"
//                     style={{ width: "120px", height: "120px", objectFit: "cover" }}
//                   />
//                   <h5 className="fw-bold">{member.name}</h5>
//                   <p className="text-muted">{member.role}</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ⭐ FEATURED PRODUCTS */}
//       <section className="mb-5">
//         <h2 className="h3 mb-3">Featured Beauty Staples</h2>

//         <div className="row g-4">
//           {(content?.featuredProducts || []).map((product) => (
//             <div key={product.id} className="col-sm-6 col-lg-3">
//               <ProductCard
//                 product={product}
//                 onAddToCart={handleAddToCart}
//                 onToggleWishlist={handleToggleWishlist}
//                 isWishlisted={wishlistItems.some((item) => item.product.id === product.id)}
//               />
//             </div>
//           ))}
//         </div>

//         {content?.featuredProducts?.length === 0 && (
//           <p className="text-muted">Featured products will appear here once added.</p>
//         )}
//       </section>

//     </div>
//   );
// };

// export default HomePage;


import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import HeroSection from '../components/HeroSection.jsx';
import Loader from '../components/Loader.jsx';
import ProductCard from '../components/ProductCard.jsx';
import FeedbackMessage from '../components/FeedbackMessage.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import api from '../services/api.js';

const getErrorMessage = (error) => {
  if (error?.response?.data) {
    const data = error.response.data;
    if (typeof data === 'string') return data;
    if (data.detail) return data.detail;
  }
  return 'Unable to process your request. Please try again.';
};

const HomePage = () => {
  const [content, setContent] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState({ message: '', type: 'success' });

  const navigate = useNavigate();
  const { isAuthenticated, refreshCart, refreshWishlist, wishlistItems = [] } = useAuth();

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const { data } = await api.get('home/');
        setContent(data);
      } catch (err) {
        setError(getErrorMessage(err));
      } finally {
        setIsLoading(false);
      }
    };
    fetchContent();
  }, []);

  const handleSearch = (query) => {
    navigate(`/products?search=${encodeURIComponent(query)}`);
  };

  const handleAddToCart = async (product) => {
    if (!isAuthenticated) {
      navigate('/signin');
      return;
    }
    try {
      await api.post('cart/', { product_id: product.id, quantity: 1 });
      await refreshCart();
      setFeedback({ message: `${product.name} added to cart.`, type: 'success' });
    } catch (err) {
      setFeedback({ message: getErrorMessage(err), type: 'danger' });
    }
  };

  const handleToggleWishlist = async (product) => {
    if (!isAuthenticated) {
      navigate('/signin');
      return;
    }
    try {
      const existingItem = wishlistItems.find((item) => item.product?.id === product.id);
      if (existingItem) {
        await api.delete(`wishlist/${existingItem.id}/`);
        setFeedback({ message: `${product.name} removed from wishlist.`, type: 'warning' });
      } else {
        await api.post('wishlist/', { product_id: product.id });
        setFeedback({ message: `${product.name} added to wishlist.`, type: 'success' });
      }
      await refreshWishlist();
    } catch (err) {
      setFeedback({ message: getErrorMessage(err), type: 'danger' });
    }
  };

  if (isLoading) {
    return (
      <div className="container py-5 d-flex justify-content-center">
        <Loader />
      </div>
    );
  }

  if (error) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger">{error}</div>
      </div>
    );
  }

  return (
    <div className="container py-4">
      {/* 🔔 FEEDBACK MESSAGE */}
      <FeedbackMessage
        type={feedback.type}
        message={feedback.message}
        onClose={() => setFeedback({ message: '', type: 'success' })}
      />

      {/* 🎯 HERO SECTION */}
      {content && <HeroSection content={content} onSearch={handleSearch} />}

      {/* 🎀 JOIN USERS SECTION */}
      <section className="bg-danger-subtle py-5 my-5 rounded-4">
        <div className="container text-center">
          <div className="d-flex justify-content-center mb-4">
            <div className="d-flex">
              {[
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROX2bt0q8uPMAjY8UJkMiKYJfPOCuMwrbx8g&s",
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxbm_70jiwCHjGf6X8RKLVz604FdBdrbb_jg&s",
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTn_wcilnQgqExUvPXg2m4TduqQFy2HJUrycw&s",
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFHKAOE-7ze_BU6MoZB39yV55TWXrWnYLF4w&s",
              ].map((src, index) => (
                <img
                  key={index}
                  src={src}
                  alt={`Customer ${index + 1}`}
                  className="rounded-circle border border-4 border-white me-n3"
                  width="80"
                  height="80"
                />
              ))}
            </div>
          </div>
          <h2 className="fw-bold display-6 mb-3">
            Join <span className="border-bottom border-4 border-danger">5,000+</span> Beauty Lovers 💄
          </h2>
          <p className="lead text-secondary mx-auto mb-4" style={{ maxWidth: "600px" }}>
            Step into a world of radiance. Join our beauty community and shine every day!
          </p>
          <button className="btn btn-danger btn-lg rounded-pill px-4 py-2 shadow-sm">Join Now</button>
        </div>
      </section>

      {/* ❓ FAQ SECTION */}
      <section className="mb-5">
        <h2 className="fw-bold mb-3">Frequently Asked Questions</h2>
        <div className="accordion" id="faqAccordion">
          {[
            { q: "Are your products cruelty-free?", a: "Yes! All our cosmetics are 100% cruelty-free." },
            { q: "Do you offer fast delivery?", a: "We provide 2–5 day express delivery across India." },
            { q: "Can I return a product?", a: "Yes, unopened products can be returned within 7 days." },
          ].map((item, index) => (
            <div className="accordion-item mb-2 shadow-sm" key={index}>
              <h2 className="accordion-header">
                <button
                  className="accordion-button collapsed fw-semibold"
                  data-bs-toggle="collapse"
                  data-bs-target={`#faq${index}`}
                >
                  {item.q}
                </button>
              </h2>
              <div id={`faq${index}`} className="accordion-collapse collapse">
                <div className="accordion-body text-muted">{item.a}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 👩‍💼 TEAM SECTION */}
      <section className="py-5" style={{ background: "linear-gradient(135deg, #ffe6f2, #fff0f5)" }}>
        <div className="container text-center">
          <h2 className="fw-bold mb-4 text-danger">👩‍💼 Meet Our Team</h2>
          <div className="row justify-content-center">
            {[
              { name: "Vineeta Singh", role: "Founder & CEO", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRc_Cu3GCZxO5a0gT_Rz7PeuLLiPE0XJ8Uaaw&s" },
              { name: "Kaushik", role: "Product Manager", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCXsOxjeI37Qp95FeznqxxK939zwrCKBsXUg&s" },
              { name: "Shrutika Arjun", role: "Lead Designer", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKCXd3yKsQgIzD8MCAW6W50bjbApVaGBLbUQ&s" },
            ].map((member, index) => (
              <div className="col-md-4 mb-4" key={index}>
                <div
                  className="card border-0 shadow-lg p-4 h-100"
                  style={{ borderRadius: "20px", transition: "0.3s" }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                >
                  <img
                    src={member.img}
                    alt={member.name}
                    className="rounded-circle mb-3 mx-auto border border-3 border-white"
                    style={{ width: "120px", height: "120px", objectFit: "cover" }}
                  />
                  <h5 className="fw-bold">{member.name}</h5>
                  <p className="text-muted">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ⭐ FEATURED PRODUCTS */}
      <section className="mb-5">
        <h2 className="h3 mb-3">Featured Beauty Staples</h2>
        <div className="row g-4">
          {(content?.featuredProducts || []).map((product) => (
            <div key={product.id} className="col-sm-6 col-lg-3">
              <ProductCard
                product={product}
                onAddToCart={handleAddToCart}
                onToggleWishlist={handleToggleWishlist}
                isWishlisted={wishlistItems?.some((item) => item.product?.id === product.id)}
              />
            </div>
          ))}
        </div>
        {(content?.featuredProducts?.length || 0) === 0 && (
          <p className="text-muted">Featured products will appear here once added.</p>
        )}
      </section>
    </div>
  );
};

export default HomePage;
