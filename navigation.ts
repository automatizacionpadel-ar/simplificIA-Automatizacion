export function scrollToCurrentHash() {
  const hash = window.location.hash;
  if (!hash) return;
  let id: string;
  try {
    id = decodeURIComponent(hash.slice(1));
  } catch {
    return;
  }
  const scroll = () => {
    if (window.location.hash !== hash) return;
    window.requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({
        block: "start",
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
    });
  };
  // Font loading changes section heights, especially on direct anchor visits.
  if (document.fonts.status === "loading")
    void document.fonts.ready.then(scroll);
  else scroll();
}
