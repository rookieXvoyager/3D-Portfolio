import { useEffect, useState } from "react";

// The id of the section crossing the middle of the screen, or null between them.
// `ids` must keep the same identity between renders.
const useActiveSection = (ids) => {
  const [active, setActive] = useState(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ target, isIntersecting }) =>
          setActive((current) => {
            if (isIntersecting) return target.id;
            return current === target.id ? null : current;
          })
        ),
      { rootMargin: "-50% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, [ids]);

  return active;
};

export default useActiveSection;
