const viewer = document.querySelector(".image-viewer");
if (viewer?.showModal) {
  const preview = viewer.querySelector("img");
  const viewerCaption = viewer.querySelector(".image-viewer__caption");
  const close = viewer.querySelector("button");
  const controls = viewer.querySelector(".image-viewer__controls");
  const previous = controls.querySelector(".image-viewer__previous");
  const next = controls.querySelector(".image-viewer__next");
  const counter = controls.querySelector("[role=status]");
  const rtl = getComputedStyle(viewer).direction === "rtl";
  const galleries = new Map();
  let photos = [];
  let index = 0;
  let opener;

  function display(target, { image, link }) {
    target.alt = image.alt;
    const source = image.currentSrc || image.src;
    target.onerror = () => {
      if (link && target.src !== source) target.src = source;
    };
    target.src = link?.href || source;
  }

  function show(position) {
    index = (position + photos.length) % photos.length;
    display(preview, photos[index]);
    viewerCaption.textContent = photos[index].copy?.textContent.trim() || "";
    viewerCaption.hidden = !viewerCaption.textContent;
    controls.hidden = photos.length < 2;
    viewer.classList.toggle("image-viewer--gallery", !controls.hidden);
    if (!controls.hidden) counter.textContent = `${index + 1} / ${photos.length}`;
  }

  previous.addEventListener("click", () => show(index - 1));
  next.addEventListener("click", () => show(index + 1));
  function navigateWithKeys(container, move) {
    container.addEventListener("keydown", (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
          !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
      event.preventDefault();
      move((event.key === "ArrowRight") !== rtl ? 1 : -1);
    });
  }

  navigateWithKeys(viewer, (step) => {
    if (!controls.hidden) show(index + step);
  });

  let touch;
  preview.addEventListener("touchstart", (event) => {
    touch = event.touches.length === 1 ? event.touches[0] : null;
  });
  preview.addEventListener("touchend", (event) => {
    if (!touch || controls.hidden) return;
    const end = event.changedTouches[0];
    const distance = touch.clientX - end.clientX;
    if (Math.abs(distance) > 40 && Math.abs(distance) > Math.abs(touch.clientY - end.clientY)) {
      show(index + (rtl ? -1 : 1) * Math.sign(distance));
    }
    touch = null;
  });

  viewer.addEventListener("click", (event) => {
    if (event.target === viewer || event.target === close) viewer.close();
  });
  viewer.addEventListener("close", () => {
    preview.removeAttribute("src");
    const { trigger, select } = photos[index];
    select?.();
    if (trigger !== opener) {
      trigger.focus({ preventScroll: true });
      trigger.scrollIntoView({ block: "nearest" });
    }
  });

  document.querySelectorAll(".post-content img").forEach((image) => {
    if (image.closest("button, [aria-hidden=true]")) return;
    const link = image.closest("a");
    if (link && (link.hasAttribute("download") ||
        !/\.(avif|bmp|gif|jpe?g|png|svg|webp)$/i.test(link.pathname))) return;

    const trigger = link || image;
    const gallery = image.closest(".image-gallery");
    const group = galleries.get(gallery) || [];
    if (gallery) galleries.set(gallery, group);
    const position = group.length;
    const photo = { image, link, trigger, copy: image.closest("figure")?.querySelector("figcaption") };
    group.push(photo);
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
      if (photo.select) return;
      if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      open(group, position, trigger);
    });
  });

  function open(group, position, trigger) {
    opener = trigger;
    photos = group;
    show(position);
    viewer.showModal();
  }

  galleries.forEach((group, gallery) => {
    const template = gallery.querySelector("template");
    if (!template || gallery.querySelectorAll("img").length !== group.length) return;
    const blocks = new Set([template]);
    for (const photo of group) {
      const block = photo.image.closest("figure, p");
      if (!block || block.parentElement !== gallery) return;
      blocks.add(block);
      const sibling = block.nextElementSibling;
      if (block.matches("p") && sibling?.matches("p") && !sibling.querySelector("img")) {
        photo.copy = sibling;
        blocks.add(sibling);
      }
    }
    if (blocks.size !== gallery.children.length) return;
    const layout = template.content.cloneNode(true);
    const stage = layout.querySelector(".image-gallery__preview");
    const strip = layout.querySelector(".image-gallery__strip");
    const caption = layout.querySelector(".image-gallery__caption");
    const label = stage.getAttribute("aria-label");
    let selected = 0;

    group.forEach((photo, position) => {
      const { image, copy } = photo;
      image.removeAttribute("role");
      image.removeAttribute("tabindex");
      image.removeAttribute("aria-haspopup");
      const thumb = document.createElement("button");
      thumb.type = "button";
      thumb.setAttribute("aria-label", image.alt || `${position + 1} / ${group.length}`);
      thumb.append(image);
      strip.append(thumb);
      photo.trigger = stage;
      photo.select = () => {
        selected = position;
        display(stage.querySelector("img"), photo);
        stage.setAttribute("aria-label", image.alt ? `${label}: ${image.alt}` : label);
        caption.replaceChildren(...(copy ? [copy] : []));
        for (const button of strip.children) button.setAttribute("aria-pressed", button === thumb);
        const offset = thumb.getBoundingClientRect().left - strip.getBoundingClientRect().left;
        strip.scrollLeft += offset - (strip.clientWidth - thumb.offsetWidth) / 2;
      };
      thumb.addEventListener("click", photo.select);
    });
    gallery.replaceChildren(layout);
    group[0].select();
    stage.addEventListener("click", () => open(group, selected, stage));
    if (group.length < 2) return;

    const back = gallery.querySelector(".image-gallery__previous");
    const forward = gallery.querySelector(".image-gallery__next");
    back.hidden = forward.hidden = false;
    const move = (step) => {
      const position = (selected + step + group.length) % group.length;
      group[position].select();
      if (strip.contains(document.activeElement)) {
        strip.children[position].focus({ preventScroll: true });
      }
    };
    back.addEventListener("click", () => move(-1));
    forward.addEventListener("click", () => move(1));
    navigateWithKeys(gallery, move);
  });
}
