document.querySelectorAll(".note-action--copy").forEach((button) => {
  button.addEventListener("click", () => {
    const url = button.dataset.copyUrl;
    if (!url) return;

    const done = () => {
      if (typeof showToast === "function") {
        showToast("Copied to clipboard!");
      }
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(done).catch(() => {});
      return;
    }

    const input = document.createElement("textarea");
    input.value = url;
    document.body.appendChild(input);
    input.select();
    try {
      document.execCommand("copy");
      done();
    } catch (error) {
      /* ignore */
    }
    document.body.removeChild(input);
  });
});

document.querySelectorAll("[data-note-expand]").forEach((button) => {
  button.addEventListener("click", () => {
    const targetId = button.getAttribute("aria-controls");
    const target = targetId ? document.getElementById(targetId) : null;
    const preview = button.closest(".note-entry-preview");
    if (!target || !preview) return;

    preview.hidden = true;
    target.hidden = false;
    button.setAttribute("aria-expanded", "true");
    target.removeAttribute("aria-hidden");
  });
});
