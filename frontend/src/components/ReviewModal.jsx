// // ReviewModal.jsx
// import { useState } from "react";
// import { FaStar } from "react-icons/fa";
// import { useAuth } from "../context/AuthContext.jsx";
// import api from "../services/api.js";

// const ReviewModal = ({ product, onClose }) => {
//   const { isAuthenticated } = useAuth();
//   const [rating, setRating] = useState(5);
//   const [comment, setComment] = useState("");
//   const [submitting, setSubmitting] = useState(false);
//   const [feedback, setFeedback] = useState({ message: "", type: "success" });

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!isAuthenticated) {
//       setFeedback({ message: "Login to submit a review.", type: "warning" });
//       return;
//     }
//     setSubmitting(true);
//     setFeedback({ message: "", type: "success" });
//     try {
//       await api.post("reviews/", { product_id: product.id, rating, comment });
//       setFeedback({ message: "Review submitted successfully!", type: "success" });
//       setRating(5);
//       setComment("");
//     } catch (err) {
//       setFeedback({ message: err?.response?.data?.detail || "Failed to submit review.", type: "danger" });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   return (
//     <div className="modal show d-block" tabIndex="-1">
//       <div className="modal-dialog modal-dialog-centered">
//         <div className="modal-content rounded-4 shadow-sm">
//           <div className="modal-header">
//             <h5 className="modal-title">Reviews for {product.name}</h5>
//             <button type="button" className="btn-close" onClick={onClose}></button>
//           </div>
//           <div className="modal-body">
//             {/* Feedback */}
//             {feedback.message && (
//               <div className={`alert alert-${feedback.type}`} role="alert">
//                 {feedback.message}
//               </div>
//             )}

//             {/* Existing Reviews */}
//             <div className="mb-3">
//               {product.reviews?.length === 0 ? (
//                 <p className="text-muted small">No reviews yet.</p>
//               ) : (
//                 product.reviews.map((r) => (
//                   <div key={r.id} className="mb-2 border-bottom pb-1">
//                     <strong>{r.user}</strong>{" "}
//                     <span className="text-warning">
//                       {"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}
//                     </span>
//                     <p className="mb-0 small">{r.comment}</p>
//                   </div>
//                 ))
//               )}
//             </div>

//             {/* Submit Review */}
//             <form onSubmit={handleSubmit}>
//               <label className="form-label">Your Rating:</label>
//               <div className="mb-2">
//                 {[1, 2, 3, 4, 5].map((star) => (
//                   <FaStar
//                     key={star}
//                     className="me-1 cursor-pointer"
//                     color={star <= rating ? "gold" : "lightgray"}
//                     onClick={() => setRating(star)}
//                   />
//                 ))}
//               </div>
//               <textarea
//                 className="form-control mb-2"
//                 placeholder="Write your review..."
//                 rows={3}
//                 value={comment}
//                 onChange={(e) => setComment(e.target.value)}
//               />
//               <button type="submit" className="btn btn-primary w-100" disabled={submitting}>
//                 {submitting ? "Submitting..." : "Submit Review"}
//               </button>
//             </form>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ReviewModal;




// // ReviewModal.jsx
// import { useState } from "react";
// import { FaStar } from "react-icons/fa";
// import { useAuth } from "../context/AuthContext.jsx";
// import api from "../services/api.js";

// const ReviewModal = ({ product, onClose }) => {
//   const { isAuthenticated } = useAuth();
//   const [rating, setRating] = useState(5);
//   const [comment, setComment] = useState("");
//   const [submitting, setSubmitting] = useState(false);
//   const [feedback, setFeedback] = useState({ message: "", type: "success" });

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!isAuthenticated) {
//       setFeedback({ message: "Login to submit a review.", type: "warning" });
//       return;
//     }
//     setSubmitting(true);
//     setFeedback({ message: "", type: "success" });
//     try {
//       // ✅ Correct API endpoint
//       await api.post("product-reviews/", { product_id: product.id, rating, comment });

//       setFeedback({ message: "Review submitted successfully!", type: "success" });
//       setRating(5);
//       setComment("");
//     } catch (err) {
//       setFeedback({ message: err?.response?.data?.detail || "Failed to submit review.", type: "danger" });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   return (
//     <div className="modal show d-block" tabIndex="-1">
//       <div className="modal-dialog modal-dialog-centered">
//         <div className="modal-content rounded-4 shadow-sm">
//           <div className="modal-header">
//             <h5 className="modal-title">Reviews for {product.name}</h5>
//             <button type="button" className="btn-close" onClick={onClose}></button>
//           </div>
//           <div className="modal-body">
//             {feedback.message && (
//               <div className={`alert alert-${feedback.type}`} role="alert">
//                 {feedback.message}
//               </div>
//             )}

//             <div className="mb-3">
//               {product.reviews?.length === 0 ? (
//                 <p className="text-muted small">No reviews yet.</p>
//               ) : (
//                 product.reviews.map((r) => (
//                   <div key={r.id} className="mb-2 border-bottom pb-1">
//                     <strong>{r.user}</strong>{" "}
//                     <span className="text-warning">
//                       {"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}
//                     </span>
//                     <p className="mb-0 small">{r.comment}</p>
//                   </div>
//                 ))
//               )}
//             </div>

//             <form onSubmit={handleSubmit}>
//               <label className="form-label">Your Rating:</label>
//               <div className="mb-2">
//                 {[1, 2, 3, 4, 5].map((star) => (
//                   <FaStar
//                     key={star}
//                     className="me-1 cursor-pointer"
//                     color={star <= rating ? "gold" : "lightgray"}
//                     onClick={() => setRating(star)}
//                   />
//                 ))}
//               </div>
//               <textarea
//                 className="form-control mb-2"
//                 placeholder="Write your review..."
//                 rows={3}
//                 value={comment}
//                 onChange={(e) => setComment(e.target.value)}
//               />
//               <button type="submit" className="btn btn-primary w-100" disabled={submitting}>
//                 {submitting ? "Submitting..." : "Submit Review"}
//               </button>
//             </form>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// // export default ReviewModal;
// import { useEffect, useState } from "react";
// import { FaStar } from "react-icons/fa";
// import { useAuth } from "../context/AuthContext.jsx";
// import api from "../services/api.js";

// const ReviewModal = ({ product, onClose }) => {
//   const { isAuthenticated } = useAuth();

//   const [rating, setRating] = useState(5);
//   const [comment, setComment] = useState("");
//   const [submitting, setSubmitting] = useState(false);
//   const [reviews, setReviews] = useState([]);
//   const [feedback, setFeedback] = useState({ message: "", type: "success" });

//   /* ✅ Load reviews */
//   useEffect(() => {
//     if (product?.id) {
//       api
//         .get(`product-reviews/?product=${product.id}`)
//         .then((res) => setReviews(res.data))
//         .catch(() => {});
//     }
//   }, [product]);

//   /* ✅ Submit review */
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!isAuthenticated) {
//       setFeedback({ message: "Login to submit a review.", type: "warning" });
//       return;
//     }

//     setSubmitting(true);
//     setFeedback({ message: "", type: "success" });

//     try {
//       await api.post("product-reviews/", {
//         product_id: product.id,
//         rating,
//         comment,
//       });

//       setFeedback({ message: "Review submitted successfully!", type: "success" });
//       setRating(5);
//       setComment("");

//       // 🔄 refresh reviews
//       const res = await api.get(`product-reviews/?product=${product.id}`);
//       setReviews(res.data);
//     } catch (err) {
//       const msg =
//         err?.response?.data?.detail ||
//         err?.response?.data?.non_field_errors?.[0] ||
//         "You can review only purchased products.";
//       setFeedback({ message: msg, type: "danger" });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   return (
//     <div className="modal show d-block" tabIndex="-1">
//       <div className="modal-dialog modal-dialog-centered modal-lg">
//         <div className="modal-content rounded-4 shadow">
//           <div className="modal-header">
//             <h5 className="modal-title">Reviews for {product.name}</h5>
//             <button className="btn-close" onClick={onClose}></button>
//           </div>

//           <div className="modal-body">
//             {/* ✅ Feedback */}
//             {feedback.message && (
//               <div className={`alert alert-${feedback.type}`}>
//                 {feedback.message}
//               </div>
//             )}

//             {/* ✅ Existing Reviews */}
//             <div className="mb-4">
//               {reviews.length === 0 ? (
//                 <p className="text-muted small">No reviews yet.</p>
//               ) : (
//                 reviews.map((r) => (
//                   <div key={r.id} className="border-bottom mb-2 pb-2">
//                     <strong>{r.user}</strong>
//                     <div className="text-warning">
//                       {"★".repeat(r.rating)}
//                       {"☆".repeat(5 - r.rating)}
//                     </div>
//                     <p className="small mb-0">{r.comment}</p>
//                   </div>
//                 ))
//               )}
//             </div>

//             {/* ✅ Review Form */}
//             <form onSubmit={handleSubmit}>
//               <label className="form-label fw-semibold">Your Rating</label>

//               <div className="mb-2">
//                 {[1, 2, 3, 4, 5].map((star) => (
//                   <FaStar
//                     key={star}
//                     size={22}
//                     className="me-1 cursor-pointer"
//                     color={star <= rating ? "gold" : "#ddd"}
//                     onClick={() => setRating(star)}
//                   />
//                 ))}
//               </div>

//               <textarea
//                 className="form-control mb-3"
//                 rows={3}
//                 placeholder="Write your review..."
//                 value={comment}
//                 onChange={(e) => setComment(e.target.value)}
//               />

//               <button
//                 type="submit"
//                 className="btn btn-primary w-100"
//                 disabled={submitting}
//               >
//                 {submitting ? "Submitting..." : "Submit Review"}
//               </button>
//             </form>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ReviewModal;
import { useEffect, useState } from "react";
import { FaStar } from "react-icons/fa";
import api from "../services/api.js";
import { useAuth } from "../context/AuthContext.jsx";

const ReviewModal = ({ product, onClose }) => {
  const { isAuthenticated } = useAuth();
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [reviews, setReviews] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({ message: "", type: "success" });

  useEffect(() => {
    if (product?.id) {
      api.get(`product-reviews/?product=${product.id}`).then(res => setReviews(res.data));
    }
  }, [product]);

  const submitReview = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) return setFeedback({ message: "Login to submit a review.", type: "warning" });

    setSubmitting(true);
    try {
      await api.post("product-reviews/", { product_id: product.id, rating, comment });
      const res = await api.get(`product-reviews/?product=${product.id}`);
      setReviews(res.data);
      setComment(""); setRating(5);
      setFeedback({ message: "Review submitted!", type: "success" });
    } catch (err) {
      setFeedback({ message: "Could not submit review.", type: "danger" });
    } finally { setSubmitting(false); }
  };

  return (
    <div className="modal show d-block">
      <div className="modal-dialog modal-lg modal-dialog-centered">
        <div className="modal-content rounded-4 shadow">
          <div className="modal-header">
            <h5 className="modal-title">Reviews for {product.name}</h5>
            <button className="btn-close" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            {feedback.message && <div className={`alert alert-${feedback.type}`}>{feedback.message}</div>}
            <div className="mb-4">
              {reviews.length === 0 ? <p>No reviews yet.</p> :
                reviews.map(r => (
                  <div key={r.id} className="border-bottom mb-2 pb-2">
                    <strong>{r.user}</strong>
                    <div className="text-warning">{"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}</div>
                    <p>{r.comment}</p>
                  </div>
                ))}
            </div>
            <form onSubmit={submitReview}>
              <div className="mb-2">
                {[1,2,3,4,5].map(s => <FaStar key={s} color={s <= rating ? "gold" : "#ddd"} onClick={()=>setRating(s)} className="me-1 cursor-pointer"/> )}
              </div>
              <textarea value={comment} onChange={e=>setComment(e.target.value)} className="form-control mb-3" placeholder="Write your review..."/>
              <button type="submit" className="btn btn-primary w-100" disabled={submitting}>{submitting ? "Submitting..." : "Submit Review"}</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewModal;
