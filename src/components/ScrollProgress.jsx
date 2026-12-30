import { useRef } from "react";
import { gsap, useGSAP } from "../lib/gsap";

// Hairline at the top of the screen that shows how far down the page you are
const ScrollProgress = () => {
  const ref = useRef(null);

  useGSAP(() => {
    gsap.to(ref.current, {
      scaleX: 1,
      ease: "none",
      scrollTrigger: { start: 0, end: "max", scrub: true },
    });
  });

  return <div ref={ref} className="scroll-progress" aria-hidden="true" />;
};

export default ScrollProgress;
