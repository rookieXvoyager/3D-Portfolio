import { useEffect, useRef, useState } from "react";

// Tracks whether an element is on (or within `rootMargin` of) the screen.
// With `once`, it stays true after the first time.
const useInView = ({ rootMargin = "0px", once = false } = {}) => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (once && entry.isIntersecting) observer.disconnect();
      },
      { rootMargin }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [rootMargin, once]);

  return [ref, inView];
};

export default useInView;
