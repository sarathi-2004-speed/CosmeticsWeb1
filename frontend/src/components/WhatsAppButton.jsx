// // src/components/WhatsAppButton.jsx
// import React from "react";

// const WhatsAppButton = () => {
//   const phoneNumber = "919876543210"; // un WhatsApp number
//   const message = "Hello! I want to chat."; // default message

//   return (
//     <a
//       href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`}
//       target="_blank"
//       rel="noopener noreferrer"
//       style={{
//         position: "fixed",
//         bottom: "20px",
//         right: "20px",
//         backgroundColor: "#3625d3ff",
//         color: "white",
//         borderRadius: "50%",
//         width: "60px",
//         height: "60px",
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//         fontSize: "30px",
//         boxShadow: "0 4px 6px rgba(0,0,0,0.3)",
//         zIndex: 1000,
//       }}
//     >
//       <i className="bi bi-whatsapp"></i> {/* Bootstrap Icons */}
//     </a>
//   );
// };

// export default WhatsAppButton;




// import React from "react";

// const WhatsAppButton = () => {
//   const phoneNumber = "919876543210"; // un WhatsApp number
//   const message = "Hello! I want to chat."; // default message

//   return (
//     <a
//       href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`}
//       target="_blank"
//       rel="noopener noreferrer"
//       style={{
//         position: "fixed",
//         bottom: "20px",
//         right: "20px",
//         width: "60px",
//         height: "60px",
//         borderRadius: "50%",
//         background: "linear-gradient(45deg, #3625d3, #6c63ff)",
//         color: "white",
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//         fontSize: "30px",
//         boxShadow: "0 4px 6px rgba(0,0,0,0.3)",
//         zIndex: 1000,
//         animation: "pulse 2s infinite",
//         cursor: "pointer",
//       }}
//     >
//       <i className="bi bi-whatsapp"></i>
//       <style>
//         {`
//           @keyframes pulse {
//             0% { box-shadow: 0 0 0 0 rgba(54,37,211,0.7); }
//             70% { box-shadow: 0 0 0 10px rgba(31, 17, 160, 0); }
//             100% { box-shadow: 0 0 0 0 rgba(23, 13, 221, 0); }
//           }
//         `}
//       </style>
//     </a>
//   );
// };

// export default WhatsAppButton;



// import React from "react";

// const WhatsAppButton = () => {
//   const phoneNumber = "9360385348"; // your WhatsApp number
//   const message = "Hello! I want to chat."; // default message

//   return (
//     <a
//       href={`https://wa.me/${9360385348}?text=${encodeURIComponent(cosmetics)}`}
//       target="_blank"
//       rel="noopener noreferrer"
//       style={{
//         position: "fixed",
//         bottom: "20px",
//         right: "20px",
//         width: "60px",
//         height: "60px",
//         borderRadius: "50%",
//         background: "linear-gradient(45deg, #670dc8ff, #128c7e)", // WhatsApp gradient colors
//         color: "white",
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//         fontSize: "30px",
//         boxShadow: "0 4px 6px rgba(0,0,0,0.3)",
//         zIndex: 1000,
//         animation: "pulse 2s infinite",
//         cursor: "pointer",
//       }}
//     >
//       {/* WhatsApp SVG Icon */}
//       <svg
//         xmlns="http://www.w3.org/2000/svg"
//         width="32"
//         height="32"
//         viewBox="0 0 24 24"
//         fill="white"
//       >
//         <path d="M20.52 3.48A11.99 11.99 0 0012 0C5.37 0 0 5.37 0 12a11.98 11.98 0 001.72 6.08L0 24l5.92-1.66A11.99 11.99 0 0012 24c6.63 0 12-5.37 12-12 0-3.21-1.26-6.21-3.48-8.52zM12 22c-2.03 0-3.91-.61-5.5-1.65l-.39-.26-3.51.98.94-3.41-.26-.4A9.97 9.97 0 012 12c0-5.52 4.48-10 10-10 5.52 0 10 4.48 10 10s-4.48 10-10 10zm5.38-7.96c-.3-.15-1.77-.87-2.05-.97-.28-.1-.48-.15-.68.15s-.78.97-.95 1.17c-.17.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.49-.9-.8-1.51-1.78-1.69-2.08-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.53.15-.17.2-.28.3-.47.1-.2.05-.37-.02-.52-.07-.15-.68-1.63-.93-2.23-.24-.58-.48-.5-.68-.51-.17-.01-.37-.01-.57-.01s-.52.07-.79.37c-.27.3-1.03 1.01-1.03 2.46s1.06 2.85 1.21 3.05c.15.2 2.09 3.2 5.07 4.49.71.31 1.26.5 1.69.64.71.23 1.36.2 1.87.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.18-1.42-.07-.13-.27-.2-.57-.35z" />
//       </svg>

//       <style>
//         {`
//           @keyframes pulse {
//             0% { box-shadow: 0 0 0 0 rgba(27, 21, 206, 0.7); }
//             70% { box-shadow: 0 0 0 10px rgba(37, 211, 102, 0); }
//             100% { box-shadow: 0 0 0 0 rgba(37, 211, 102, 0); }
//           }
//         `}
//       </style>
//     </a>
//   );
// };

// export default WhatsAppButton;
import React from "react";

const WhatsAppButton = ({ message = "Hello! I want to chat." }) => {
  const phoneNumber = "9360385348"; // WhatsApp number

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        position: "fixed",
        bottom: "20px",
        right: "20px",
        width: "60px",
        height: "60px",
        borderRadius: "50%",
        background: "linear-gradient(45deg, #670dc8ff, #128c7e)",
        color: "white",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontSize: "30px",
        boxShadow: "0 4px 6px rgba(0,0,0,0.3)",
        zIndex: 1000,
        animation: "pulse 2s infinite",
        cursor: "pointer",
      }}
    >
      {/* WhatsApp SVG Icon */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="32"
        height="32"
        viewBox="0 0 24 24"
        fill="white"
      >
        <path d="M20.52 3.48A11.99 11.99 0 0012 0C5.37 0 0 5.37 0 12a11.98 11.98 0 001.72 6.08L0 24l5.92-1.66A11.99 11.99 0 0012 24c6.63 0 12-5.37 12-12 0-3.21-1.26-6.21-3.48-8.52zM12 22c-2.03 0-3.91-.61-5.5-1.65l-.39-.26-3.51.98.94-3.41-.26-.4A9.97 9.97 0 012 12c0-5.52 4.48-10 10-10 5.52 0 10 4.48 10 10s-4.48 10-10 10zm5.38-7.96c-.3-.15-1.77-.87-2.05-.97-.28-.1-.48-.15-.68.15s-.78.97-.95 1.17c-.17.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.49-.9-.8-1.51-1.78-1.69-2.08-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.53.15-.17.2-.28.3-.47.1-.2.05-.37-.02-.52-.07-.15-.68-1.63-.93-2.23-.24-.58-.48-.5-.68-.51-.17-.01-.37-.01-.57-.01s-.52.07-.79.37c-.27.3-1.03 1.01-1.03 2.46s1.06 2.85 1.21 3.05c.15.2 2.09 3.2 5.07 4.49.71.31 1.26.5 1.69.64.71.23 1.36.2 1.87.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.18-1.42-.07-.13-.27-.2-.57-.35z" />
      </svg>

      <style>
        {`
          @keyframes pulse {
            0% { box-shadow: 0 0 0 0 rgba(27, 21, 206, 0.7); }
            70% { box-shadow: 0 0 0 10px rgba(37, 211, 102, 0); }
            100% { box-shadow: 0 0 0 0 rgba(37, 211, 102, 0); }
          }
        `}
      </style>
    </a>
  );
};

export default WhatsAppButton;
