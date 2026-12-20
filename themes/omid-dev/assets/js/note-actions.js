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

document.querySelectorAll(".note-action--share").forEach((button) => {
  button.addEventListener("click", async () => {
    const url = button.dataset.shareUrl;
    if (!url) return;
    const title = button.dataset.shareTitle || document.title;

    if (navigator.share) {
      try {
        await navigator.share({ title, url });
      } catch (error) {
        /* ignore cancelled shares */
      }
      return;
    }

    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(url);
      if (typeof showToast === "function") showToast("Copied to clipboard!");
    }
  });
});

const noteScrollStorageKey = "omid-notes-scroll-position";
const notesList = document.querySelector(".notes-list-content");
if (notesList) {
  try {
    const savedScroll = sessionStorage.getItem(noteScrollStorageKey);
    if (savedScroll !== null) {
      sessionStorage.removeItem(noteScrollStorageKey);
      window.requestAnimationFrame(() => window.scrollTo(0, Number(savedScroll) || 0));
    }
  } catch (error) {
    /* ignore unavailable session storage */
  }

  document.querySelectorAll("[data-note-open], .note-action--open").forEach((link) => {
    link.addEventListener("click", () => {
      try {
        sessionStorage.setItem(noteScrollStorageKey, String(window.scrollY));
      } catch (error) {
        /* ignore unavailable session storage */
      }
    });
  });
}

const noteExpansionStorageKey = "omid-notes-expanded";

function readExpandedNotes() {
  try {
    return JSON.parse(sessionStorage.getItem(noteExpansionStorageKey) || "[]");
  } catch (error) {
    return [];
  }
}

function writeExpandedNotes(keys) {
  try {
    sessionStorage.setItem(noteExpansionStorageKey, JSON.stringify(keys));
  } catch (error) {
    /* ignore unavailable session storage */
  }
}

function setNoteExpanded(button, expanded, focusContent = false) {
  const targetId = button.getAttribute("aria-controls");
  const target = targetId ? document.getElementById(targetId) : null;
  const preview = button.closest(".note-entry-preview");
  const entry = button.closest(".note-entry");
  if (!target || !preview || !entry) return;

  preview.classList.toggle("is-expanded", expanded);
  target.hidden = !expanded;
  button.setAttribute("aria-expanded", String(expanded));
  button.textContent = expanded
    ? button.dataset.collapseLabel || "Show less"
    : button.dataset.expandLabel || "Continue reading";

  const key = button.dataset.noteKey;
  if (key) {
    const keys = readExpandedNotes().filter((item) => item !== key);
    if (expanded) keys.push(key);
    writeExpandedNotes(keys);
  }

  if (expanded && focusContent) target.focus({ preventScroll: true });
}

document.querySelectorAll("[data-note-expand]").forEach((button) => {
  button.dataset.bound = "true";
  button.addEventListener("click", () => {
    const expanded = button.getAttribute("aria-expanded") === "true";
    setNoteExpanded(button, !expanded, !expanded);
  });

  if (button.dataset.noteKey && readExpandedNotes().includes(button.dataset.noteKey)) {
    setNoteExpanded(button, true);
  }
});

document.querySelectorAll("[data-notes-load-more]").forEach((button) => {
  button.addEventListener("click", async (event) => {
    event.preventDefault();
    const feed = document.querySelector(".notes-feed");
    const nextUrl = button.href;
    if (!feed || !nextUrl) return;

    button.setAttribute("aria-busy", "true");
    button.classList.add("is-loading");
    try {
      const response = await fetch(nextUrl, { headers: { Accept: "text/html" } });
      if (!response.ok) throw new Error("Unable to load more notes");
      const html = await response.text();
      const documentFragment = new DOMParser().parseFromString(html, "text/html");
      const nextFeed = documentFragment.querySelector(".notes-feed");
      if (!nextFeed) throw new Error("Notes feed not found");
      nextFeed.querySelectorAll(":scope > .note-entry").forEach((entry) => feed.append(entry));

      const nextButton = documentFragment.querySelector("[data-notes-load-more]");
      if (nextButton) {
        button.href = nextButton.href;
      } else {
        button.closest(".notes-load-more")?.remove();
      }
      document.querySelectorAll("[data-note-expand]").forEach((expandButton) => {
        if (expandButton.dataset.bound === "true") return;
        expandButton.dataset.bound = "true";
        expandButton.addEventListener("click", () => {
          const expanded = expandButton.getAttribute("aria-expanded") === "true";
          setNoteExpanded(expandButton, !expanded, !expanded);
        });
        if (expandButton.dataset.noteKey && readExpandedNotes().includes(expandButton.dataset.noteKey)) {
          setNoteExpanded(expandButton, true);
        }
      });
    } catch (error) {
      window.location.href = nextUrl;
    } finally {
      button.removeAttribute("aria-busy");
      button.classList.remove("is-loading");
    }
  });
});
