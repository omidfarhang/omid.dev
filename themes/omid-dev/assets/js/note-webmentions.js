(function () {
  const container = document.querySelector("[data-webmentions]");
  if (!container) return;

  const target = container.dataset.webmentions;
  const labels = {
    likes: container.dataset.labelLikes || "likes",
    reposts: container.dataset.labelReposts || "reposts",
    mentions: container.dataset.labelMentions || "mentions",
  };

  const replyLabels = {
    x: container.dataset.labelReplyX || "Reply on X",
    mastodon: container.dataset.labelReplyMastodon || "Reply on Mastodon",
    bluesky: container.dataset.labelReplyBluesky || "Reply on Bluesky",
  };

  const listEl = container.querySelector("[data-webmentions-list]");
  const statsEl = container.querySelector("[data-webmentions-stats]");
  const facepileEl = container.querySelector("[data-webmentions-facepile]");

  const PLATFORM_PATTERNS = {
    bluesky: /https:\/\/bsky\.app\/profile\/[^/#?]+\/post\/[^/#?]+/,
    mastodon: /https:\/\/[^/]+\/@[^/#?]+\/\d+/,
    x: /https:\/\/(?:x|twitter)\.com\/[^/#?]+\/status\/\d+/,
  };

  const syndicationLabels = {
    x: "X",
    mastodon: "Mastodon",
    bluesky: "Bluesky",
    linkedin: "LinkedIn",
  };

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  function httpUrl(value) {
    if (typeof value !== "string") return "";
    try {
      const url = new URL(value);
      return url.protocol === "https:" || url.protocol === "http:" ? url.href : "";
    } catch {
      return "";
    }
  }

  function mentionType(entry) {
    const type = entry["wm-property"] || entry.type || "mention";
    if (type === "like-of") return "like";
    if (type === "repost-of") return "repost";
    if (type === "in-reply-to") return "reply";
    return "mention";
  }

  function parseBridgyMastodon(raw) {
    const match = raw.match(/brid\.gy\/(?:like|repost|publish)\/mastodon\/@([^@]+)@([^/]+)\/(\d+)/);
    if (!match) return null;
    return `https://${match[2]}/@${match[1]}/${match[3]}`;
  }

  function extractSyndicationUrls(mentions) {
    const found = {};
    const earliest = {};

    mentions.forEach(function (m) {
      const received = m["wm-received"] ? new Date(m["wm-received"]).getTime() : Infinity;
      const candidates = [
        m.url,
        m["wm-source"],
        m["mention-of"],
        m["in-reply-to"],
        m["repost-of"],
      ].filter(Boolean);

      if (Array.isArray(m.syndication)) {
        candidates.push.apply(candidates, m.syndication);
      }

      candidates.forEach(function (raw) {
        raw = httpUrl(raw);
        if (!raw) return;
        Object.keys(PLATFORM_PATTERNS).forEach(function (platform) {
          const match = raw.match(PLATFORM_PATTERNS[platform]);
          if (match && (!earliest[platform] || received < earliest[platform])) {
            found[platform] = match[0];
            earliest[platform] = received;
          }
        });

        const bridgyMastodon = httpUrl(parseBridgyMastodon(raw));
        if (bridgyMastodon && (!earliest.mastodon || received < earliest.mastodon)) {
          found.mastodon = bridgyMastodon;
          earliest.mastodon = received;
        }
      });
    });

    return found;
  }

  function syncSyndicationLinks(urls) {
    const syndicationContainer = document.getElementById("syndication-links");
    if (!syndicationContainer) return;

    Object.keys(urls).forEach(function (platform) {
      const url = urls[platform];
      if (!url) return;

      let link = syndicationContainer.querySelector('.u-syndication[data-platform="' + platform + '"]');
      if (link) return;

      link = document.createElement("a");
      link.className = "u-syndication";
      link.setAttribute("data-platform", platform);
      link.href = url;
      link.textContent = syndicationLabels[platform] || platform;
      syndicationContainer.appendChild(link);
    });
  }

  function toReplyHref(platform, url) {
    if (platform === "x") {
      const match = url.match(/\/status\/(\d+)/);
      if (match) return "https://x.com/intent/tweet?in_reply_to=" + match[1];
    }
    if (platform === "mastodon") {
      return "https://mastodon.social/authorize_interaction?uri=" + encodeURIComponent(url);
    }
    return url;
  }

  function applySyndicationLinks(urls) {
    document.querySelectorAll(".share-btn[data-platform]").forEach(function (chip) {
      if (chip.getAttribute("data-manual") === "true") return;

      const platform = chip.getAttribute("data-platform");
      const url = urls[platform];
      if (!url) return;

      chip.href = toReplyHref(platform, url);
      if (replyLabels[platform]) {
        chip.title = replyLabels[platform];
        chip.setAttribute("aria-label", replyLabels[platform]);
      }
    });

    syncSyndicationLinks(urls);
  }

  function renderStats(groups) {
    if (!statsEl) return;
    const parts = [];
    if (groups.like.length) parts.push(`<span><strong>${groups.like.length}</strong> ${escapeHtml(labels.likes)}</span>`);
    if (groups.repost.length) parts.push(`<span><strong>${groups.repost.length}</strong> ${escapeHtml(labels.reposts)}</span>`);
    if (groups.reply.length + groups.mention.length) {
      parts.push(`<span><strong>${groups.reply.length + groups.mention.length}</strong> ${escapeHtml(labels.mentions)}</span>`);
    }
    statsEl.innerHTML = parts.join("");
  }

  function renderFacepile(entries) {
    if (!facepileEl) return;
    const seen = new Set();
    const authors = [];
    for (const entry of entries) {
      const url = httpUrl(entry.author?.url);
      if (!url || seen.has(url)) continue;
      seen.add(url);
      authors.push({ ...entry.author, url });
      if (authors.length >= 12) break;
    }
    facepileEl.innerHTML = authors
      .map((author) => {
        const photo = httpUrl(author.photo) || httpUrl(author.avatar);
        const name = escapeHtml(author.name || author.url || "Guest");
        const href = escapeHtml(author.url);
        if (photo) {
          return `<a href="${href}" rel="noopener noreferrer" target="_blank"><img src="${escapeHtml(photo)}" alt="${name}" loading="lazy" width="42" height="42"></a>`;
        }
        return `<a href="${href}" rel="noopener noreferrer" target="_blank" class="webmention-facepile-fallback" aria-label="${name}">${name.charAt(0)}</a>`;
      })
      .join("");
  }

  function renderList(entries) {
    if (!listEl) return;
    const conversational = entries.filter((entry) => {
      const kind = mentionType(entry);
      return kind === "reply" || kind === "mention";
    });

    if (!conversational.length) {
      listEl.innerHTML = "";
      return;
    }

    listEl.innerHTML = conversational
      .map((entry) => {
        const author = entry.author || {};
        const name = escapeHtml(author.name || author.url || "Guest");
        const mentionUrl = escapeHtml(httpUrl(entry.url));
        const href = escapeHtml(httpUrl(author.url)) || mentionUrl;
        const photo = httpUrl(author.photo) || httpUrl(author.avatar);
        const published = entry.published || entry["wm-received"];
        const dateLabel = published ? escapeHtml(new Date(published).toLocaleString()) : "";
        const text = escapeHtml((entry.content && (entry.content.text || entry.content.html)) || entry.summary || "");
        const avatar = photo
          ? `<img src="${escapeHtml(photo)}" alt="" width="28" height="28" loading="lazy">`
          : `<span class="webmention-avatar-fallback" aria-hidden="true">${name.charAt(0)}</span>`;
        const dateMarkup = dateLabel
          ? mentionUrl
            ? `<a href="${mentionUrl}" rel="noopener noreferrer" target="_blank" class="webmention-permalink"><time datetime="${escapeHtml(published)}">${dateLabel}</time></a>`
            : `<time datetime="${escapeHtml(published)}">${dateLabel}</time>`
          : "";

        const authorMarkup = `${avatar}<span>${name}</span>`;
        return `<article class="webmention-item">
          <header class="webmention-author">
            ${href ? `<a href="${href}" rel="noopener noreferrer" target="_blank">${authorMarkup}</a>` : authorMarkup}
            ${dateMarkup}
          </header>
          ${text ? `<div class="webmention-content"><p>${text}</p></div>` : ""}
        </article>`;
      })
      .join("");
  }

  if (listEl) listEl.innerHTML = "";

  fetch(`https://webmention.io/api/mentions.jf2?target=${encodeURIComponent(target)}`)
    .then((response) => {
      if (!response.ok) throw new Error("webmentions request failed");
      return response.json();
    })
    .then((payload) => {
      const children = payload.children || [];
      applySyndicationLinks(extractSyndicationUrls(children));

      if (!children.length) {
        container.hidden = true;
        return;
      }

      container.hidden = false;
      const groups = { like: [], repost: [], reply: [], mention: [] };
      children.forEach((entry) => groups[mentionType(entry)].push(entry));
      renderStats(groups);
      renderFacepile(children);
      renderList(children);
    })
    .catch(() => {
      container.hidden = true;
      if (statsEl) statsEl.innerHTML = "";
      if (facepileEl) facepileEl.innerHTML = "";
      if (listEl) listEl.innerHTML = "";
    });
})();
