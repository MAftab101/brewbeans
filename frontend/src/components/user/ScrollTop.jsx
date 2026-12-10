import React, { useEffect, useState } from "react";
import { FaRocket } from "react-icons/fa";

const ScrollTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };
  if (!isVisible) return null;
  return (
    <div>
      <button
        onClick={scrollToTop}
        aria-label="Scroll to top"
        title="Back to top"
        className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-orange-600 text-white shadow-lg transition-all duration-300 hover:scale-110 hover:bg-orange-700 active:scale-95 cursor-pointer"
      >
        <FaRocket className="-rotate-45 text-2xl" />
      </button>
    </div>
  );
};

export default ScrollTop;
