import { useMediaQuery } from "react-responsive";

// Small screens and reduced motion get static content instead of extra 3D scenes
const usePlainVisuals = () =>
  useMediaQuery({ query: "(max-width: 767px), (prefers-reduced-motion: reduce)" });

export default usePlainVisuals;
