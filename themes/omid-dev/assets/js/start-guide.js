(() => {
  const panel = document.querySelector("[data-article-picks]");
  if (!panel) return;

  const picks = JSON.parse(panel.dataset.articlePicks);
  const pick = picks[Math.floor(Math.random() * picks.length)];
  if (!pick) return;

  panel.querySelector("h2").textContent = pick.title;
  const summary = panel.querySelector("[data-pick-summary]");
  summary.textContent = pick.summary;
  summary.hidden = !pick.summary;
  panel.querySelector("a").href = pick.url;
})();
