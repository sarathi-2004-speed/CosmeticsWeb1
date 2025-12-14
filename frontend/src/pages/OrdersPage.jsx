// import { useEffect, useState } from "react";
// import api from "../services/api";

// const OrdersPage = () => {
//   const [orders, setOrders] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     api.get("/orders/")
//       .then((res) => setOrders(res.data))
//       .catch(() => console.error("Failed to load orders"))
//       .finally(() => setLoading(false));
//   }, []);

//   if (loading) {
//     return <p className="text-center mt-5">Loading orders...</p>;
//   }

//   return (
//     <div className="container mt-4">
//       <h3 className="mb-4">🧾 My Orders</h3>

//       {orders.length === 0 ? (
//         <p>No orders found.</p>
//       ) : (
//         <div className="table-responsive">
//           <table className="table table-bordered align-middle">
//             <thead className="table-light">
//               <tr>
//                 <th>#</th>
//                 <th>Date</th>
//                 <th>Status</th>
//                 <th>Payment</th>
//                 <th>Total</th>
//               </tr>
//             </thead>
//             <tbody>
//               {orders.map((order) => (
//                 <tr key={order.id}>
//                   <td>{order.id}</td>
//                   <td>{new Date(order.created_at).toLocaleDateString()}</td>
//                   <td>
//                     <span className="badge bg-warning text-dark">
//                       {order.status}
//                     </span>
//                   </td>
//                   <td>{order.payment_method}</td>
//                   <td>₹ {order.total_amount}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}
//     </div>
//   );
// };

// export default OrdersPage;




// import { useEffect, useState } from "react";
// import api from "../services/api";

// const OrdersPage = () => {
//   const [orders, setOrders] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     api.get("/orders/")
//       .then((res) => setOrders(res.data))
//       .catch(() => console.error("Failed to load orders"))
//       .finally(() => setLoading(false));
//   }, []);

//   if (loading) {
//     return <p className="text-center mt-5">Loading orders...</p>;
//   }

//   // ✅ Function to return correct badge based on order status
//   const getStatusBadge = (status) => {
//     const normalized = status?.toLowerCase() || "pending";

//     let badgeClass = "bg-warning text-dark"; // default for pending
//     if (normalized === "delivered") badgeClass = "bg-success";
//     else if (normalized === "processing" || normalized === "shipped") badgeClass = "bg-info text-dark";
//     else if (normalized === "cancelled") badgeClass = "bg-danger";

//     // Capitalize first letter for display
//     const displayText = normalized.charAt(0).toUpperCase() + normalized.slice(1);

//     return <span className={`badge ${badgeClass}`}>{displayText}</span>;
//   };

//   return (
//     <div className="container mt-4">
//       <h3 className="mb-4">🧾 My Orders</h3>

//       {orders.length === 0 ? (
//         <p>No orders found.</p>
//       ) : (
//         <div className="table-responsive">
//           <table className="table table-bordered align-middle">
//             <thead className="table-light">
//               <tr>
//                 <th>No</th>
//                 <th>Date</th>
//                 <th>Status</th>
//                 <th>Payment</th>
//                 <th>Total</th>
//               </tr>
//             </thead>
//             <tbody>
//               {orders.map((order) => (
//                 <tr key={order.id}>
//                   <td>{order.id}</td>
//                   <td>{new Date(order.created_at).toLocaleDateString()}</td>
//                   <td>{getStatusBadge(order.status)}</td>
//                   <td>{order.payment_method}</td>
//                   <td>₹ {Number(order.total_amount).toFixed(2)}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}
//     </div>
//   );
// };

// export default OrdersPage;


// import { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import api from "../services/api";

// const OrdersPage = () => {
//   const [orders, setOrders] = useState([]);

//   useEffect(() => {
//     loadOrders();
//   }, []);

//   const loadOrders = async () => {
//     try {
//       const { data } = await api.get("orders/");
//       setOrders(data);
//     } catch (err) {
//       console.log("Failed to load orders");
//     }
//   };

//   const getStatusBadge = (status) => {
//     switch (status) {
//       case "pending":
//         return <span className="badge bg-warning">Pending</span>;
//       case "processing":
//         return <span className="badge bg-info">Processing</span>;
//       case "shipped":
//         return <span className="badge bg-primary">Shipped</span>;
//       case "delivered":
//         return <span className="badge bg-success">Delivered</span>;
//       default:
//         return <span className="badge bg-secondary">{status}</span>;
//     }
//   };

//   return (
//     <div className="container mt-4">
//       <h2>My Orders</h2>

//       <table className="table table-bordered mt-3">
//         <thead>
//           <tr>
//             <th>ID</th>
//             <th>Date</th>
//             <th>Status</th>
//             <th>Payment</th>
//             <th>Total</th>
//             <th>Track</th>
//           </tr>
//         </thead>

//         <tbody>
//           {orders.map((order) => (
//             <tr key={order.id}>
//               <td>{order.id}</td>
//               <td>{new Date(order.created_at).toLocaleString()}</td>
//               <td>{getStatusBadge(order.status)}</td>
//               <td>{order.payment_method}</td>
//               <td>₹ {order.total_amount}</td>
//               <td>
//                 <Link
//                   className="btn btn-sm btn-outline-primary"
//                   to={`/orders/${order.id}/track`}
//                 >
//                   Track
//                 </Link>
//               </td>
//             </tr>
//           ))}
//         </tbody>

//       </table>
//     </div>
//   );
// };

// export default OrdersPage;

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import { FaTruck } from "react-icons/fa";

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      const { data } = await api.get("orders/");
      setOrders(data);
    } catch (err) {
      console.log("Failed to load orders");
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "pending":
        return <span className="badge bg-warning text-dark">Pending</span>;
      case "processing":
        return <span className="badge bg-info text-dark">Processing</span>;
      case "shipped":
        return <span className="badge bg-primary">Shipped</span>;
      case "delivered":
        return <span className="badge bg-success">Delivered</span>;
      default:
        return <span className="badge bg-secondary">{status}</span>;
    }
  };

  return (
    <div className="container py-5">
      <h2 className="mb-4">My Orders</h2>

      <div className="table-responsive">
        <table className="table table-bordered table-hover align-middle">
          <thead className="table-light">
            <tr>
              <th>ID</th>
              <th>Date</th>
              <th>Status</th>
              <th>Payment</th>
              <th>Total</th>
              <th>Track</th>
            </tr>
          </thead>

          <tbody>
            {orders.length > 0 ? (
              orders.map((order) => (
                <tr key={order.id}>
                  <td>#{order.id}</td>
                  <td>{new Date(order.created_at).toLocaleDateString()}</td>
                  <td>{getStatusBadge(order.status)}</td>
                  <td>{order.payment_method}</td>
                  <td>₹ {order.total_amount}</td>
                  <td>
                    <Link
                      className="btn btn-sm btn-outline-primary d-flex align-items-center gap-1"
                      to={`/order/${order.id}`} // Correct path
                    >
                      <FaTruck /> Track
                    </Link>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="text-center text-muted">
                  No orders found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrdersPage;
