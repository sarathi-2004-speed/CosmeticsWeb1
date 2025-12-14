// import { useEffect, useState } from 'react';
// import FeedbackMessage from '../components/FeedbackMessage.jsx';
// import Loader from '../components/Loader.jsx';
// import api from '../services/api.js';

// // Recharts
// import {
//   LineChart,
//   Line,
//   BarChart,
//   Bar,
//   PieChart,
//   Pie,
//   Tooltip,
//   ResponsiveContainer,
//   Cell,
//   XAxis,
//   YAxis,
//   Legend,
// } from "recharts";

// const COLORS = ["#d63384", "#ff6fa2", "#ff9ecb", "#ffbfd9", "#ffdde8"];

// const AdminDashboardPage = () => {
//   const [dashboard, setDashboard] = useState(null);
//   const [monthlySales, setMonthlySales] = useState([]);
//   const [weeklySales, setWeeklySales] = useState([]);
//   const [categoryData, setCategoryData] = useState([]);
//   const [error, setError] = useState('');
//   const [loading, setLoading] = useState(true);

//   // Fetch admin dashboard
//   useEffect(() => {
//     const fetchDashboard = async () => {
//       setLoading(true);
//       setError('');

//       try {
//         const { data } = await api.get('dashboard/admin/');
//         setDashboard(data);

//         // Dummy chart data if backend does NOT send chart data
//         setMonthlySales(data.monthlySales || [
//           { month: "Jan", amount: 12000 },
//           { month: "Feb", amount: 15000 },
//           { month: "Mar", amount: 18000 },
//           { month: "Apr", amount: 25000 },
//           { month: "May", amount: 30000 },
//           { month: "Jun", amount: 28000 },
//         ]);

//         setWeeklySales(data.weeklySales || [
//           { week: "Mon", orders: 30 },
//           { week: "Tue", orders: 22 },
//           { week: "Wed", orders: 35 },
//           { week: "Thu", orders: 40 },
//           { week: "Fri", orders: 50 },
//           { week: "Sat", orders: 65 },
//           { week: "Sun", orders: 45 },
//         ]);

//         setCategoryData(data.categoryStats || [
//           { name: "Skin Care", orders: 120 },
//           { name: "Hair Care", orders: 90 },
//           { name: "Makeup", orders: 150 },
//           { name: "Perfume", orders: 80 },
//         ]);
//       } catch (err) {
//         setError("Unable to load admin metrics at the moment.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchDashboard();
//   }, []);

//   if (loading) {
//     return (
//       <div className="container py-5 d-flex justify-content-center">
//         <Loader />
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="container py-5">
//         <FeedbackMessage type="danger" message={error} onClose={() => setError('')} />
//       </div>
//     );
//   }

//   return (
//     <div className="container py-5">

//       {/* HEADER */}
//       <h1 className="display-6 fw-bold mb-4 text-danger">Admin Dashboard</h1>

//       {/* METRIC CARDS */}
//       <div className="row g-3 mb-5">
//         <div className="col-sm-3">
//           <div className="p-4 rounded-4 shadow-sm border-0 text-white" style={{ background: "#d63384" }}>
//             <p className="mb-1 small">Products</p>
//             <h2 className="mb-0">{dashboard.metrics.products}</h2>
//           </div>
//         </div>

//         <div className="col-sm-3">
//           <div className="p-4 rounded-4 shadow-sm border-0 text-white" style={{ background: "#ff6fa2" }}>
//             <p className="mb-1 small">Categories</p>
//             <h2 className="mb-0">{dashboard.metrics.categories}</h2>
//           </div>
//         </div>

//         <div className="col-sm-3">
//           <div className="p-4 rounded-4 shadow-sm border-0 text-white" style={{ background: "#ff8fb7" }}>
//             <p className="mb-1 small">Orders</p>
//             <h2 className="mb-0">{dashboard.metrics.orders}</h2>
//           </div>
//         </div>

//         <div className="col-sm-3">
//           <div className="p-4 rounded-4 shadow-sm border-0 text-white" style={{ background: "#ffbfd9" }}>
//             <p className="mb-1 small">Revenue</p>
//             <h2 className="mb-0">₹ {Number(dashboard.metrics.revenue).toFixed(2)}</h2>
//           </div>
//         </div>
//       </div>

//       {/* CHARTS SECTION */}
//       <div className="row g-4 mb-5">

//         {/* Monthly Sales Chart */}
//         <div className="col-lg-6">
//           <div className="p-4 shadow-sm border rounded-4">
//             <h5 className="mb-3 text-danger">Monthly Sales</h5>
//             <ResponsiveContainer width="100%" height={250}>
//               <LineChart data={monthlySales}>
//                 <XAxis dataKey="month" />
//                 <YAxis />
//                 <Tooltip />
//                 <Line type="monotone" dataKey="amount" stroke="#d63384" strokeWidth={3} />
//               </LineChart>
//             </ResponsiveContainer>
//           </div>
//         </div>

//         {/* Weekly Orders Chart */}
//         <div className="col-lg-6">
//           <div className="p-4 shadow-sm border rounded-4">
//             <h5 className="mb-3 text-danger">Weekly Orders</h5>
//             <ResponsiveContainer width="100%" height={250}>
//               <BarChart data={weeklySales}>
//                 <XAxis dataKey="week" />
//                 <YAxis />
//                 <Tooltip />
//                 <Bar dataKey="orders" fill="#ff6fa2" />
//               </BarChart>
//             </ResponsiveContainer>
//           </div>
//         </div>
//       </div>

//       {/* CATEGORY PIE CHART */}
//       <div className="row mb-5">
//         <div className="col-lg-6 mx-auto">
//           <div className="p-4 shadow-sm border rounded-4">
//             <h5 className="mb-3 text-danger">Category-wise Orders</h5>
//             <ResponsiveContainer width="100%" height={300}>
//               <PieChart>
//                 <Pie
//                   data={categoryData}
//                   dataKey="orders"
//                   nameKey="name"
//                   outerRadius={100}
//                   label
//                 >
//                   {categoryData.map((entry, index) => (
//                     <Cell key={index} fill={COLORS[index % COLORS.length]} />
//                   ))}
//                 </Pie>
//                 <Tooltip />
//                 <Legend />
//               </PieChart>
//             </ResponsiveContainer>
//           </div>
//         </div>
//       </div>

//       {/* RECENT ORDERS */}
//       <section className="mt-4">
//         <h2 className="h5 mb-3 text-danger">Recent Orders</h2>

//         {dashboard.recentOrders.length ? (
//           <div className="table-responsive">
//             <table className="table table-hover align-middle shadow-sm">
//               <thead className="table-danger">
//                 <tr>
//                   <th>Order #</th>
//                   <th>Customer</th>
//                   <th>Date</th>
//                   <th>Status</th>
//                   <th>Payment</th>
//                   <th>Total</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {dashboard.recentOrders.map((o) => (
//                   <tr key={o.id}>
//                     <td>{o.id}</td>
//                     <td>{o.user?.username || "Customer"}</td>
//                     <td>{new Date(o.created_at).toLocaleDateString()}</td>
//                     <td>
//                       <span className="badge bg-danger-subtle text-dark px-3 py-2 rounded-pill">
//                         {o.status}
//                       </span>
//                     </td>
//                     <td>{o.payment_method}</td>
//                     <td>₹ {Number(o.total_amount).toFixed(2)}</td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         ) : (
//           <p className="text-muted">No recent orders available.</p>
//         )}
//       </section>
//     </div>
//   );
// };

// export default AdminDashboardPage;
// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import FeedbackMessage from "../components/FeedbackMessage.jsx";
// import Loader from "../components/Loader.jsx";
// import api from "../services/api.js";

// // Recharts
// import {
//   LineChart,
//   Line,
//   BarChart,
//   Bar,
//   PieChart,
//   Pie,
//   Tooltip,
//   ResponsiveContainer,
//   Cell,
//   XAxis,
//   YAxis,
//   Legend,
// } from "recharts";

// const COLORS = ["#d63384", "#ff6fa2", "#ff9ecb", "#ffbfd9", "#ffdde8"];

// const AdminDashboardPage = () => {
//   const navigate = useNavigate();

//   const [dashboard, setDashboard] = useState(null);
//   const [monthlySales, setMonthlySales] = useState([]);
//   const [weeklySales, setWeeklySales] = useState([]);
//   const [categoryData, setCategoryData] = useState([]);
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchDashboard = async () => {
//       try {
//         const { data } = await api.get("dashboard/admin/");
//         setDashboard(data);

//         setMonthlySales(
//           data.monthlySales || [
//             { month: "Jan", amount: 12000 },
//             { month: "Feb", amount: 15000 },
//             { month: "Mar", amount: 18000 },
//             { month: "Apr", amount: 25000 },
//             { month: "May", amount: 30000 },
//             { month: "Jun", amount: 28000 },
//           ]
//         );

//         setWeeklySales(
//           data.weeklySales || [
//             { week: "Mon", orders: 30 },
//             { week: "Tue", orders: 22 },
//             { week: "Wed", orders: 35 },
//             { week: "Thu", orders: 40 },
//             { week: "Fri", orders: 50 },
//             { week: "Sat", orders: 65 },
//             { week: "Sun", orders: 45 },
//           ]
//         );

//         setCategoryData(
//           data.categoryStats || [
//             { name: "Garam Masala", orders: 120 },
//             { name: "Chilli Powder", orders: 90 },
//             { name: "Turmeric", orders: 150 },
//             { name: "Pepper", orders: 80 },
//           ]
//         );
//       } catch {
//         setError("Unable to load admin dashboard");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchDashboard();
//   }, []);

//   if (loading) {
//     return (
//       <div className="container py-5 d-flex justify-content-center">
//         <Loader />
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="container py-5">
//         <FeedbackMessage
//           type="danger"
//           message={error}
//           onClose={() => setError("")}
//         />
//       </div>
//     );
//   }

//   return (
//     <div className="container py-5">
//       <h1 className="fw-bold mb-4 text-danger">Admin Dashboard</h1>

//       {/* METRIC CARDS */}
//       <div className="row g-3 mb-5">
//         {[
//           {
//             label: "Products",
//             value: dashboard.metrics.products,
//             color: "#d63384",
//             path: "/admin/products",
//           },
//           {
//             label: "Categories",
//             value: dashboard.metrics.categories,
//             color: "#ff6fa2",
//             path: "/admin/categories",
//           },
//           {
//             label: "Orders",
//             value: dashboard.metrics.orders,
//             color: "#ff8fb7",
//             path: "/admin/orders",
//           },
//           {
//             label: "Revenue",
//             value: `₹ ${Number(
//               dashboard.metrics.revenue
//             ).toFixed(2)}`,
//             color: "#ffbfd9",
//             path: "/admin/revenue",
//           },
//         ].map((card, i) => (
//           <div className="col-sm-3" key={i}>
//             <div
//               className="p-4 rounded-4 shadow-sm text-white"
//               style={{ background: card.color, cursor: "pointer" }}
//               onClick={() => navigate(card.path)}
//             >
//               <p className="mb-1 small">{card.label}</p>
//               <h2 className="mb-0">{card.value}</h2>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* CHARTS */}
//       <div className="row g-4 mb-5">
//         <div className="col-lg-6">
//           <div className="p-4 shadow-sm border rounded-4">
//             <h5 className="text-danger mb-3">Monthly Sales</h5>
//             <ResponsiveContainer width="100%" height={250}>
//               <LineChart data={monthlySales}>
//                 <XAxis dataKey="month" />
//                 <YAxis />
//                 <Tooltip />
//                 <Line
//                   type="monotone"
//                   dataKey="amount"
//                   stroke="#d63384"
//                   strokeWidth={3}
//                 />
//               </LineChart>
//             </ResponsiveContainer>
//           </div>
//         </div>

//         <div className="col-lg-6">
//           <div className="p-4 shadow-sm border rounded-4">
//             <h5 className="text-danger mb-3">Weekly Orders</h5>
//             <ResponsiveContainer width="100%" height={250}>
//               <BarChart data={weeklySales}>
//                 <XAxis dataKey="week" />
//                 <YAxis />
//                 <Tooltip />
//                 <Bar dataKey="orders" fill="#ff6fa2" />
//               </BarChart>
//             </ResponsiveContainer>
//           </div>
//         </div>
//       </div>

//       {/* CATEGORY PIE */}
//       <div className="row mb-5">
//         <div className="col-lg-6 mx-auto">
//           <div className="p-4 shadow-sm border rounded-4">
//             <h5 className="text-danger mb-3">Category-wise Orders</h5>
//             <ResponsiveContainer width="100%" height={300}>
//               <PieChart>
//                 <Pie
//                   data={categoryData}
//                   dataKey="orders"
//                   nameKey="name"
//                   outerRadius={100}
//                   label
//                 >
//                   {categoryData.map((_, index) => (
//                     <Cell
//                       key={index}
//                       fill={COLORS[index % COLORS.length]}
//                     />
//                   ))}
//                 </Pie>
//                 <Tooltip />
//                 <Legend />
//               </PieChart>
//             </ResponsiveContainer>
//           </div>
//         </div>
//       </div>

//       {/* RECENT ORDERS */}
//       <section>
//         <h5 className="mb-3 text-danger">Recent Orders</h5>

//         {dashboard.recentOrders?.length ? (
//           <div className="table-responsive">
//             <table className="table table-hover align-middle">
//               <thead className="table-danger">
//                 <tr>
//                   <th>#</th>
//                   <th>Customer</th>
//                   <th>Date</th>
//                   <th>Products</th>
//                   <th>Status</th>
//                   <th>Payment</th>
//                   <th>Total</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {dashboard.recentOrders.map((o) => (
//                   <tr key={o.id}>
//                     <td>{o.id}</td>
//                     <td>{o.user?.username || "Customer"}</td>
//                     <td>
//                       {new Date(o.created_at).toLocaleDateString()}
//                     </td>
//                     <td>
//                       {o.items?.length ? (
//                         <ul className="mb-0 ps-3">
//                           {o.items.map((item, i) => (
//                             <li key={i} className="small">
//                               {item.product?.name} × {item.quantity}
//                             </li>
//                           ))}
//                         </ul>
//                       ) : (
//                         <span className="text-muted small">
//                           No items
//                         </span>
//                       )}
//                     </td>
//                     <td>
//                       <span className="badge bg-danger-subtle text-dark">
//                         {o.status}
//                       </span>
//                     </td>
//                     <td>{o.payment_method}</td>
//                     <td>
//                       ₹ {Number(o.total_amount).toFixed(2)}
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         ) : (
//           <p className="text-muted">No recent orders</p>
//         )}
//       </section>
//     </div>
//   );
// };

// export default AdminDashboardPage;


import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import FeedbackMessage from "../components/FeedbackMessage.jsx";
import Loader from "../components/Loader.jsx";
import api from "../services/api.js";

// Recharts
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Tooltip,
  ResponsiveContainer,
  Cell,
  XAxis,
  YAxis,
  Legend,
} from "recharts";

// Cosmetic pastel colors
const COLORS = ["#f9c0c0", "#f8b195", "#f67280", "#c06c84", "#6c5b7b"];

const AdminDashboardPage = () => {
  const navigate = useNavigate();

  const [dashboard, setDashboard] = useState(null);
  const [monthlySales, setMonthlySales] = useState([]);
  const [weeklySales, setWeeklySales] = useState([]);
  const [categoryData, setCategoryData] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const { data } = await api.get("dashboard/admin/");
        setDashboard(data);

        // Monthly sales fallback for cosmetics
        setMonthlySales(
          data.monthlySales || [
            { month: "Jan", amount: 8000 },
            { month: "Feb", amount: 12000 },
            { month: "Mar", amount: 10000 },
            { month: "Apr", amount: 15000 },
            { month: "May", amount: 20000 },
            { month: "Jun", amount: 18000 },
          ]
        );

        // Weekly orders fallback
        setWeeklySales(
          data.weeklySales || [
            { week: "Mon", orders: 20 },
            { week: "Tue", orders: 25 },
            { week: "Wed", orders: 30 },
            { week: "Thu", orders: 35 },
            { week: "Fri", orders: 40 },
            { week: "Sat", orders: 50 },
            { week: "Sun", orders: 45 },
          ]
        );

        // Cosmetic categories
        setCategoryData(
          data.categoryStats || [
            { name: "Skin care", orders: 120 },
            { name: "Body care", orders: 90 },
            { name: "Hair care", orders: 150 },
            { name: "Fragrance", orders: 80 },
            { name: "Makeup", orders: 100 },
            { name: "Mens Gromming", orders: 100 },
            { name: "Body care", orders: 100 },
          ]
        );
      } catch {
        setError("Unable to load admin dashboard");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <div className="container py-5 d-flex justify-content-center">
        <Loader />
      </div>
    );
  }

  if (error) {
    return (
      <div className="container py-5">
        <FeedbackMessage
          type="danger"
          message={error}
          onClose={() => setError("")}
        />
      </div>
    );
  }

  return (
    <div className="container py-5">
      <h1 className="fw-bold mb-4 text-pink-600">Admin Dashboard - Cosmetics</h1>

      {/* METRIC CARDS */}
      <div className="row g-3 mb-5">
        {[
          {
            label: "Products",
            value: dashboard.metrics.products,
            color: "#ec9191ff",
            path: "/admin/products",
          },
          {
            label: "Categories",
            value: dashboard.metrics.categories,
            color: "#f8b195",
            path: "/admin/categories",


          },
          {
            label: "Orders",
            value: dashboard.metrics.orders,
            color: "#f67280",
            path: "/admin/orders",
          },
          {
            label: "Revenue",
            value: `₹ ${Number(dashboard.metrics.revenue).toFixed(2)}`,
            color: "#c06c84",
            path: "/admin/revenue",
          },
        ].map((card, i) => (
          <div className="col-sm-3" key={i}>
            <div
              className="p-4 rounded-4 shadow-sm text-white"
              style={{ background: card.color, cursor: "pointer" }}
              onClick={() => navigate(card.path)}
            >
              <p className="mb-1 small">{card.label}</p>
              <h2 className="mb-0">{card.value}</h2>
            </div>
          </div>
        ))}
      </div>

      {/* CHARTS */}
      <div className="row g-4 mb-5">
        <div className="col-lg-6">
          <div className="p-4 shadow-sm border rounded-4">
            <h5 className="text-pink-600 mb-3">Monthly Sales</h5>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={monthlySales}>
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="amount"
                  stroke="#f67280"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="p-4 shadow-sm border rounded-4">
            <h5 className="text-pink-600 mb-3">Weekly Orders</h5>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={weeklySales}>
                <XAxis dataKey="week" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="orders" fill="#f8b195" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* CATEGORY PIE */}
      <div className="row mb-5">
        <div className="col-lg-6 mx-auto">
          <div className="p-4 shadow-sm border rounded-4">
            <h5 className="text-pink-600 mb-3">Category-wise Orders</h5>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  dataKey="orders"
                  nameKey="name"
                  outerRadius={100}
                  label
                >
                  {categoryData.map((_, index) => (
                    <Cell
                      key={index}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* RECENT ORDERS */}
      <section>
        <h5 className="mb-3 text-pink-600">Recent Orders</h5>

        {dashboard.recentOrders?.length ? (
          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead className="table-pink">
                <tr>
                  <th>No</th>
                  <th>Customer</th>
                  <th>Date</th>
                  <th>Products</th>
                  <th>Status</th>
                  <th>Payment</th>
                  <th>Total Paid</th>
                </tr>
              </thead>
              <tbody>
                {dashboard.recentOrders.map((o) => {
                  const finalTotal = o.items?.reduce((sum, item) => {
                    const price = item.product?.discount_price ?? item.product?.price;
                    return sum + price * item.quantity;
                  }, 0);

                  return (
                    <tr key={o.id}>
                      <td>{o.id}</td>
                      <td>{o.user?.username || "Customer"}</td>
                      <td>{new Date(o.created_at).toLocaleDateString()}</td>
                      <td>
                        {o.items?.length ? (
                          <ul className="mb-0 ps-3">
                            {o.items.map((item, i) => (
                              <li key={i} className="small">
                                {item.product?.name} × {item.quantity}{" "}
                                {item.product?.discount_price &&
                                  `(₹${item.product.discount_price} each)`}
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <span className="text-muted small">No items</span>
                        )}
                      </td>
                      <td>
                        <span className="badge bg-pink-100 text-dark">
                          {o.status}
                        </span>
                      </td>
                      <td>{o.payment_method}</td>
                      <td>
                        ₹ {Number(finalTotal).toFixed(2)}{" "}
                        {finalTotal < o.total_amount && (
                          <span className="badge bg-success ms-1">
                            Discount Applied
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-muted">No recent orders</p>
        )}
      </section>
    </div>
  );
};

export default AdminDashboardPage;
