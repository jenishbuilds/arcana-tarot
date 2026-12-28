// Blocks casual inspection: right-click, DevTools shortcuts, view-source, save.
// Note: determined users can bypass this (disable JS, remote debugging, etc.).
// It stops casual users and discourages copying the UI.
export function installGuard() {
  if (typeof window === "undefined") return;

  // 1) Block right-click context menu
  document.addEventListener("contextmenu", (e) => {
    e.preventDefault();
    return false;
  });

  // 2) Block DevTools / View Source / Save shortcuts
  document.addEventListener("keydown", (e) => {
    const k = e.key.toLowerCase();
    const mod = e.ctrlKey || e.metaKey;
    const blocked =
      e.key === "F12" ||
      (mod && e.shiftKey && ["i", "j", "c"].includes(k)) || // DevTools
      (mod && k === "u") ||                                  // View source
      (mod && k === "s") ||                                  // Save page
      (mod && k === "p");                                    // Print
    if (blocked) {
      e.preventDefault();
      e.stopPropagation();
      return false;
    }
  }, true);

  // 3) Block drag of images (keeps cards from being dragged out)
  document.addEventListener("dragstart", (e) => {
    if (e.target.tagName === "IMG") e.preventDefault();
  });

  // 4) Optional soft deterrent: detect DevTools docked and blur the page
  let warned = false;
  const check = () => {
    const devtoolsOpen =
      window.outerWidth - window.innerWidth > 160 ||
      window.outerHeight - window.innerHeight > 160;
    if (devtoolsOpen && !warned) {
      warned = true;
      document.body.style.filter = "blur(6px)";
      // Recover automatically when closed
      const t = setInterval(() => {
        const still =
          window.outerWidth - window.innerWidth > 160 ||
          window.outerHeight - window.innerHeight > 160;
        if (!still) {
          document.body.style.filter = "";
          warned = false;
          clearInterval(t);
        }
      }, 500);
    }
  };
  window.addEventListener("resize", check);
  check();
}