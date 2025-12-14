// import { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import FeedbackMessage from '../components/FeedbackMessage.jsx';
// import { useAuth } from '../context/AuthContext.jsx';
// import api from '../services/api.js';

// const PaymentPage = () => {
//   const { cartSummary, refreshCart } = useAuth();
//   const navigate = useNavigate();
//   const [formData, setFormData] = useState({
//     payment_method: 'gpay',
//     shipping_address: '',
//     billing_address: '',
//   });
//   const [feedback, setFeedback] = useState({ message: '', type: 'success' });
//   const [submitting, setSubmitting] = useState(false);

//   const handleChange = (event) => {
//     const { name, value } = event.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = async (event) => {
//     event.preventDefault();
//     if (cartSummary.total_items === 0) {
//       setFeedback({ message: 'Add items to your cart before checking out.', type: 'warning' });
//       return;
//     }
//     setSubmitting(true);
//     setFeedback({ message: '', type: 'success' });
//     try {
//       const { data } = await api.post('checkout/', formData); 
//       await refreshCart();
//       setFeedback({
//         message: `Payment confirmed. Order #${data.id} placed successfully!`,
//         type: 'success',
//       });
//       setTimeout(() => navigate('/dashboard'), 1500);
//     } catch (error) {
//       setFeedback({
//         message: error?.response?.data?.detail || 'Payment failed. Please try again.',
//         type: 'danger',
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   return (
//     <div className="container py-5">
//       <h1 className="h2 mb-4">Secure Checkout</h1>
//       <FeedbackMessage
//         type={feedback.type}
//         message={feedback.message}
//         onClose={() => setFeedback({ message: '', type: 'success' })}
//       />
//       <div className="row g-4">
//         <div className="col-lg-7">
//           <form className="border rounded-4 p-4 shadow-sm" onSubmit={handleSubmit}>
//             <h2 className="h5 mb-3">Payment Options</h2>
//             <div className="mb-3">
//               <label className="form-label">Choose your UPI or wallet</label>
//               <select
//                 name="payment_method"
//                 className="form-select"
//                 value={formData.payment_method}
//                 onChange={handleChange}
//               >
//                 <option value="gpay">Google Pay (UPI)</option>
//                 <option value="phonepe">PhonePe (UPI)</option>
//                 <option value="wallet">Digital Wallet</option>
//                 <option value="cod">Cash on Delivery</option>
//               </select>
//             </div>

//             <div className="mb-3">
//               <label htmlFor="shipping_address" className="form-label">
//                 Shipping address
//               </label>
//               <textarea
//                 id="shipping_address"
//                 name="shipping_address"
//                 className="form-control"
//                 rows="3"
//                 value={formData.shipping_address}
//                 onChange={handleChange}
//               />
//             </div>
//             <div className="mb-3">
//               <label htmlFor="billing_address" className="form-label">
//                 Billing address
//               </label>
//               <textarea
//                 id="billing_address"
//                 name="billing_address"
//                 className="form-control"
//                 rows="3"
//                 value={formData.billing_address}
//                 onChange={handleChange}
//               />
//             </div>

//             <button type="submit" className="btn btn-primary w-100 d-flex justify-content-center" disabled={submitting}>
//               {submitting ? (
//                 <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true" />
//               ) : (
//                 'Submit Payment'
//               )}
//             </button>
//           </form>
//         </div>
//         <div className="col-lg-5">
//           <div className="border rounded-4 p-4 shadow-sm">
//             <h2 className="h5 mb-3">Order Summary</h2>
//             <div className="d-flex justify-content-between mb-2">
//               <span>Items</span>
//               <span>{cartSummary.total_items}</span>
//             </div>
//             <div className="d-flex justify-content-between mb-4">
//               <span>Total payable</span>
//               <span className="fw-bold">Rs. {Number(cartSummary.total_amount).toFixed(2)}</span>
//             </div>
//             <p className="text-muted small">
//               Payments are securely processed via trusted UPI gateways and wallet partners. You will receive
//               an email confirmation with your order summary immediately after successful payment.
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default PaymentPage;


import { useState } from "react";
import { useNavigate } from "react-router-dom";
import FeedbackMessage from "../components/FeedbackMessage.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import api from "../services/api.js";

const PaymentPage = () => {
  const { cartSummary, refreshCart } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    payment_method: "gpay",
    shipping_address: "",
    billing_address: "",
  });
  const [feedback, setFeedback] = useState({ message: "", type: "success" });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (cartSummary.total_items === 0) {
      setFeedback({ message: "Cart is empty!", type: "warning" });
      return;
    }
    setSubmitting(true);
    setFeedback({ message: "", type: "success" });
    try {
      const { data } = await api.post("checkout/", formData);
      await refreshCart();
      setFeedback({
        message: `Payment confirmed. Order #${data.id} placed successfully!`,
        type: "success",
      });
      setTimeout(() => navigate("/dashboard"), 1500);
    } catch (error) {
      setFeedback({
        message: error?.response?.data?.detail || "Payment failed. Try again.",
        type: "danger",
      });
    } finally {
      setSubmitting(false);
    }
  };
    
  const subtotal = cartSummary.items.reduce(
    (sum, item) => sum + (item.product.discount_price ?? item.product.price) * item.quantity,
    0
  );
  const total_discount = cartSummary.items.reduce(
    (sum, item) =>
      sum +
      ((item.product.price - (item.product.discount_price ?? item.product.price)) *
        item.quantity),
    0
  );
  const total_amount = subtotal;

  return (
    <div className="container py-5">
      <h2 className="mb-4">Secure Checkout</h2>

      <FeedbackMessage
        type={feedback.type}
        message={feedback.message}
        onClose={() => setFeedback({ message: "", type: "success" })}
      />

      <div className="row g-4">
        <div className="col-lg-7">
          <form className="border rounded-4 p-4 shadow-sm" onSubmit={handleSubmit}>
            <h5 className="mb-3">Payment Options</h5>
            <select
              name="payment_method"
              className="form-select mb-3"
              value={formData.payment_method}
              onChange={handleChange}
            >
              <option value="gpay">Google Pay (UPI)</option>
              <option value="phonepe">PhonePe (UPI)</option>
              <option value="wallet">Digital Wallet</option>
              <option value="cod">Cash on Delivery</option>
            </select>

            <textarea
              className="form-control mb-3"
              name="shipping_address"
              placeholder="Shipping Address"
              rows={3}
              value={formData.shipping_address}
              onChange={handleChange}
            />
            <textarea
              className="form-control mb-3"
              name="billing_address"
              placeholder="Billing Address"
              rows={3}
              value={formData.billing_address}
              onChange={handleChange}
            />

            <button type="submit" className="btn btn-primary w-100" disabled={submitting}>
              {submitting ? "Processing..." : "Submit Payment"}
            </button>
          </form>
        </div>

        <div className="col-lg-5">
          <div className="border rounded-4 p-4 shadow-sm">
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
            <small className="text-muted d-block mt-2">
              Secure UPI / Wallet payments. Order confirmation will be sent after successful payment.
            </small>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;

