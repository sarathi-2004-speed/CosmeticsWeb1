import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api.js";
import Loader from "../components/Loader.jsx";

const steps = ["Order Placed", "Dispatched", "Shipped", "Delivered"];
const statusMapping = {
  pending: 0,
  processing: 1,
  shipped: 2,
  delivered: 3,
};

const formatCurrency = (v) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(Number(v || 0));

const OrderTrackingPage = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const res = await api.get(`/orders/${id}/track/`);
        setOrder(res.data);
      } catch (err) {
        console.error("Fetch order:", err);
        setOrder(null);
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
    const interval = setInterval(fetchOrder, 30000);
    return () => clearInterval(interval);
  }, [id]);

  if (loading) return <Loader />;

  if (!order)
    return (
      <div className="text-center mt-5">
        <div className="alert alert-danger" role="alert">
          Order not found
        </div>
      </div>
    );

  const currentStep = statusMapping[order.status] ?? 0;

  return (
    <div className="container py-5">
      <h2 className="text-center mb-5">Order Tracking</h2>

      {/* Summary Cards */}
      <div className="row g-3 mb-5">
        <div className="col-md-3">
          <div className="card text-center shadow-sm">
            <div className="card-body">
              <small className="text-muted">ORDER PLACED</small>
              <h6 className="mt-2">{new Date(order.created_at).toLocaleDateString()}</h6>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card text-center shadow-sm">
            <div className="card-body">
              <small className="text-muted">TOTAL</small>
              <h6 className="mt-2">{formatCurrency(order.total_amount)}</h6>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card text-center shadow-sm">
            <div className="card-body">
              <small className="text-muted">SHIP TO</small>
              <h6 className="mt-2">{order.shipping_address || "—"}</h6>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card text-center shadow-sm">
            <div className="card-body">
              <small className="text-muted">ORDER ID</small>
              <h6 className="mt-2">#{order.id ?? order.order_number}</h6>
            </div>
          </div>
        </div>
      </div>

      {/* Stepper / Progress */}
      <div className="card shadow-sm mb-5 p-4">
        <h5 className="text-center text-success mb-4">Current Status: {order.status.toUpperCase()}</h5>
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center position-relative">
          {steps.map((step, idx) => {
            const isCompleted = idx <= currentStep;
            return (
              <div key={idx} className="d-flex flex-column align-items-center position-relative mb-4 mb-md-0 flex-fill">
                <div
                  className={`rounded-circle d-flex justify-content-center align-items-center mb-2 ${
                    isCompleted ? "bg-success text-white" : "bg-secondary text-white"
                  }`}
                  style={{ width: "40px", height: "40px", fontWeight: "bold" }}
                >
                  {idx + 1}
                </div>
                {idx !== steps.length - 1 && (
                  <div
                    className="position-absolute top-50 start-50 translate-middle bg-secondary"
                    style={{
                      width: "100%",
                      height: "4px",
                      zIndex: 0,
                    }}
                  >
                    <div
                      className="bg-success"
                      style={{
                        width: idx < currentStep ? "100%" : idx === currentStep ? "50%" : "0%",
                        height: "4px",
                        transition: "width 0.3s",
                      }}
                    />
                  </div>
                )}
                <small className="text-center mt-2">{step}</small>
              </div>
            );
          })}
        </div>
      </div>

      {/* Order Items Table */}
      <div className="card shadow-sm mb-5 p-4">
        <h5 className="mb-3">Order Items</h5>
        <div className="table-responsive">
          <table className="table table-bordered mb-0">
            <thead className="table-light">
              <tr>
                <th>Product</th>
                <th>Qty</th>
                <th>Price</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {order.items?.map((item) => (
                <tr key={item.id}>
                  <td>{item.product.name}</td>
                  <td>{item.quantity}</td>
                  <td>{formatCurrency(item.product.price)}</td>
                  <td>{formatCurrency(item.quantity * item.product.price)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Shipping Map */}
      {order.shipping_lat && order.shipping_lng && (
        <div className="card shadow-sm p-4 mb-5">
          <h5 className="mb-3">Shipping Location</h5>
          <div className="ratio ratio-16x9">
            <iframe
              title="Shipping Map"
              src={`https://www.google.com/maps/embed/v1/place?key=YOUR_GOOGLE_MAPS_API_KEY&q=${order.shipping_lat},${order.shipping_lng}`}
              allowFullScreen
              loading="lazy"
            ></iframe>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderTrackingPage;
