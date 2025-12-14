// import { useEffect, useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import FeedbackMessage from '../components/FeedbackMessage.jsx';
// import Loader from '../components/Loader.jsx';
// import { useAuth } from '../context/AuthContext.jsx';
// import api from '../services/api.js';

// const CartPage = () => {
//   const { isAuthenticated, cartSummary, refreshCart } = useAuth();
//   const [loading, setLoading] = useState(false);
//   const [feedback, setFeedback] = useState({ message: '', type: 'success' });
//   const navigate = useNavigate();

//   useEffect(() => {
//     const hydrate = async () => {
//       if (isAuthenticated) {
//         setLoading(true);
//         await refreshCart();
//         setLoading(false);
//       }
//     };
//     hydrate();
//   }, [isAuthenticated, refreshCart]);

//   const handleQuantityChange = async (item, delta) => {
//     const updatedQuantity = item.quantity + delta;
//     if (updatedQuantity < 0) {
//       return;
//     }
//     try {
//       if (updatedQuantity === 0) {
//         await api.delete(`cart/${item.id}/`);
//         setFeedback({ message: `${item.product.name} removed from cart.`, type: 'warning' });
//       } else {
//         await api.patch(`cart/${item.id}/`, { quantity: updatedQuantity });
//         setFeedback({ message: `${item.product.name} quantity updated.`, type: 'success' });
//       }
//       await refreshCart();
//     } catch (error) {
//       setFeedback({
//         message: 'Unable to update cart. Please try again.',
//         type: 'danger',
//       });
//     }
//   };

//   const handleRemove = async (item) => {
//     try {
//       await api.delete(`cart/${item.id}/`);
//       await refreshCart();
//       setFeedback({ message: `${item.product.name} removed from cart.`, type: 'warning' });
//     } catch {
//       setFeedback({
//         message: 'Unable to remove item from cart. Please try again.',
//         type: 'danger',
//       });
//     }
//   };

//   if (!isAuthenticated) {
//     return (
//       <div className="container py-5 text-center">
//         <h1 className="h3 mb-3">Your cart is currently empty</h1>
//         <p className="text-muted mb-4">Sign in to view products you have added to your bag.</p>
//         <Link to="/signin" className="btn btn-primary">
//           Sign In
//         </Link>
//       </div>
//     );
//   }

//   return (
//     <div className="container py-5">
//       <h1 className="h2 mb-4">Your Beauty Bag</h1>
//       <FeedbackMessage
//         type={feedback.type}
//         message={feedback.message}
//         onClose={() => setFeedback({ message: '', type: 'success' })}
//       />

//       {loading ? (
//         <div className="d-flex justify-content-center py-5">
//           <Loader />
//         </div>
//       ) : cartSummary.items.length === 0 ? (
//         <div className="text-center py-5">
//           <p className="text-muted mb-4">You have no products in your cart yet.</p>
//           <Link to="/products" className="btn btn-outline-primary">
//             Browse Products
//           </Link>
//         </div>
//       ) : (
//         <div className="row g-4">
//           <div className="col-lg-8">
//             <div className="list-group">
//               {cartSummary.items.map((item) => (
//                 <div
//                   key={item.id}
//                   className="list-group-item py-4 d-flex flex-column flex-md-row align-items-md-center gap-3"
//                 >
//                 <img
//   src={
//     item.product.image?.startsWith("http")
//       ? item.product.image
//       : `${import.meta.env.VITE_MEDIA_BASE_URL || "http://localhost:8000"}${item.product.image}`
//   }
//   alt={item.product.name}
//   className="rounded"
//   style={{ width: '120px', height: '120px', objectFit: 'cover' }}
// />

//                   <div className="flex-grow-1">
//                     <h5 className="mb-1">{item.product.name}</h5>
//                     <p className="small text-muted mb-2">{item.product.category?.name}</p>
//                     <p className="mb-2">Rs. {Number(item.product.price).toFixed(2)}</p>
//                     <div className="d-flex align-items-center gap-2">
//                       <button
//                         type="button"
//                         className="btn btn-outline-secondary btn-sm"
//                         onClick={() => handleQuantityChange(item, -1)}
//                       >
//                         -
//                       </button>
//                       <span className="fw-semibold">{item.quantity}</span>
//                       <button
//                         type="button"
//                         className="btn btn-outline-secondary btn-sm"
//                         onClick={() => handleQuantityChange(item, 1)}
//                       >
//                         +
//                       </button>
//                       <button
//                         type="button"
//                         className="btn btn-link text-danger ms-3"
//                         onClick={() => handleRemove(item)}
//                       >
//                         Remove
//                       </button>
//                     </div>
//                   </div>
//                   <div className="text-end">
//                     <div className="fw-semibold">Subtotal</div>
//                     <div>Rs. {Number(item.subtotal).toFixed(2)}</div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//           <div className="col-lg-4">
//             <div className="border rounded-4 p-4 shadow-sm">
//               <h2 className="h5 mb-3">Order Summary</h2>
//               <div className="d-flex justify-content-between mb-2">
//                 <span>Items</span>
//                 <span>{cartSummary.total_items}</span>
//               </div>
//               <div className="d-flex justify-content-between mb-3">
//                 <span>Total (incl. taxes)</span>
//                 <span className="fw-bold">Rs. {Number(cartSummary.total_amount).toFixed(2)}</span>
//               </div>
//               <button type="button" className="btn btn-primary w-100" onClick={() => navigate('/payment')}>
//                 Proceed to Payment
//               </button>
//               <p className="small text-muted mt-3">
//                 Safe checkout via UPI (GPay, PhonePe) and secure digital wallets powered by trusted payment partners.
//               </p>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default CartPage;


// import { useEffect, useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import FeedbackMessage from "../components/FeedbackMessage.jsx";
// import Loader from "../components/Loader.jsx";
// import { useAuth } from "../context/AuthContext.jsx";
// import api from "../services/api.js";

// const MEDIA_BASE_URL =
//   import.meta.env.VITE_MEDIA_BASE_URL || "http://localhost:8000";

// const CartPage = () => {
//   const { isAuthenticated, cartSummary, refreshCart } = useAuth();
//   const [loading, setLoading] = useState(false);
//   const [feedback, setFeedback] = useState({ message: "", type: "success" });
//   const navigate = useNavigate();

//   useEffect(() => {
//     const hydrate = async () => {
//       if (isAuthenticated) {
//         setLoading(true);
//         await refreshCart();
//         setLoading(false);
//       }
//     };
//     hydrate();
//   }, [isAuthenticated, refreshCart]);

//   const handleQuantityChange = async (item, delta) => {
//     const updatedQuantity = item.quantity + delta;
//     if (updatedQuantity < 0) return;

//     try {
//       if (updatedQuantity === 0) {
//         await api.delete(`cart/${item.id}/`);
//         setFeedback({
//           message: `${item.product.name} removed from cart.`,
//           type: "warning",
//         });
//       } else {
//         await api.patch(`cart/${item.id}/`, {
//           quantity: updatedQuantity,
//         });
//         setFeedback({
//           message: `${item.product.name} quantity updated.`,
//           type: "success",
//         });
//       }
//       await refreshCart();
//     } catch {
//       setFeedback({ message: "Unable to update cart.", type: "danger" });
//     }
//   };

//   const handleRemove = async (item) => {
//     try {
//       await api.delete(`cart/${item.id}/`);
//       await refreshCart();
//       setFeedback({
//         message: `${item.product.name} removed from cart.`,
//         type: "warning",
//       });
//     } catch {
//       setFeedback({ message: "Unable to remove item.", type: "danger" });
//     }
//   };

//   if (!isAuthenticated) {
//     return (
//       <div className="container py-5 text-center">
//         <h3>Your cart is empty</h3>
//         <Link to="/signin" className="btn btn-primary mt-3">
//           Sign In
//         </Link>
//       </div>
//     );
//   }

//   // Calculate totals
//   const subtotal = cartSummary.items.reduce(
//     (sum, item) => sum + (item.product.discount_price ?? item.product.price) * item.quantity,
//     0
//   );
//   const total_discount = cartSummary.items.reduce(
//     (sum, item) =>
//       sum +
//       ((item.product.price - (item.product.discount_price ?? item.product.price)) *
//         item.quantity),
//     0
//   );
//   const total_amount = subtotal;

//   return (
//     <div className="container py-5">
//       <h2 className="mb-4">🛒 Your Cart</h2>

//       <FeedbackMessage
//         type={feedback.type}
//         message={feedback.message}
//         onClose={() => setFeedback({ message: "", type: "success" })}
//       />

//       {loading ? (
//         <div className="d-flex justify-content-center py-5">
//           <Loader />
//         </div>
//       ) : cartSummary.items.length === 0 ? (
//         <div className="text-center py-5">
//           <p className="text-muted">No items in cart.</p>
//           <Link to="/products" className="btn btn-outline-primary">
//             Shop Now
//           </Link>
//         </div>
//       ) : (
//         <div className="row g-4">
//           {/* CART ITEMS */}
//           <div className="col-lg-8">
//             {cartSummary.items.map((item) => {
//               const product = item.product;
//               const hasOffer = product.discount_price;

//               const imageUrl = product.image?.startsWith("http")
//                 ? product.image
//                 : `${MEDIA_BASE_URL}${product.image}`;

//               return (
//                 <div key={item.id} className="card mb-3 shadow-sm border-0 rounded-4">
//                   <div className="card-body">
//                     <div className="row g-3 align-items-center">
//                       {/* IMAGE */}
//                       <div className="col-md-3 position-relative">
//                         <img
//                           src={imageUrl}
//                           alt={product.name}
//                           className="img-fluid rounded"
//                           style={{ height: 120, objectFit: "cover" }}
//                         />
//                         {product.discount_percent && (
//                           <span className="badge bg-danger position-absolute top-0 start-0 m-2">
//                             {product.discount_percent}% OFF
//                           </span>
//                         )}
//                       </div>

//                       {/* INFO */}
//                       <div className="col-md-5">
//                         <h6 className="fw-bold">{product.name}</h6>
//                         <small className="text-muted">{product.category?.name}</small>
//                         <div className="mt-2">
//                           {hasOffer ? (
//                             <>
//                               <span className="text-muted text-decoration-line-through me-2">
//                                 ₹ {product.price}
//                               </span>
//                               <span className="fw-bold text-success">
//                                 ₹ {product.discount_price}
//                               </span>
//                             </>
//                           ) : (
//                             <span className="fw-bold">₹ {product.price}</span>
//                           )}
//                         </div>
//                       </div>

//                       {/* QUANTITY */}
//                       <div className="col-md-2 text-center">
//                         <button
//                           className="btn btn-outline-secondary btn-sm"
//                           onClick={() => handleQuantityChange(item, -1)}
//                         >
//                           -
//                         </button>
//                         <span className="mx-2 fw-bold">{item.quantity}</span>
//                         <button
//                           className="btn btn-outline-secondary btn-sm"
//                           onClick={() => handleQuantityChange(item, 1)}
//                         >
//                           +
//                         </button>
//                       </div>

//                       {/* SUBTOTAL */}
//                       <div className="col-md-2 text-end">
//                         <div className="fw-semibold">Subtotal</div>
//                         <div>
//                           ₹ {(hasOffer ? product.discount_price : product.price) * item.quantity}
//                         </div>
//                         <button
//                           className="btn btn-link text-danger p-0 mt-2"
//                           onClick={() => handleRemove(item)}
//                         >
//                           Remove
//                         </button>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>

//           {/* ORDER SUMMARY */}
//           <div className="col-lg-4">
//             <div className="card shadow-sm border-0 rounded-4">
//               <div className="card-body">
//                 <h5 className="mb-3">Order Summary</h5>

//                 <div className="d-flex justify-content-between mb-2">
//                   <span>Items</span>
//                   <span>{cartSummary.total_items}</span>
//                 </div>

//                 <div className="d-flex justify-content-between mb-2">
//                   <span>Subtotal</span>
//                   <span>₹ {subtotal.toFixed(2)}</span>
//                 </div>

//                 {total_discount > 0 && (
//                   <div className="d-flex justify-content-between text-success mb-2">
//                     <span>Offer Discount</span>
//                     <span>- ₹ {total_discount.toFixed(2)}</span>
//                   </div>
//                 )}

//                 <hr />

//                 <div className="d-flex justify-content-between fw-bold fs-5">
//                   <span>Total Payable</span>
//                   <span>₹ {total_amount.toFixed(2)}</span>
//                 </div>

//                 {total_discount > 0 && (
//                   <div className="alert alert-success small mt-3">
//                     🎉 You saved ₹ {total_discount.toFixed(2)} with festival/combo offers!
//                   </div>
//                 )}

//                 <button
//                   className="btn btn-primary w-100 mt-3"
//                   onClick={() => navigate("/payment")}
//                 >
//                   Proceed to Payment
//                 </button>

//                 <small className="text-muted d-block mt-2">
//                   Secure checkout via UPI / Wallets
//                 </small>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default CartPage;

// import { useEffect, useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import FeedbackMessage from "../components/FeedbackMessage.jsx";
// import Loader from "../components/Loader.jsx";
// import { useAuth } from "../context/AuthContext.jsx";
// import api from "../services/api.js";
// import { FaStar } from "react-icons/fa";

// const MEDIA_BASE_URL = import.meta.env.VITE_MEDIA_BASE_URL || "http://localhost:8000";

// const CartPage = () => {
//   const { isAuthenticated, cartSummary = { items: [] }, refreshCart } = useAuth();
//   const [loading, setLoading] = useState(false);
//   const [feedback, setFeedback] = useState({ message: "", type: "success" });
//   const navigate = useNavigate();

//   useEffect(() => {
//     const hydrate = async () => {
//       if (isAuthenticated) {
//         setLoading(true);
//         await refreshCart();
//         setLoading(false);
//       }
//     };
//     hydrate();
//   }, [isAuthenticated, refreshCart]);

//   const handleQuantityChange = async (item, delta) => {
//     const updatedQuantity = (item.quantity || 0) + delta;
//     if (updatedQuantity < 0) return;

//     try {
//       if (updatedQuantity === 0) {
//         await api.delete(`cart/${item.id}/`);
//         setFeedback({
//           message: `${item.product?.name ?? "Item"} removed from cart.`,
//           type: "warning",
//         });
//       } else {
//         await api.patch(`cart/${item.id}/`, { quantity: updatedQuantity });
//         setFeedback({
//           message: `${item.product?.name ?? "Item"} quantity updated.`,
//           type: "success",
//         });
//       }
//       await refreshCart();
//     } catch {
//       setFeedback({ message: "Unable to update cart.", type: "danger" });
//     }
//   };

//   const handleRemove = async (item) => {
//     try {
//       await api.delete(`cart/${item.id}/`);
//       await refreshCart();
//       setFeedback({
//         message: `${item.product?.name ?? "Item"} removed from cart.`,
//         type: "warning",
//       });
//     } catch {
//       setFeedback({ message: "Unable to remove item.", type: "danger" });
//     }
//   };

//   if (!isAuthenticated) {
//     return (
//       <div className="container py-5 text-center">
//         <h3>Your cart is empty</h3>
//         <Link to="/signin" className="btn btn-primary mt-3">
//           Sign In
//         </Link>
//       </div>
//     );
//   }

//   const items = cartSummary?.items || [];

//   const subtotal = items.reduce(
//     (sum, item) => sum + (item.product?.discount_price ?? item.product?.price ?? 0) * (item.quantity ?? 0),
//     0
//   );

//   const total_discount = items.reduce(
//     (sum, item) =>
//       sum +
//       ((item.product?.price ?? 0) - (item.product?.discount_price ?? item.product?.price ?? 0)) *
//         (item.quantity ?? 0),
//     0
//   );

//   const total_amount = subtotal;

//   return (
//     <div className="container py-5">
//       <h2 className="mb-4">🛒 Your Cart</h2>

//       <FeedbackMessage
//         type={feedback.type}
//         message={feedback.message}
//         onClose={() => setFeedback({ message: "", type: "success" })}
//       />

//       {loading ? (
//         <div className="d-flex justify-content-center py-5">
//           <Loader />
//         </div>
//       ) : items.length === 0 ? (
//         <div className="text-center py-5">
//           <p className="text-muted">No items in cart.</p>
//           <Link to="/products" className="btn btn-outline-primary">
//             Shop Now
//           </Link>
//         </div>
//       ) : (
//         <div className="row g-4">
//           <div className="col-lg-8">
//             {items.map((item) => {
//               const product = item.product || {};
//               const hasOffer = product.discount_price;
//               const imageUrl = product.image?.startsWith("http")
//                 ? product.image
//                 : `${MEDIA_BASE_URL}${product.image ?? ""}`;

//               return (
//                 <div key={item.id} className="card mb-3 shadow-sm border-0 rounded-4">
//                   <div className="card-body">
//                     <div className="row g-3 align-items-center">
//                       <div className="col-md-3 position-relative">
//                         <img
//                           src={imageUrl}
//                           alt={product.name ?? "Product"}
//                           className="img-fluid rounded"
//                           style={{ height: 120, objectFit: "cover" }}
//                         />
//                         {product.discount_percent && (
//                           <span className="badge bg-danger position-absolute top-0 start-0 m-2">
//                             {product.discount_percent}% OFF
//                           </span>
//                         )}
//                       </div>

//                       <div className="col-md-5">
//                         <h6 className="fw-bold">{product.name}</h6>
//                         <small className="text-muted">{product.category?.name}</small>
//                         <div className="mt-2">
//                           {hasOffer ? (
//                             <>
//                               <span className="text-muted text-decoration-line-through me-2">
//                                 ₹ {product.price}
//                               </span>
//                               <span className="fw-bold text-success">₹ {product.discount_price}</span>
//                             </>
//                           ) : (
//                             <span className="fw-bold">₹ {product.price}</span>
//                           )}
//                         </div>
//                       </div>

//                       <div className="col-md-2 text-center">
//                         <button
//                           className="btn btn-outline-secondary btn-sm"
//                           onClick={() => handleQuantityChange(item, -1)}
//                         >
//                           -
//                         </button>
//                         <span className="mx-2 fw-bold">{item.quantity}</span>
//                         <button
//                           className="btn btn-outline-secondary btn-sm"
//                           onClick={() => handleQuantityChange(item, 1)}
//                         >
//                           +
//                         </button>
//                       </div>

//                       <div className="col-md-2 text-end">
//                         <div className="fw-semibold">Subtotal</div>
//                         <div>₹ {(hasOffer ? product.discount_price : product.price) * (item.quantity ?? 0)}</div>
//                         <button
//                           className="btn btn-link text-danger p-0 mt-2"
//                           onClick={() => handleRemove(item)}
//                         >
//                           Remove
//                         </button>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>

//           <div className="col-lg-4">
//             <div className="card shadow-sm border-0 rounded-4">
//               <div className="card-body">
//                 <h5 className="mb-3">Order Summary</h5>

//                 <div className="d-flex justify-content-between mb-2">
//                   <span>Items</span>
//                   <span>{cartSummary.total_items ?? items.length}</span>
//                 </div>

//                 <div className="d-flex justify-content-between mb-2">
//                   <span>Subtotal</span>
//                   <span>₹ {subtotal.toFixed(2)}</span>
//                 </div>

//                 {total_discount > 0 && (
//                   <div className="d-flex justify-content-between text-success mb-2">
//                     <span>Offer Discount</span>
//                     <span>- ₹ {total_discount.toFixed(2)}</span>
//                   </div>
//                 )}

//                 <hr />

//                 <div className="d-flex justify-content-between fw-bold fs-5">
//                   <span>Total Payable</span>
//                   <span>₹ {total_amount.toFixed(2)}</span>
//                 </div>

//                 {total_discount > 0 && (
//                   <div className="alert alert-success small mt-3">
//                     🎉 You saved ₹ {total_discount.toFixed(2)} with festival/combo offers!
//                   </div>
//                 )}

//                 <button className="btn btn-primary w-100 mt-3" onClick={() => navigate("/payment")}>
//                   Proceed to Payment
//                 </button>

//                 <small className="text-muted d-block mt-2">Secure checkout via UPI / Wallets</small>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default CartPage;


// import { useEffect, useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { FaStar } from "react-icons/fa";
// import FeedbackMessage from "../components/FeedbackMessage.jsx";
// import Loader from "../components/Loader.jsx";
// import { useAuth } from "../context/AuthContext.jsx";
// import api from "../services/api.js";

// const MEDIA_BASE_URL =
//   import.meta.env.VITE_MEDIA_BASE_URL || "http://localhost:8000";

// const CartPage = () => {
//   const { isAuthenticated, cartSummary = { items: [] }, refreshCart } = useAuth();
//   const [loading, setLoading] = useState(false);
//   const [feedback, setFeedback] = useState({ message: "", type: "success" });
//   const navigate = useNavigate();

//   useEffect(() => {
//     const hydrate = async () => {
//       if (isAuthenticated) {
//         setLoading(true);
//         await refreshCart();
//         setLoading(false);
//       }
//     };
//     hydrate();
//   }, [isAuthenticated, refreshCart]);

//   const handleQuantityChange = async (item, delta) => {
//     const updatedQuantity = (item.quantity || 0) + delta;
//     if (updatedQuantity < 0) return;

//     try {
//       if (updatedQuantity === 0) {
//         await api.delete(`cart/${item.id}/`);
//         setFeedback({
//           message: `${item.product?.name ?? "Item"} removed from cart.`,
//           type: "warning",
//         });
//       } else {
//         await api.patch(`cart/${item.id}/`, { quantity: updatedQuantity });
//         setFeedback({
//           message: `${item.product?.name ?? "Item"} quantity updated.`,
//           type: "success",
//         });
//       }
//       await refreshCart();
//     } catch {
//       setFeedback({ message: "Unable to update cart.", type: "danger" });
//     }
//   };

//   const handleRemove = async (item) => {
//     try {
//       await api.delete(`cart/${item.id}/`);
//       await refreshCart();
//       setFeedback({
//         message: `${item.product?.name ?? "Item"} removed from cart.`,
//         type: "warning",
//       });
//     } catch {
//       setFeedback({ message: "Unable to remove item.", type: "danger" });
//     }
//   };

//   if (!isAuthenticated) {
//     return (
//       <div className="container py-5 text-center">
//         <h3>Your cart is empty</h3>
//         <Link to="/signin" className="btn btn-primary mt-3">
//           Sign In
//         </Link>
//       </div>
//     );
//   }

//   const items = cartSummary?.items || [];

//   const subtotal = items.reduce(
//     (sum, item) =>
//       sum +
//       (item.product?.discount_price ?? item.product?.price ?? 0) *
//         (item.quantity ?? 0),
//     0
//   );

//   const total_discount = items.reduce(
//     (sum, item) =>
//       sum +
//       ((item.product?.price ?? 0) -
//         (item.product?.discount_price ??
//           item.product?.price ??
//           0)) *
//         (item.quantity ?? 0),
//     0
//   );

//   const total_amount = subtotal;

//   return (
//     <div className="container py-5">
//       <h2 className="mb-4">🛒 Your Cart</h2>

//       <FeedbackMessage
//         type={feedback.type}
//         message={feedback.message}
//         onClose={() => setFeedback({ message: "", type: "success" })}
//       />

//       {loading ? (
//         <div className="d-flex justify-content-center py-5">
//           <Loader />
//         </div>
//       ) : items.length === 0 ? (
//         <div className="text-center py-5">
//           <p className="text-muted">No items in cart.</p>
//           <Link to="/products" className="btn btn-outline-primary">
//             Shop Now
//           </Link>
//         </div>
//       ) : (
//         <div className="row g-4">
//           {/* CART ITEMS */}
//           <div className="col-lg-8">
//             {items.map((item) => {
//               const product = item.product || {};
//               const hasOffer = product.discount_price;
//               const imageUrl = product.image?.startsWith("http")
//                 ? product.image
//                 : `${MEDIA_BASE_URL}${product.image ?? ""}`;

//               return (
//                 <div
//                   key={item.id}
//                   className="card mb-3 shadow-sm border-0 rounded-4"
//                 >
//                   <div className="card-body">
//                     <div className="row g-3 align-items-center">
//                       {/* IMAGE */}
//                       <div className="col-md-3">
//                         <img
//                           src={imageUrl}
//                           alt={product.name}
//                           className="img-fluid rounded"
//                           style={{ height: 120, objectFit: "cover" }}
//                         />
//                       </div>

//                       {/* PRODUCT INFO */}
//                       <div className="col-md-5">
//                         <h6 className="fw-bold">{product.name}</h6>

//                         {/* ⭐ Rating */}
//                         <div className="d-flex align-items-center gap-1 mt-1">
//                           {[1, 2, 3, 4, 5].map((i) => (
//                             <FaStar
//                               key={i}
//                               size={14}
//                               color={
//                                 i <=
//                                 Math.round(product.average_rating || 0)
//                                   ? "gold"
//                                   : "lightgray"
//                               }
//                             />
//                           ))}
//                           <small className="text-muted ms-1">
//                             ({product.review_count || 0})
//                           </small>
//                         </div>

//                         <small className="text-muted">
//                           {product.category?.name}
//                         </small>

//                         <div className="mt-2">
//                           {hasOffer ? (
//                             <>
//                               <span className="text-muted text-decoration-line-through me-2">
//                                 ₹ {product.price}
//                               </span>
//                               <span className="fw-bold text-success">
//                                 ₹ {product.discount_price}
//                               </span>
//                             </>
//                           ) : (
//                             <span className="fw-bold">₹ {product.price}</span>
//                           )}
//                         </div>
//                       </div>

//                       {/* QUANTITY */}
//                       <div className="col-md-2 text-center">
//                         <button
//                           className="btn btn-outline-secondary btn-sm"
//                           onClick={() =>
//                             handleQuantityChange(item, -1)
//                           }
//                         >
//                           -
//                         </button>
//                         <span className="mx-2 fw-bold">
//                           {item.quantity}
//                         </span>
//                         <button
//                           className="btn btn-outline-secondary btn-sm"
//                           onClick={() =>
//                             handleQuantityChange(item, 1)
//                           }
//                         >
//                           +
//                         </button>
//                       </div>

//                       {/* SUBTOTAL */}
//                       <div className="col-md-2 text-end">
//                         <div className="fw-semibold">Subtotal</div>
//                         <div>
//                           ₹{" "}
//                           {(hasOffer
//                             ? product.discount_price
//                             : product.price) *
//                             (item.quantity ?? 0)}
//                         </div>
//                         <button
//                           className="btn btn-link text-danger p-0 mt-2"
//                           onClick={() => handleRemove(item)}
//                         >
//                           Remove
//                         </button>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>

//           {/* ORDER SUMMARY */}
//           <div className="col-lg-4">
//             <div className="card shadow-sm border-0 rounded-4">
//               <div className="card-body">
//                 <h5 className="mb-3">Order Summary</h5>

//                 <div className="d-flex justify-content-between mb-2">
//                   <span>Items</span>
//                   <span>{cartSummary.total_items}</span>
//                 </div>

//                 <div className="d-flex justify-content-between mb-2">
//                   <span>Subtotal</span>
//                   <span>₹ {subtotal.toFixed(2)}</span>
//                 </div>

//                 {total_discount > 0 && (
//                   <div className="d-flex justify-content-between text-success mb-2">
//                     <span>Offer Discount</span>
//                     <span>- ₹ {total_discount.toFixed(2)}</span>
//                   </div>
//                 )}

//                 <hr />

//                 <div className="d-flex justify-content-between fw-bold fs-5">
//                   <span>Total Payable</span>
//                   <span>₹ {total_amount.toFixed(2)}</span>
//                 </div>

//                 <button
//                   className="btn btn-primary w-100 mt-3"
//                   onClick={() => navigate("/payment")}
//                 >
//                   Proceed to Payment
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default CartPage;
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import FeedbackMessage from "../components/FeedbackMessage.jsx";
import Loader from "../components/Loader.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import api from "../services/api.js";

const MEDIA_BASE_URL =
  import.meta.env.VITE_MEDIA_BASE_URL || "http://localhost:8000";

const CartPage = () => {
  const { isAuthenticated, cartSummary = { items: [] }, refreshCart } = useAuth();
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState({ message: "", type: "success" });
  const navigate = useNavigate();

  useEffect(() => {
    const hydrate = async () => {
      if (isAuthenticated) {
        setLoading(true);
        await refreshCart();
        setLoading(false);
      }
    };
    hydrate();
  }, [isAuthenticated, refreshCart]);

  const handleQuantityChange = async (item, delta) => {
    const updatedQuantity = (item.quantity || 0) + delta;
    if (updatedQuantity < 0) return;

    try {
      if (updatedQuantity === 0) {
        await api.delete(`cart/${item.id}/`);
        setFeedback({ message: `${item.product?.name ?? "Item"} removed from cart.`, type: "warning" });
      } else {
        await api.patch(`cart/${item.id}/`, { quantity: updatedQuantity });
        setFeedback({ message: `${item.product?.name ?? "Item"} quantity updated.`, type: "success" });
      }
      await refreshCart();
    } catch {
      setFeedback({ message: "Unable to update cart.", type: "danger" });
    }
  };

  const handleRemove = async (item) => {
    try {
      await api.delete(`cart/${item.id}/`);
      await refreshCart();
      setFeedback({ message: `${item.product?.name ?? "Item"} removed from cart.`, type: "warning" });
    } catch {
      setFeedback({ message: "Unable to remove item.", type: "danger" });
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="container py-5 text-center">
        <h3>Your cart is empty</h3>
        <Link to="/signin" className="btn btn-primary mt-3">Sign In</Link>
      </div>
    );
  }

  const items = cartSummary?.items || [];

  const subtotal = items.reduce(
    (sum, item) => sum + (item.product?.discount_price ?? item.product?.price ?? 0) * (item.quantity ?? 0),
    0
  );

  const total_discount = items.reduce(
    (sum, item) => sum + ((item.product?.price ?? 0) - (item.product?.discount_price ?? item.product?.price ?? 0)) * (item.quantity ?? 0),
    0
  );

  const total_amount = subtotal;

  return (
    <div className="container py-5">
      <h2 className="mb-4">🛒 Your Cart</h2>

      <FeedbackMessage
        type={feedback.type}
        message={feedback.message}
        onClose={() => setFeedback({ message: "", type: "success" })}
      />

      {loading ? (
        <div className="d-flex justify-content-center py-5"><Loader /></div>
      ) : items.length === 0 ? (
        <div className="text-center py-5">
          <p className="text-muted">No items in cart.</p>
          <Link to="/products" className="btn btn-outline-primary">Shop Now</Link>
        </div>
      ) : (
        <div className="row g-4">
          {/* CART ITEMS */}
          <div className="col-lg-8">
            {items.map((item) => {
              const product = item.product || {};
              const hasOffer = product.discount_price;
              const imageUrl = product.image?.startsWith("http") ? product.image : `${MEDIA_BASE_URL}${product.image ?? ""}`;

              return (
                <div key={item.id} className="card mb-3 shadow-sm border-0 rounded-4">
                  <div className="card-body">
                    <div className="row g-3 align-items-center">
                      {/* IMAGE */}
                      <div className="col-md-3">
                        <img src={imageUrl} alt={product.name} className="img-fluid rounded" style={{ height: 120, objectFit: "cover" }} />
                      </div>

                      {/* PRODUCT INFO */}
                      <div className="col-md-5">
                        <h6 className="fw-bold">{product.name}</h6>
                        <small className="text-muted">{product.category?.name}</small>

                        <div className="mt-2">
                          {hasOffer ? (
                            <>
                              <span className="text-muted text-decoration-line-through me-2">₹ {product.price}</span>
                              <span className="fw-bold text-success">₹ {product.discount_price}</span>
                            </>
                          ) : (
                            <span className="fw-bold">₹ {product.price}</span>
                          )}
                        </div>
                      </div>

                      {/* QUANTITY */}
                      <div className="col-md-2 text-center">
                        <button className="btn btn-outline-secondary btn-sm" onClick={() => handleQuantityChange(item, -1)}>-</button>
                        <span className="mx-2 fw-bold">{item.quantity}</span>
                        <button className="btn btn-outline-secondary btn-sm" onClick={() => handleQuantityChange(item, 1)}>+</button>
                      </div>

                      {/* SUBTOTAL */}
                      <div className="col-md-2 text-end">
                        <div className="fw-semibold">Subtotal</div>
                        <div>₹ {(hasOffer ? product.discount_price : product.price) * (item.quantity ?? 0)}</div>
                        <button className="btn btn-link text-danger p-0 mt-2" onClick={() => handleRemove(item)}>Remove</button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* ORDER SUMMARY */}
          <div className="col-lg-4">
            <div className="card shadow-sm border-0 rounded-4">
              <div className="card-body">
                <h5 className="mb-3">Order Summary</h5>
                <div className="d-flex justify-content-between mb-2">
                  <span>Items</span>
                  <span>{cartSummary.total_items}</span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span>Subtotal</span>
                  <span>₹ {subtotal.toFixed(2)}</span>
                </div>
                {total_discount > 0 && (
                  <div className="d-flex justify-content-between text-success mb-2">
                    <span>Offer Discount</span>
                    <span>- ₹ {total_discount.toFixed(2)}</span>
                  </div>
                )}
                <hr />
                <div className="d-flex justify-content-between fw-bold fs-5">
                  <span>Total Payable</span>
                  <span>₹ {total_amount.toFixed(2)}</span>
                </div>
                <button className="btn btn-primary w-100 mt-3" onClick={() => navigate("/payment")}>Proceed to Payment</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;
