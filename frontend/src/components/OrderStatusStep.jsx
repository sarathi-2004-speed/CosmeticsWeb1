import React from "react";

const OrderStatusStep = ({ label, active }) => {
  return (
    <div className="flex items-center gap-2">
      <div
        className={`w-4 h-4 rounded-full ${
          active ? "bg-green-600" : "bg-gray-400"
        }`}
      ></div>
      <span className={active ? "font-semibold" : ""}>{label}</span>
    </div>
  );
};

export default OrderStatusStep;
