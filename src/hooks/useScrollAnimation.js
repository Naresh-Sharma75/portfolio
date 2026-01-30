import { useEffect, useState } from "react";

export const useScrollAnimation = () => {
  const [elements, setElements] = useState([]);

  useEffect(() => {
    const handleScroll = () => {
      elements.forEach((el) => {
        const top = el.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if (top < windowHeight - 50) {
          el.classList.add("show");
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // trigger on load

    return () => window.removeEventListener("scroll", handleScroll);
  }, [elements]);

  const setRef = (el) => {
    if (el && !elements.includes(el)) {
      setElements((prev) => [...prev, el]);
    }
  };

  return setRef;
};
