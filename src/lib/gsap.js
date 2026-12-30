// Single place where GSAP plugins are registered. Import gsap from here so no
// section depends on another one having registered ScrollTrigger first.
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export { gsap, useGSAP };
