// import { useEffect, useState } from "react";
// import FeedbackMessage from "../components/FeedbackMessage.jsx";
// import Loader from "../components/Loader.jsx";
// import { useAuth } from "../context/AuthContext.jsx";
// import api from "../services/api.js";

// import {
//   LineChart,
//   Line,
//   XAxis,
//   YAxis,
//   Tooltip,
//   ResponsiveContainer,
//   PieChart,
//   Pie,
//   Cell,
//   Legend,
// } from "recharts";

// const COLORS = ["#EC4899", "#4F46E5", "#0EA5E9", "#10B981", "#F59E0B"];

// const UserDashboardPage = () => {
//   const { user } = useAuth();
//   const [dashboard, setDashboard] = useState(null);
//   const [error, setError] = useState("");
//   const [message, setMessage] = useState("");
//   const [loading, setLoading] = useState(true);

//   // Profile Edit State
//   const [showModal, setShowModal] = useState(false);
//   const [editName, setEditName] = useState("");
//   const [editEmail, setEditEmail] = useState("");

//   // Create dummy monthly data
//   const monthlyData = [
//     { month: "Jan", orders: Math.floor(Math.random() * 5) },
//     { month: "Feb", orders: Math.floor(Math.random() * 5) },
//     { month: "Mar", orders: Math.floor(Math.random() * 5) },
//     { month: "Apr", orders: Math.floor(Math.random() * 5) },
//     { month: "May", orders: Math.floor(Math.random() * 5) },
//     { month: "Jun", orders: dashboard?.stats?.totalOrders || 0 },
//   ];

//   // Spend breakdown
//   const spendingData =
//     dashboard?.recentOrders?.map((o) => ({
//       name: `Order #${o.id}`,
//       value: Number(o.total_amount),
//     })) || [];

//   useEffect(() => {
//     const fetchDashboard = async () => {
//       setLoading(true);
//       setError("");
//       try {
//         const { data } = await api.get("dashboard/user/");
//         setDashboard(data);
//       } catch {
//         setError("Unable to load dashboard details. Please try again soon.");
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchDashboard();
//   }, []);

//   // Open Modal and Load User Data
//   const openEditModal = () => {
//     setEditName(user?.first_name || user?.username);
//     setEditEmail(user?.email);
//     setShowModal(true);
//   };

//   // Save Profile (Frontend only)
//   const saveProfile = () => {
//     setShowModal(false);
//     setMessage("Profile updated successfully! (Demo mode)");
//   };

//   if (loading) {
//     return (
//       <div className="container py-5 d-flex justify-content-center">
//         <Loader />
//       </div>
//     );
//   }

//   return (
//     <div
//       className="container py-5"
//       style={{
//         background: "linear-gradient(135deg, #EEF2FF, #FDF2F8)",
//         borderRadius: "20px",
//         padding: "30px",
//       }}
//     >
//       {message && (
//         <FeedbackMessage
//           type="success"
//           message={message}
//           onClose={() => setMessage("")}
//         />
//       )}

//       {/* Profile Section */}
//       <div className="row g-4 mb-4">
//         <div className="col-md-4">
//           <div
//             className="p-4 shadow-sm h-100"
//             style={{
//               borderRadius: "20px",
//               background: "#FFFFFF",
//               border: "1px solid #E5E7EB",
//               transition: "0.3s",
//             }}
//           >
//             <div className="d-flex justify-content-between align-items-center">
//               <h2 className="h5 mb-3" style={{ color: "#4F46E5" }}>
//                 👤 Profile
//               </h2>
//               <button
//                 className="btn btn-sm"
//                 style={{
//                   border: "1px solid #4F46E5",
//                   color: "#4F46E5",
//                   borderRadius: "10px",
//                 }}
//                 onClick={openEditModal}
//               >
//                 Edit
//               </button>
//             </div>

//             <p className="mb-1 fw-semibold">{editName}</p>
//             <p className="text-muted small mb-1">{editEmail}</p>
//             <p className="text-muted small mb-0">
//               Member since{" "}
//               {new Date(user?.date_joined || new Date()).toLocaleDateString()}
//             </p>
//           </div>
//         </div>

//         {/* Stats */}
//         <div className="col-md-8">
//           <div className="row g-3">
//             {[
//               { label: "Orders", value: dashboard?.stats?.totalOrders },
//               { label: "Wishlist", value: dashboard?.stats?.wishlistCount },
//               { label: "Cart items", value: dashboard?.stats?.cartItems },
//             ].map((item, i) => (
//               <div className="col-sm-4" key={i}>
//                 <div
//                   className="p-4 text-center shadow-sm"
//                   style={{
//                     borderRadius: "20px",
//                     background: "white",
//                     border: "1px solid #E5E7EB",
//                     transition: "0.3s",
//                   }}
//                 >
//                   <p className="text-muted mb-1 small">{item.label}</p>
//                   <p
//                     className="display-6 mb-0"
//                     style={{ color: "#EC4899", fontWeight: 700 }}
//                   >
//                     {item.value || 0}
//                   </p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* Charts Section */}
//       <div className="row g-4 mb-4">
//         <div className="col-md-6">
//           <div
//             className="p-4 shadow-sm"
//             style={{
//               borderRadius: "20px",
//               background: "#FFFFFF",
//               border: "1px solid #E5E7EB",
//             }}
//           >
//             <h2 className="h6 mb-3" style={{ color: "#4F46E5" }}>
//               📈 Order Trend (6 months)
//             </h2>
//             <ResponsiveContainer width="100%" height={250}>
//               <LineChart data={monthlyData}>
//                 <XAxis dataKey="month" />
//                 <YAxis />
//                 <Tooltip />
//                 <Line
//                   type="monotone"
//                   dataKey="orders"
//                   stroke="#EC4899"
//                   strokeWidth={3}
//                 />
//               </LineChart>
//             </ResponsiveContainer>
//           </div>
//         </div>

//         <div className="col-md-6">
//           <div
//             className="p-4 shadow-sm"
//             style={{
//               borderRadius: "20px",
//               background: "#FFFFFF",
//               border: "1px solid #E5E7EB",
//             }}
//           >
//             <h2 className="h6 mb-3" style={{ color: "#4F46E5" }}>
//               🛒 Spending Breakdown
//             </h2>
//             <ResponsiveContainer width="100%" height={250}>
//               <PieChart>
//                 <Pie
//                   data={spendingData}
//                   dataKey="value"
//                   nameKey="name"
//                   outerRadius={90}
//                   label
//                 >
//                   {spendingData.map((_, index) => (
//                     <Cell key={index} fill={COLORS[index % COLORS.length]} />
//                   ))}
//                 </Pie>
//                 <Legend />
//               </PieChart>
//             </ResponsiveContainer>
//           </div>
//         </div>
//       </div>

//       {/* Recent Orders */}
//       <section>
//         <h2 className="h5 mb-3" style={{ color: "#4F46E5", fontWeight: 700 }}>
//           🧾 Recent Orders
//         </h2>
//         {dashboard?.recentOrders?.length ? (
//           <div className="table-responsive">
//             <table className="table align-middle">
//               <thead style={{ background: "#EEF2FF" }}>
//                 <tr>
//                   <th>Order #</th>
//                   <th>Placed on</th>
//                   <th>Status</th>
//                   <th>Payment</th>
//                   <th>Total</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {dashboard.recentOrders.map((order) => (
//                   <tr key={order.id}>
//                     <td>{order.id}</td>
//                     <td>{new Date(order.created_at).toLocaleDateString()}</td>
//                     <td>
//                       <span
//                         className="badge"
//                         style={{
//                           background: "#EC489933",
//                           color: "#EC4899",
//                         }}
//                       >
//                         {order.status}
//                       </span>
//                     </td>
//                     <td>{order.payment_method}</td>
//                     <td>Rs. {Number(order.total_amount).toFixed(2)}</td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         ) : (
//           <p className="text-muted">
//             You have not placed any orders yet. Start shopping now!
//           </p>
//         )}
//       </section>

//       {/* Edit Profile Modal */}
//       {showModal && (
//         <div
//           className="modal fade show d-block"
//           tabIndex="-1"
//           style={{ background: "rgba(0,0,0,0.5)" }}
//         >
//           <div className="modal-dialog">
//             <div className="modal-content p-2" style={{ borderRadius: "20px" }}>
//               <div className="modal-header">
//                 <h5 className="modal-title" style={{ color: "#4F46E5" }}>
//                   Edit Profile
//                 </h5>
//                 <button
//                   className="btn-close"
//                   onClick={() => setShowModal(false)}
//                 ></button>
//               </div>

//               <div className="modal-body">
//                 <label className="form-label">Name</label>
//                 <input
//                   type="text"
//                   className="form-control mb-3"
//                   value={editName}
//                   onChange={(e) => setEditName(e.target.value)}
//                 />

//                 <label className="form-label">Email</label>
//                 <input
//                   type="email"
//                   className="form-control"
//                   value={editEmail}
//                   onChange={(e) => setEditEmail(e.target.value)}
//                 />
//               </div>

//               <div className="modal-footer">
//                 <button
//                   className="btn btn-secondary"
//                   onClick={() => setShowModal(false)}
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   className="btn btn-primary"
//                   style={{ background: "#4F46E5" }}
//                   onClick={saveProfile}
//                 >
//                   Save Changes
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default UserDashboardPage;
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import FeedbackMessage from "../components/FeedbackMessage.jsx";
import Loader from "../components/Loader.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import api from "../services/api.js";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

const COLORS = ["#EC4899", "#4F46E5", "#0EA5E9", "#10B981", "#F59E0B"];

const UserDashboardPage = () => {
  const { user } = useAuth();

  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [editName, setEditName] = useState("");
  const [editEmail, setEditEmail] = useState("");

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const { data } = await api.get("dashboard/user/");
        setDashboard(data);
      } catch (err) {
        setError("Unable to load dashboard.");
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  const monthlyData = [
    { month: "Jan", orders: 1 },
    { month: "Feb", orders: 2 },
    { month: "Mar", orders: 1 },
    { month: "Apr", orders: 3 },
    { month: "May", orders: 2 },
    { month: "Jun", orders: dashboard?.stats?.totalOrders || 0 },
  ];

  const spendingData =
    dashboard?.recentOrders?.map((o) => ({
      name: `Order #${o.id}`,
      value: Number(o.total_amount),
    })) || [];

  const openEditModal = () => {
    setEditName(user?.username || "");
    setEditEmail(user?.email || "");
    setShowModal(true);
  };

  const saveProfile = () => {
    setShowModal(false);
    setMessage("Profile updated successfully (demo)");
  };

  if (loading) {
    return (
      <div className="container py-5 d-flex justify-content-center">
        <Loader />
      </div>
    );
  }

  return (
    <div className="container py-5">
      {error && (
        <FeedbackMessage
          type="danger"
          message={error}
          onClose={() => setError("")}
        />
      )}

      {message && (
        <FeedbackMessage
          type="success"
          message={message}
          onClose={() => setMessage("")}
        />
      )}

      {/* ================= PROFILE + STAT BOXES ================= */}
      <div className="row g-4 mb-4">
        {/* PROFILE */}
        <div className="col-md-4">
          <div className="card shadow-sm border-0 rounded-4 h-100">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="text-primary mb-0">👤 Profile</h5>
                <button
                  className="btn btn-sm btn-outline-primary"
                  onClick={openEditModal}
                >
                  Edit
                </button>
              </div>

              <h6 className="fw-bold">{user?.username}</h6>
              <p className="text-muted mb-1">{user?.email}</p>
              <small className="text-muted">
                Joined on{" "}
                {new Date(user?.date_joined || new Date()).toLocaleDateString()}
              </small>
            </div>
          </div>
        </div>

        {/* STAT BOXES */}
        <div className="col-md-8">
          <div className="row g-3">
            {[
              {
                label: "Orders",
                value: dashboard?.stats?.totalOrders,
                icon: "🧾",
                color: "primary",
                link: "/orders",
              },
              {
                label: "Wishlist",
                value: dashboard?.stats?.wishlistCount,
                icon: "❤️",
                color: "danger",
                link: "/wishlist",
              },
              {
                label: "Cart",
                value: dashboard?.stats?.cartItems,
                icon: "🛒",
                color: "success",
                link: "/cart",
              },
            ].map((item, i) => (
              <div className="col-sm-4" key={i}>
                <Link to={item.link} className="text-decoration-none">
                  <div
                    className="card shadow-sm border-0 rounded-4 text-center h-100"
                    style={{ transition: "0.3s", cursor: "pointer" }}
                  >
                    <div className="card-body">
                      <div
                        className={`rounded-circle mx-auto mb-2 d-flex align-items-center justify-content-center bg-${item.color}-subtle`}
                        style={{ width: 55, height: 55, fontSize: 22 }}
                      >
                        <span className={`text-${item.color}`}>{item.icon}</span>
                      </div>
                      <p className="text-muted mb-1">{item.label}</p>
                      <h2 className={`fw-bold text-${item.color}`}>
                        {item.value || 0}
                      </h2>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ================= CHARTS ================= */}
      <div className="row g-4 mb-4">
        <div className="col-md-6">
          <div className="card shadow-sm border-0 rounded-4">
            <div className="card-body">
              <h6 className="text-primary mb-3">📈 Order Trend</h6>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={monthlyData}>
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line dataKey="orders" stroke="#EC4899" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card shadow-sm border-0 rounded-4">
            <div className="card-body">
              <h6 className="text-primary mb-3">🛒 Spending</h6>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie data={spendingData} dataKey="value" outerRadius={90} label>
                    {spendingData.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Pie>
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {/* ================= RECENT ORDERS ================= */}
      <section>
        <h5 className="text-primary mb-3">🧾 Recent Orders</h5>

        {dashboard?.recentOrders?.length ? (
          <div className="table-responsive">
            <table className="table table-bordered align-middle">
              <thead className="table-light">
                <tr>
                  <th>No</th>
                  <th>Date</th>
                  <th>Products</th>
                  <th>Status</th>
                  <th>Payment</th>
                  <th>Total Paid</th>
                </tr>
              </thead>
              <tbody>
                {dashboard.recentOrders.map((order) => {
                  // Calculate total after discounts
                  const finalTotal = order.items?.reduce((sum, item) => {
                    const price = item.product?.discount_price ?? item.product?.price;
                    return sum + price * item.quantity;
                  }, 0);

                  return (
                    <tr key={order.id}>
                      <td>{order.id}</td>
                      <td>{new Date(order.created_at).toLocaleDateString()}</td>
                      <td>
                        <ul className="mb-0 ps-3">
                          {order.items?.map((item, i) => (
                            <li key={i} className="small">
                              {item.product?.name} × {item.quantity}{" "}
                              {item.product?.discount_price &&
                                `(₹${item.product.discount_price} each)`}
                            </li>
                          ))}
                        </ul>
                      </td>
                      <td>
                        <span className="badge bg-danger-subtle text-danger">
                          {order.status}
                        </span>
                      </td>
                      <td>{order.payment_method}</td>
                      <td>
                        ₹ {Number(finalTotal).toFixed(2)}{" "}
                        {finalTotal < order.total_amount && (
                          <span className="badge bg-success ms-1">
                            Discount Applied
                          </span>
                        )}
                      </td>
                      <td>
  <Link
    to={`/order/${order.id}`}
    className="btn btn-sm btn-primary"
  >
    Track
  </Link>
</td>

                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-muted">No orders placed yet.</p>
        )}
      </section>

      {/* ================= EDIT PROFILE MODAL ================= */}
      {showModal && (
        <div
          className="modal fade show d-block"
          style={{ background: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog">
            <div className="modal-content rounded-4">
              <div className="modal-header">
                <h5>Edit Profile</h5>
                <button
                  className="btn-close"
                  onClick={() => setShowModal(false)}
                />
              </div>
              <div className="modal-body">
                <input
                  className="form-control mb-3"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                />
                <input
                  className="form-control"
                  value={editEmail}
                  onChange={(e) => setEditEmail(e.target.value)}
                />
              </div>
              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
                <button className="btn btn-primary" onClick={saveProfile}>
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserDashboardPage;
