(() => {
  const imageUrl = chrome.runtime.getURL("hq720-removebg-preview.png");
  let lastUrl = location.href;

  /**
   * Main logic to find thumbnails and apply the CSS-variable-based sticker.
   * This handles the Zero-Height / Shadow DOM issue by using the Anchor + Pseudo-element.
   */
  function applyNahidaStickers() {
    const anchors = document.querySelectorAll<HTMLElement>("a#thumbnail");

    anchors.forEach(el => {
      // Check if already applied to avoid redundant work
      if (!el.classList.contains("nahida-overlay-anchor")) {
        el.classList.add("nahida-overlay-anchor");
        el.style.setProperty("--nahida-img", `url("${imageUrl}")`);
      }
    });
  }

  // 1. Initial Scan
  applyNahidaStickers();

  // 2. DOM Mutation Observer (Handles Lazy Loading/Scrolling)
  const domObserver = new MutationObserver(() => {
    applyNahidaStickers();

    // 3. SPA Navigation Detection (Handles URL Changes without Page Reload)
    if (location.href !== lastUrl) {
      lastUrl = location.href;
      console.log("🔄 YouTube SPA Navigation Detected:", lastUrl);
      // Give YouTube a moment to render the new page elements
      setTimeout(applyNahidaStickers, 500);
      setTimeout(applyNahidaStickers, 1500);
    }
  });

  domObserver.observe(document.body, {
    childList: true,
    subtree: true
  });

  // 4. Safety Heartbeat (Ensures no thumbnails are missed by weird race conditions)
  setInterval(applyNahidaStickers, 2000);

  console.log("%c🍃 Nahida v2.0: Professional Wiring Engaged", "color: #4CAF50; font-weight: bold; font-size: 16px;");
  console.log("Asset Path Verified:", imageUrl);
})();
