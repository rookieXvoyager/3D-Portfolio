import { useEffect, useRef } from "react";

let openDialogs = 0;

// Opens a <dialog> as a modal while it is mounted and stops the page behind it
// from scrolling. The browser handles Escape, focus trapping and focus return.
const useModalDialog = () => {
  const ref = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    if (!ref.current.open) ref.current.showModal();
    if (openDialogs++ === 0) {
      root.style.paddingRight = `${window.innerWidth - root.clientWidth}px`;
      root.style.overflow = "hidden";
    }
    return () => {
      if (--openDialogs === 0) {
        root.style.overflow = "";
        root.style.paddingRight = "";
      }
    };
  }, []);

  return ref;
};

export default useModalDialog;
