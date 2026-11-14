import { useEffect, useState } from "react";

export function useWindow() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [width, setWidth] = useState(typeof window !== "undefined" ? window.innerWidth : 2000);
  const [height, setHeight] = useState(typeof window !== "undefined" ? window.innerHeight : 1000);

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 0);
    const updateWindowSize = () => {
      setWidth(window.innerWidth);
      setHeight(window.innerHeight);
    };

    updateScrollState();
    updateWindowSize();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateWindowSize);
    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateWindowSize);
    };
  }, []);

  return {isScrolled, width, height};
}
