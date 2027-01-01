const OPEN_CLASS = "active";

function setExpanded(dropdown, open) {
  const trigger = dropdown.querySelector(".dropdown__trigger");
  if (trigger) {
    trigger.setAttribute("aria-expanded", open ? "true" : "false");
  }
}

function closeDropdown(dropdown) {
  dropdown.classList.remove(OPEN_CLASS);
  setExpanded(dropdown, false);
}

function closeAllDropdowns() {
  document.querySelectorAll(`.dropdown.${OPEN_CLASS}`).forEach(closeDropdown);
}

function openDropdown(dropdown) {
  dropdown.classList.add(OPEN_CLASS);
  setExpanded(dropdown, true);
}

document.addEventListener("click", (event) => {
  const trigger = event.target.closest(".dropdown__trigger");
  const dropdown = trigger?.closest(".dropdown");

  if (dropdown) {
    const wasOpen = dropdown.classList.contains(OPEN_CLASS);
    closeAllDropdowns();
    if (!wasOpen) {
      openDropdown(dropdown);
    }
    return;
  }

  document.querySelectorAll(`.dropdown.${OPEN_CLASS}`).forEach((item) => {
    if (!item.contains(event.target)) {
      closeDropdown(item);
    }
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    const focusedDropdown = document.activeElement?.closest(`.dropdown.${OPEN_CLASS}`);
    closeAllDropdowns();
    focusedDropdown?.querySelector(".dropdown__trigger")?.focus();
  }
});

document.querySelectorAll(".dropdown").forEach((dropdown) => {
  const trigger = dropdown.querySelector(".dropdown__trigger");
  if (trigger && !trigger.hasAttribute("aria-expanded")) {
    trigger.setAttribute("aria-expanded", "false");
  }
});

document.querySelectorAll("[data-copy-link]").forEach((button) => {
  const menu = button.closest(".dropdown__menu, .feed-actions");
  const feedback = menu.querySelector(".share-feedback");
  const input = menu.querySelector(".share-link");
  if (button.classList.contains("feed-copy")) button.hidden = false;

  button.addEventListener("click", async () => {
    feedback.textContent = "";
    try {
      await navigator.clipboard.writeText(button.dataset.copyLink);
      input.hidden = true;
      feedback.textContent = button.dataset.copied;
    } catch {
      feedback.textContent = button.dataset.copyManually;
      input.hidden = false;
      input.focus();
      input.select();
    }
  });
});

document.querySelectorAll(".meta-share[data-share-url]").forEach((dropdown) => {
  const data = { title: dropdown.dataset.shareTitle, url: dropdown.dataset.shareUrl };
  if (!navigator.share || (navigator.canShare && !navigator.canShare(data))) return;

  const buttons = dropdown.querySelectorAll("[data-native-share]");
  dropdown.classList.add("can-share-natively");
  buttons.forEach((button) => {
    button.hidden = false;
    button.addEventListener("click", async () => {
      try {
        await navigator.share(data);
      } catch (error) {
        if (error.name === "AbortError") return;
        dropdown.classList.remove("can-share-natively");
        buttons.forEach((item) => { item.hidden = true; });
        closeAllDropdowns();
        openDropdown(dropdown);
        dropdown.querySelector("[data-copy-link]")?.focus();
      }
    });
  });
});
