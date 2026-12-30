import { useMediaQuery } from "react-responsive";

export const useReducedMotion = () =>
  useMediaQuery({ query: "(prefers-reduced-motion: reduce)" });

export const useSmallScreen = () => useMediaQuery({ query: "(max-width: 767px)" });

// Small screens and reduced motion get static content instead of extra 3D scenes
export const usePlainVisuals = () => {
  const reducedMotion = useReducedMotion();
  const smallScreen = useSmallScreen();
  return reducedMotion || smallScreen;
};
