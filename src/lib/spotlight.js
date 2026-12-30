// Points --mouse-x and --mouse-y at the cursor on whichever .spotlight card it is
// over. One listener for all cards, and none at all on touch screens.
export const startSpotlight = () => {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  let frame = 0;
  const handleMove = (e) => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const card = e.target.closest?.(".spotlight");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    });
  };

  window.addEventListener("pointermove", handleMove, { passive: true });
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("pointermove", handleMove);
  };
};
