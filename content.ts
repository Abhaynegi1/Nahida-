(() => {
    const imageUrl = chrome.runtime.getURL("hq720-removebg-preview.png");

    // Add the global CSS variable to the head once
    const style = document.createElement('style');
    style.id = 'nahida-global-vars';
    style.innerHTML = `:root { --nahida-img: url("${imageUrl}"); }`;
    if (!document.getElementById('nahida-global-vars')) {
        document.head.appendChild(style);
    }

    function applyNahida() {
        // Target high-level anchors which are stable across all YouTube page types
        const items = document.querySelectorAll('a#thumbnail, ytd-thumbnail, .ytp-videowall-still-image');
        items.forEach(el => {
            if (!el.classList.contains('nahida-sticker-final')) {
                el.classList.add('nahida-sticker-final');

                // Extra safety: force parents to show our work
                const card = el.closest('ytd-rich-grid-media, ytd-grid-video-renderer, ytd-video-renderer, ytd-rich-item-renderer');
                if (card) (card as HTMLElement).style.overflow = "visible";
            }
        });
    }

    // Fast initial scan
    applyNahida();

    // High performance observer
    const observer = new MutationObserver(applyNahida);
    observer.observe(document.body, { childList: true, subtree: true });

    // 2-second heartbeat safety
    setInterval(applyNahida, 2000);

    console.log("%c🍃 Nahida v2.4: Stable Production Mode Active", "color: #4CAF50; font-weight: bold; font-size: 16px;");
})();