import React, { useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa";

const ScrollOnTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 500);
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      onClick={scrollToTop}
      title="Lên đầu trang"
      style={{
        position: "fixed",
        bottom: "80px",
        right: "40px",
        padding: " 10px 12px",
        fontSize: "16px",
        borderRadius: "8px",
        backgroundColor: "#007bff",
        color: "#fff",
        border: "none",
        cursor: "pointer",
        boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
        opacity: isVisible ? 1 : 0,
        visibility: isVisible ? "visible" : "hidden",
        transition: "opacity 0.3s ease, visibility 0.3s ease",
        zIndex: 10
      }}
    >
      <FaArrowUp />
    </button>
  );
};

export default ScrollOnTop;
