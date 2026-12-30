// Single place where GSAP plugins are registered. Import gsap from here so no
// section depends on another one having registered ScrollTrigger first.
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// text can reflow when the web font arrives, which moves every trigger point
document.fonts?.ready.then(() => ScrollTrigger.refresh());

export { gsap, useGSAP };
