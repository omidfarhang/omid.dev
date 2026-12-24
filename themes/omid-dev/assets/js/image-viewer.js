const viewer = document.querySelector(".image-viewer");
if (viewer?.showModal) {
  const preview = viewer.querySelector("img");
  const close = viewer.querySelector("button");
  viewer.addEventListener("click", (event) => {
    if (event.target === viewer || event.target === close) viewer.close();
  });
  viewer.addEventListener("close", () => preview.removeAttribute("src"));

  document.querySelectorAll(".post-content img").forEach((image) => {
    if (image.closest("button, [aria-hidden=true]")) return;
    const link = image.closest("a");
    if (link && (link.hasAttribute("download") ||
        !/\.(avif|bmp|gif|jpe?g|png|svg|webp)$/i.test(link.pathname))) return;

    const trigger = link || image;
    trigger.setAttribute("aria-haspopup", "dialog");
    if (!link) {
      image.tabIndex = 0;
      image.setAttribute("role", "button");
      image.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          image.click();
        }
      });
    }
    trigger.addEventListener("click", (event) => {
      if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      preview.alt = image.alt;
      const source = image.currentSrc || image.src;
      preview.onerror = () => {
        if (link && preview.src !== source) preview.src = source;
      };
      preview.src = link?.href || source;
      viewer.showModal();
    });
  });
}
