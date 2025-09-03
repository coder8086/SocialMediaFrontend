import React, { useState } from "react";
import OverlayForm from "../componets/MakePostForm"

export default function FloatingAddButton(
    {

    
  onClick = () => {
  },
  ariaLabel = "Add",
  size = 56,
  className = "",
}) {

    const [isOpen, setIsOpen] = useState(false);
  const px = `${size}px`;

  return (
    <div
      className={`fixed bottom-6 right-6 z-50 ${className}`}
      style={{ width: px, height: px }}
    >
      <button
        onClick={onClick}
        aria-label={ariaLabel}
        className="w-full h-full rounded-full shadow-lg flex items-center justify-center focus:outline-none focus:ring-4 focus:ring-offset-2 focus:ring-opacity-60 dark:focus:ring-offset-gray-900 transform transition-transform duration-150 hover:scale-105 active:scale-95"
        style={{
          background: "linear-gradient(135deg,#06b6d4,#3b82f6)",
          color: "white",
        }}
      >
        {/* Plus icon (SVG) */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-6 h-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 5v14M5 12h14" />
        </svg>
      </button>

      {/* subtle pulse ring for focus/attention */}
      <span
        aria-hidden
        className="absolute inset-0 rounded-full pointer-events-none"
        style={{
          boxShadow: "0 0 0 6px rgba(59,130,246,0.08)",
        }}
      />
    </div>
  );
}
