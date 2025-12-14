// import { useState } from 'react';
// import { FaHeart, FaRegHeart } from 'react-icons/fa';

// const MEDIA_BASE_URL = import.meta.env.VITE_MEDIA_BASE_URL || 'http://localhost:8000';

// const ProductCard = ({ product, onAddToCart, onToggleWishlist, isWishlisted }) => {
//   const [isProcessing, setIsProcessing] = useState(false);

//   // 🔥 FIXED IMAGE URL LOGIC
//   const imageUrl =
//     product.image_url ||
//     product.image || 
//     'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80';

//   const description =
//     product.short_description ||
//     product.description ||
//     'Indulge in luminous beauty essentials crafted to nourish and enhance your natural glow.';

//   const handleAddToCart = async () => {
//     if (onAddToCart) {
//       setIsProcessing(true);
//       try {
//         await onAddToCart(product);
//       } finally {
//         setIsProcessing(false);
//       }
//     }
//   };

//   const handleToggleWishlist = async () => {
//     if (onToggleWishlist) {
//       setIsProcessing(true);
//       try {
//         await onToggleWishlist(product);
//       } finally {
//         setIsProcessing(false);
//       }
//     }
//   };

//   return (
//     <div className="card h-100 shadow-sm border-0">
//       <div className="position-relative">
//         <img
//           src={imageUrl}
//           className="card-img-top"
//           alt={product.name}
//           style={{ height: '220px', objectFit: 'cover' }}
//         />

//         <button
//           type="button"
//           className="btn btn-light position-absolute top-0 end-0 m-2 rounded-circle"
//           onClick={handleToggleWishlist}
//           aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
//           disabled={isProcessing}
//         >
//           {isWishlisted ? <FaHeart className="text-danger" /> : <FaRegHeart />}
//         </button>

//         {product.is_featured && (
//           <span className="badge bg-warning text-dark position-absolute top-0 start-0 m-2">
//             Featured
//           </span>
//         )}
//       </div>

//       <div className="card-body d-flex flex-column">
//         <h5 className="card-title">{product.name}</h5>
//         <p className="text-muted small mb-2">{product.category?.name}</p>

//         <p className="card-text flex-grow-1">
//           {description.length > 90 ? `${description.slice(0, 90)}...` : description}
//         </p>

//         <div className="d-flex justify-content-between align-items-center">
//           <span className="fw-bold fs-5">Rs. {Number(product.price).toFixed(2)}</span>

//           <button
//             type="button"
//             className="btn btn-primary"
//             onClick={handleAddToCart}
//             disabled={isProcessing || product.stock === 0}
//           >
//             {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProductCard;


// import { useState } from "react";
// import { FaHeart, FaRegHeart } from "react-icons/fa";

// const MEDIA_BASE_URL =
//   import.meta.env.VITE_MEDIA_BASE_URL || "http://localhost:8000";

// const ProductCard = ({
//   product,
//   onAddToCart,
//   onToggleWishlist,
//   isWishlisted,
// }) => {
//   const [isProcessing, setIsProcessing] = useState(false);

//   /* IMAGE */
//   const imageUrl =
//     product.image_url ||
//     product.image ||
//     "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80";

//   /* DESCRIPTION */
//   const description =
//     product.short_description ||
//     product.description ||
//     "Pure, fresh and traditionally prepared masalas for authentic taste.";

//   /* DISCOUNT LOGIC */
//   const discountPercent =
//     product.discount_percent ||
//     (product.discount_price
//       ? Math.round(
//           ((product.price - product.discount_price) / product.price) * 100
//         )
//       : 0);

//   const finalPrice =
//     product.discount_price ||
//     (discountPercent
//       ? Math.round(product.price - (product.price * discountPercent) / 100)
//       : product.price);

//   /* CART */
//   const handleAddToCart = async () => {
//     if (!onAddToCart) return;
//     setIsProcessing(true);
//     try {
//       await onAddToCart(product);
//     } finally {
//       setIsProcessing(false);
//     }
//   };

//   /* WISHLIST */
//   const handleToggleWishlist = async () => {
//     if (!onToggleWishlist) return;
//     setIsProcessing(true);
//     try {
//       await onToggleWishlist(product);
//     } finally {
//       setIsProcessing(false);
//     }
//   };

//   return (
//     <div className="card h-100 shadow-sm border-0 rounded-4 product-card">
//       {/* IMAGE */}
//       <div className="position-relative">
//         <img
//           src={imageUrl}
//           alt={product.name}
//           className="card-img-top rounded-top-4"
//           style={{ height: "220px", objectFit: "cover" }}
//         />

//         {/* DISCOUNT BADGE */}
//         {discountPercent > 0 && (
//           <span className="badge bg-danger position-absolute top-0 start-0 m-2">
//             {discountPercent}% OFF
//           </span>
//         )}

//         {/* FEATURED */}
//         {product.is_featured && (
//           <span className="badge bg-warning text-dark position-absolute top-0 start-50 translate-middle-x m-2">
//             Featured
//           </span>
//         )}

//         {/* WISHLIST */}
//         <button
//           type="button"
//           className="btn btn-light position-absolute top-0 end-0 m-2 rounded-circle shadow-sm"
//           onClick={handleToggleWishlist}
//           disabled={isProcessing}
//         >
//           {isWishlisted ? (
//             <FaHeart className="text-danger" />
//           ) : (
//             <FaRegHeart />
//           )}
//         </button>
//       </div>

//       {/* BODY */}
//       <div className="card-body d-flex flex-column">
//         <h6 className="fw-semibold mb-1">{product.name}</h6>
//         <p className="text-muted small mb-2">
//           {product.category?.name}
//         </p>

//         <p className="small text-muted flex-grow-1">
//           {description.length > 80
//             ? `${description.slice(0, 80)}...`
//             : description}
//         </p>

//         {/* PRICE */}
//         <div className="mb-3">
//           {discountPercent > 0 && (
//             <span className="text-muted text-decoration-line-through me-2">
//               ₹{Number(product.price).toFixed(2)}
//             </span>
//           )}
//           <span className="fw-bold fs-5 text-success">
//             ₹{Number(finalPrice).toFixed(2)}
//           </span>
//         </div>

//         {/* CART BUTTON */}
//         <button
//           type="button"
//           className="btn btn-primary rounded-pill mt-auto"
//           onClick={handleAddToCart}
//           disabled={isProcessing || product.stock === 0}
//         >
//           {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
//         </button>
//       </div>
//     </div>
//   );
// };

// export default ProductCard;
// // ProductCard.jsx
// import { useState } from "react";
// // import { FaHeart, FaRegHeart } from "react-icons/fa";
// import ReviewModal from "./ReviewModal.jsx";
// import { FaHeart, FaRegHeart, FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";

// const MEDIA_BASE_URL =
//   import.meta.env.VITE_MEDIA_BASE_URL || "http://localhost:8000";

// const ProductCard = ({ product, onAddToCart, onToggleWishlist, isWishlisted }) => {
//   const [isProcessing, setIsProcessing] = useState(false);
//   const [showReviews, setShowReviews] = useState(false);

//   /* IMAGE */
//   const imageUrl =
//     product.image_url ||
//     product.image ||
//     "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80";

//   /* DESCRIPTION */
//   const description =
//     product.short_description ||
//     product.description ||
//     "Pure, fresh and traditionally prepared masalas for authentic taste.";

//   /* DISCOUNT LOGIC */
//   const discountPercent =
//     product.discount_percent ||
//     (product.discount_price
//       ? Math.round(((product.price - product.discount_price) / product.price) * 100)
//       : 0);

//   const finalPrice =
//     product.discount_price ||
//     (discountPercent ? Math.round(product.price - (product.price * discountPercent) / 100) : product.price);

//   /* CART */
//   const handleAddToCart = async () => {
//     if (!onAddToCart) return;
//     setIsProcessing(true);
//     try {
//       await onAddToCart(product);
//     } finally {
//       setIsProcessing(false);
//     }
//   };

//   /* WISHLIST */
//   const handleToggleWishlist = async () => {
//     if (!onToggleWishlist) return;
//     setIsProcessing(true);
//     try {
//       await onToggleWishlist(product);
//     } finally {
//       setIsProcessing(false);
//     }
//   };
//    const renderStars = (rating) => {
//     const stars = [];
//     const rounded = Math.round(rating * 2) / 2; // nearest 0.5
//     for (let i = 1; i <= 5; i++) {
//       if (i <= Math.floor(rounded)) stars.push(<FaStar key={i} className="text-warning me-1" />);
//       else if (i - 0.5 === rounded) stars.push(<FaStarHalfAlt key={i} className="text-warning me-1" />);
//       else stars.push(<FaRegStar key={i} className="text-warning me-1" />);
//     }
//     return stars;
//   };
//   return (
//     <>
//       <div className="card h-100 shadow-sm border-0 rounded-4 product-card">
//         {/* IMAGE */}
//         <div className="position-relative">
//           <img
//             src={imageUrl}
//             alt={product.name}
//             className="card-img-top rounded-top-4"
//             style={{ height: "220px", objectFit: "cover" }}
//           />

//           {/* DISCOUNT BADGE */}
//           {discountPercent > 0 && (
//             <span className="badge bg-danger position-absolute top-0 start-0 m-2">
//               {discountPercent}% OFF
//             </span>
//           )}

//           {/* FEATURED */}
//           {product.is_featured && (
//             <span className="badge bg-warning text-dark position-absolute top-0 start-50 translate-middle-x m-2">
//               Featured
//             </span>
//           )}

//           {/* WISHLIST */}
//           <button
//             type="button"
//             className="btn btn-light position-absolute top-0 end-0 m-2 rounded-circle shadow-sm"
//             onClick={handleToggleWishlist}
//             disabled={isProcessing}
//           >
//             {isWishlisted ? <FaHeart className="text-danger" /> : <FaRegHeart />}
//           </button>
//         </div>

//         {/* BODY */}
//         <div className="card-body d-flex flex-column">
//           <h6 className="fw-semibold mb-1">{product.name}</h6>
//           <p className="text-muted small mb-2">{product.category?.name}</p>
//           {/* ⭐ RATING */}
//         {product.average_rating !== null && (
//           <div className="mb-2 d-flex align-items-center">
//             <div>{renderStars(product.average_rating)}</div>
//             <small className="text-muted ms-2">({product.reviews?.length || 0})</small>
//           </div>
//         )}
//           <p className="small text-muted flex-grow-1">
//             {description.length > 80 ? `${description.slice(0, 80)}...` : description}
//           </p>

//           {/* RATING */}
//           {/* {product.average_rating > 0 && (
//             <div className="mb-2">
//               <span className="text-warning me-1">
//                 {"★".repeat(Math.round(product.average_rating))}
//                 {"☆".repeat(5 - Math.round(product.average_rating))}
//               </span>
//               <small className="text-muted">({product.reviews?.length || 0})</small>
//               <button
//                 className="btn btn-link btn-sm p-0 ms-2"
//                 onClick={() => setShowReviews(true)}
//               >
//                 See Reviews
//               </button>
//             </div>
//           )} */}
//           {product.average_rating !== null && (
//   <div className="mb-2">
//     <span className="text-warning me-1">
//       {"★".repeat(Math.round(product.average_rating))}
//       {"☆".repeat(5 - Math.round(product.average_rating))}
//     </span>
//     <small className="text-muted">({product.reviews?.length || 0})</small>

//     <button
//       className="btn btn-link btn-sm p-0 ms-2"
//       onClick={() => setShowReviews(true)}
//     >
//       See Reviews
//     </button>
//   </div>
// )}


//           {/* PRICE */}
//           <div className="mb-3">
//             {discountPercent > 0 && (
//               <span className="text-muted text-decoration-line-through me-2">
//                 ₹{Number(product.price).toFixed(2)}
//               </span>
//             )}
//             <span className="fw-bold fs-5 text-success">₹{Number(finalPrice).toFixed(2)}</span>
//           </div>

//           {/* CART BUTTON */}
//           <button
//             type="button"
//             className="btn btn-primary rounded-pill mt-auto"
//             onClick={handleAddToCart}
//             disabled={isProcessing || product.stock === 0}
//           >
//             {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
//           </button>
//         </div>
//       </div>

//       {/* REVIEWS MODAL */}
//       {showReviews && <ReviewModal product={product} onClose={() => setShowReviews(false)} />}
//     </>
//   );
// };

// // export default ProductCard;

// import { useState } from "react";
// import { FaHeart, FaRegHeart, FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";
// import ReviewModal from "./ReviewModal.jsx";

// const MEDIA_BASE_URL = import.meta.env.VITE_MEDIA_BASE_URL || "http://localhost:8000";

// const ProductCard = ({ product, onAddToCart, onToggleWishlist, isWishlisted }) => {
//   const [isProcessing, setIsProcessing] = useState(false);
//   const [showReviews, setShowReviews] = useState(false);

//   const imageUrl =
//     product.image_url || product.image || "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80";

//   const description = product.short_description || product.description || "Pure, fresh and traditionally prepared masalas for authentic taste.";

//   const discountPercent =
//     product.discount_percent || (product.discount_price ? Math.round(((product.price - product.discount_price) / product.price) * 100) : 0);

//   const finalPrice = product.discount_price || (discountPercent ? Math.round(product.price - (product.price * discountPercent) / 100) : product.price);

//   const handleAddToCart = async () => {
//     if (!onAddToCart) return;
//     setIsProcessing(true);
//     try { await onAddToCart(product); } finally { setIsProcessing(false); }
//   };

//   const handleToggleWishlist = async () => {
//     if (!onToggleWishlist) return;
//     setIsProcessing(true);
//     try { await onToggleWishlist(product); } finally { setIsProcessing(false); }
//   };

//   const renderStars = (rating) => {
//     const stars = [];
//     const rounded = Math.round(rating * 2) / 2;
//     for (let i = 1; i <= 5; i++) {
//       if (i <= Math.floor(rounded)) stars.push(<FaStar key={i} className="text-warning me-1" />);
//       else if (i - 0.5 === rounded) stars.push(<FaStarHalfAlt key={i} className="text-warning me-1" />);
//       else stars.push(<FaRegStar key={i} className="text-warning me-1" />);
//     }
//     return stars;
//   };

//   return (
//     <>
//       <div className="card h-100 shadow-sm border-0 rounded-4 product-card">
//         <div className="position-relative">
//           <img src={imageUrl} alt={product.name} className="card-img-top rounded-top-4" style={{ height: "220px", objectFit: "cover" }} />
//           {discountPercent > 0 && <span className="badge bg-danger position-absolute top-0 start-0 m-2">{discountPercent}% OFF</span>}
//           {product.is_featured && <span className="badge bg-warning text-dark position-absolute top-0 start-50 translate-middle-x m-2">Featured</span>}
//           <button type="button" className="btn btn-light position-absolute top-0 end-0 m-2 rounded-circle shadow-sm" onClick={handleToggleWishlist} disabled={isProcessing}>
//             {isWishlisted ? <FaHeart className="text-danger" /> : <FaRegHeart />}
//           </button>
//         </div>

//         <div className="card-body d-flex flex-column">
//           <h6 className="fw-semibold mb-1">{product.name}</h6>
//           <p className="text-muted small mb-2">{product.category?.name}</p>

//           {/* DESCRIPTION */}
//           <p className="small text-muted flex-grow-1">{description.length > 80 ? `${description.slice(0, 80)}...` : description}</p>

//           {/* PRICE + RATING INLINE */}
//           <div className="mb-3 d-flex align-items-center justify-content-between">
//             <div>
//               {discountPercent > 0 && <span className="text-muted text-decoration-line-through me-2">₹{Number(product.price).toFixed(2)}</span>}
//               <span className="fw-bold fs-5 text-success">₹{Number(finalPrice).toFixed(2)}</span>
//             </div>
//             {product.average_rating !== null && (
//               <div className="d-flex align-items-center">
//                 {renderStars(product.average_rating)}
//                 <small className="text-muted ms-1">({product.reviews?.length || 0})</small>
//               </div>
//             )}
//           </div>

//           <button type="button" className="btn btn-primary rounded-pill mt-auto" onClick={handleAddToCart} disabled={isProcessing || product.stock === 0}>
//             {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
//           </button>
//         </div>
//       </div>

//       {showReviews && <ReviewModal product={product} onClose={() => setShowReviews(false)} />}
//     </>
//   );
// };

// // export default ProductCard;
// import { useState } from "react";
// import { FaHeart, FaRegHeart, FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";

// const MEDIA_BASE_URL = import.meta.env.VITE_MEDIA_BASE_URL || "http://localhost:8000";

// const ProductCard = ({ product, onAddToCart, onToggleWishlist, isWishlisted }) => {
//   const [isProcessing, setIsProcessing] = useState(false);

//   const imageUrl =
//     product.image_url || product.image || "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80";

//   const description = product.short_description || product.description || "No description available.";

//   const discountPercent =
//     product.discount_percent || (product.discount_price ? Math.round(((product.price - product.discount_price) / product.price) * 100) : 0);

//   const finalPrice = product.discount_price || (discountPercent ? Math.round(product.price - (product.price * discountPercent) / 100) : product.price);

//   const handleAddToCart = async () => {
//     if (!onAddToCart) return;
//     setIsProcessing(true);
//     try { await onAddToCart(product); } finally { setIsProcessing(false); }
//   };

//   const handleToggleWishlist = async () => {
//     if (!onToggleWishlist) return;
//     setIsProcessing(true);
//     try { await onToggleWishlist(product); } finally { setIsProcessing(false); }
//   };

//   // const renderStars = (rating) => {
//   //   const stars = [];
//   //   const rounded = Math.round(rating * 2) / 2;
//   //   for (let i = 1; i <= 5; i++) {
//   //     if (i <= Math.floor(rounded)) stars.push(<FaStar key={i} className="text-warning me-1" />);
//   //     else if (i - 0.5 === rounded) stars.push(<FaStarHalfAlt key={i} className="text-warning me-1" />);
//   //     else stars.push(<FaRegStar key={i} className="text-warning me-1" />);
//   //   }
//   //   return stars;
//   // };
//      const renderStars = (rating) => {
//   const stars = [];
//   const cappedRating = Math.min(rating, 4.5); // max 4.5
//   const rounded = Math.round(cappedRating * 2) / 2; // half star support
//   for (let i = 1; i <= 5; i++) {
//     if (i <= Math.floor(rounded)) stars.push(<FaStar key={i} className="text-warning me-1" />);
//     else if (i - 0.5 === rounded) stars.push(<FaStarHalfAlt key={i} className="text-warning me-1" />);
//     else stars.push(<FaRegStar key={i} className="text-warning me-1" />);
//   }
//   return stars;
// };

//   return (
//     <div className="card h-100 shadow-sm border-0 rounded-4 product-card">
//       <div className="position-relative">
//         <img src={imageUrl} alt={product.name} className="card-img-top rounded-top-4" style={{ height: "220px", objectFit: "cover" }} />
//         {discountPercent > 0 && <span className="badge bg-danger position-absolute top-0 start-0 m-2">{discountPercent}% OFF</span>}
//         {product.is_featured && <span className="badge bg-warning text-dark position-absolute top-0 start-50 translate-middle-x m-2">Featured</span>}
//         <button type="button" className="btn btn-light position-absolute top-0 end-0 m-2 rounded-circle shadow-sm" onClick={handleToggleWishlist} disabled={isProcessing}>
//           {isWishlisted ? <FaHeart className="text-danger" /> : <FaRegHeart />}
//         </button>
//       </div>

//       <div className="card-body d-flex flex-column">
//         <h6 className="fw-semibold mb-1">{product.name}</h6>
//         <p className="text-muted small mb-2">{product.category?.name}</p>

//         {/* DESCRIPTION */}
//         <p className="small text-muted flex-grow-1">{description.length > 80 ? `${description.slice(0, 80)}...` : description}</p>

//         {/* PRICE + RATING INLINE */}
//         <div className="mb-3 d-flex align-items-center justify-content-between">
//           <div>
//             {discountPercent > 0 && <span className="text-muted text-decoration-line-through me-2">₹{Number(product.price).toFixed(2)}</span>}
//             <span className="fw-bold fs-5 text-success">₹{Number(finalPrice).toFixed(2)}</span>
//           </div>
//           {product.average_rating !== null && (
//             <div className="d-flex align-items-center">
//               {renderStars(product.average_rating)}
//               <small className="text-muted ms-1">({product.reviews?.length || 0})</small>
//             </div>
//           )}
//         </div>

//         <button type="button" className="btn btn-primary rounded-pill mt-auto" onClick={handleAddToCart} disabled={isProcessing || product.stock === 0}>
//           {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
//         </button>
//       </div>
//     </div>
//   );
// };

// export default ProductCard;
import { useState } from "react";
import { FaHeart, FaRegHeart, FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";

const ProductCard = ({ product, onAddToCart, onToggleWishlist, isWishlisted }) => {
  const [isProcessing, setIsProcessing] = useState(false);

  const imageUrl =
    product.image_url || product.image || "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80";

  const description = product.short_description || product.description || "No description available.";

  const discountPercent =
    product.discount_percent || (product.discount_price ? Math.round(((product.price - product.discount_price) / product.price) * 100) : 0);

  const finalPrice = product.discount_price || (discountPercent ? Math.round(product.price - (product.price * discountPercent) / 100) : product.price);

  const handleAddToCart = async () => {
    if (!onAddToCart) return;
    setIsProcessing(true);
    try { await onAddToCart(product); } finally { setIsProcessing(false); }
  };

  const handleToggleWishlist = async () => {
    if (!onToggleWishlist) return;
    setIsProcessing(true);
    try { await onToggleWishlist(product); } finally { setIsProcessing(false); }
  };

  const renderStars = (rating) => {
    const stars = [];
    const cappedRating = Math.min(rating || 4.5, 4.5); // fallback 4.5 stars
    const rounded = Math.round(cappedRating * 2) / 2;
    for (let i = 1; i <= 5; i++) {
      if (i <= Math.floor(rounded)) stars.push(<FaStar key={i} className="text-warning me-1" />);
      else if (i - 0.5 === rounded) stars.push(<FaStarHalfAlt key={i} className="text-warning me-1" />);
      else stars.push(<FaRegStar key={i} className="text-warning me-1" />);
    }
    return stars;
  };

  return (
    <div className="card h-100 shadow-sm border-0 rounded-4 product-card">
      <div className="position-relative">
        <img src={imageUrl} alt={product.name} className="card-img-top rounded-top-4" style={{ height: "220px", objectFit: "cover" }} />
        {discountPercent > 0 && <span className="badge bg-danger position-absolute top-0 start-0 m-2">{discountPercent}% OFF</span>}
        {product.is_featured && <span className="badge bg-warning text-dark position-absolute top-0 start-50 translate-middle-x m-2">Featured</span>}
        <button type="button" className="btn btn-light position-absolute top-0 end-0 m-2 rounded-circle shadow-sm" onClick={handleToggleWishlist} disabled={isProcessing}>
          {isWishlisted ? <FaHeart className="text-danger" /> : <FaRegHeart />}
        </button>
      </div>

      <div className="card-body d-flex flex-column">
        <h6 className="fw-semibold mb-1">{product.name}</h6>
        <p className="text-muted small mb-2">{product.category?.name}</p>

        <p className="small text-muted flex-grow-1">{description.length > 80 ? `${description.slice(0, 80)}...` : description}</p>

        {/* PRICE + RATING INLINE */}
        <div className="mb-3 d-flex align-items-center justify-content-between">
          <div>
            {discountPercent > 0 && <span className="text-muted text-decoration-line-through me-2">₹{Number(product.price).toFixed(2)}</span>}
            <span className="fw-bold fs-5 text-success">₹{Number(finalPrice).toFixed(2)}</span>
          </div>
          <div className="d-flex align-items-center">
            {renderStars(product.average_rating)}
            <small className="text-muted ms-1">({product.reviews?.length || 0})</small>
          </div>
        </div>

        <button type="button" className="btn btn-primary rounded-pill mt-auto" onClick={handleAddToCart} disabled={isProcessing || product.stock === 0}>
          {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
