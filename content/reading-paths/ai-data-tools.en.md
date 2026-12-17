---
title: "AI & Data Tools"
description: "A curated reading path for developers exploring notebooks, local LLMs, and interactive data projects in the browser."
layout: reading-path
aliases:
  - /posts/techblog/paths/ai-data-tools/
weight: 50
pathGroup: techblog
pathCard:
  titleKey: reading_path_ai_title
  descriptionKey: reading_path_ai_desc
  icon: fa-solid fa-flask
hidemeta: true
comments: false
---

For developers who want to think in notebooks, run local LLMs, and build interactive data experiences — beyond copy-paste ChatGPT workflows.

## Jupyter workflow

Follow the [Jupyter, ChatGPT, Copilot](/2025/12/23/jupyter-the-strategic-value-of-thinking-in-notebooks/) series in order:

1. **[Jupyter, ChatGPT, Copilot (Part 1): Strategic Value](/2025/12/23/jupyter-the-strategic-value-of-thinking-in-notebooks/)** — Why notebooks exist for software engineers: discovery vs. execution, and when to reach for Jupyter instead of VS Code.
2. **[Jupyter, ChatGPT, Copilot (Part 2): Technical Setup](/2025/12/23/jupyter-technical-setup-guide/)** — Environment setup for productive notebook workflows.
3. **[Jupyter, ChatGPT, Copilot (Part 3): Real-World Examples](/2025/12/23/jupyter-real-world-examples/)** — Concrete notebook patterns for daily work.
4. **[Building a Personal Knowledge Engine with Jupyter and Local LLMs](/2025/12/28/personal-knowledge-engine-jupyter-llm/)** — Local LLM integration for a private knowledge base.

## IDE & local AI workflow

For day-to-day coding in the editor — splitting work across cloud assistants, local models, and Cursor without burning premium quota. Follow the [Split AI Workflow](/2026/06/29/how-to-stretch-cursor-pro-with-a-split-ai-workflow/) series in order (use in-post series navigation between parts):

5. **[How to Stretch Cursor Pro Further: A Split AI Workflow](/2026/06/29/how-to-stretch-cursor-pro-with-a-split-ai-workflow/)** — ChatGPT for planning, Claude for review, Ollama for cheap tasks, Cursor for multi-file execution; quota mechanics and 2026 local model picks.
6. **[Local AI on Manjaro: Ollama, Aider, and Cline](/2026/06/30/local-ai-with-ollama-aider-and-cline-on-manjaro/)** — Install Ollama with CUDA, pull coding models, and wire Aider and Cline for repo-wide local work without another subscription.

Pair with the Jupyter series above for the **thinking** side (notebooks, research) and item 4 for **notebook-local LLM** integration. Items 5–6 cover the **IDE execution** side — cloud split first, then hands-on local setup.

## Running agents safely

Once an agent can run commands in your repo, it needs the same boundaries as any other CI worker:

7. **[Coding Agents Are Becoming CI Workers. Start Sandboxing Them Like It.](/2026/09/29/coding-agents-are-ci-workers-sandbox-them/)** — Sandbox, egress allowlist, short-lived credentials, propose/dispose CI jobs, telemetry, and a kill switch.

## Long-form research

Coding chats and notebook sessions are still conversations. Multi-week research needs a durable workspace the model can read as files:

8. **[One AI Chat Is Not a Research Workspace](/2026/08/29/one-ai-chat-is-not-a-research-workspace/)** — Keep messy, contradictory Markdown in Git; use the chat as a lens on that repo, not as the archive.
9. **[Obsidian on a Git Research Vault](/2026/09/22/obsidian-on-a-git-research-vault/)** — Open that same repo as an Obsidian vault for links and a graph; Git stays the archive.

## Interactive projects

Follow the [Bio-Dynamics Lab](/2026/06/09/building-bio-dynamics-educational-3d-microbiome-lab-in-the-browser/) series in order:

10. **[Building Bio-Dynamics: Overview](/2026/06/09/building-bio-dynamics-educational-3d-microbiome-lab-in-the-browser/)** — Why I built a browser-only 3D microbiome lab.
11. **[Deterministic Microbiome Simulation](/2026/06/10/deterministic-microbiome-simulation-without-overclaiming-science/)** — Simulation design without overclaiming science.
12. **[Macro/Micro 3D: One Scene Graph](/2026/06/11/macro-micro-3d-one-scene-graph-seven-tissue-builders/)** — Scene graph architecture for tissue builders.
13. **[Catalog-Driven Dashboard](/2026/06/12/catalog-driven-dashboard-strains-stressors-and-action-impact/)** — Strains, stressors, and action impact in the UI.
14. **[i18n, a11y, and Shareable Lab State](/2026/06/13/i18n-a11y-and-shareable-lab-state-in-the-browser/)** — Accessibility and shareable state in the browser lab.

## Teaching companion

15. **[Teaching with Bio-Dynamics: 15-Minute Lab Sessions](/2026/06/14/teaching-with-bio-dynamics-15-minute-lab-sessions/)** — Classroom paths for running short workshops with the live lab (Health section).

## Health context

Background reading on probiotics and the science the lab illustrates — browse the [Health](/posts/health/) hub or start with:

- **[Prebiotics, Probiotics, and Postbiotics](/2024/09/10/prebiotics-probiotics-postbiotics/)**
- **[How Probiotics Help with Allergies](/2024/09/10/how-probiotics-help-with-allergies/)**
- **[How Probiotics Help with Candidiasis](/2024/09/10/how-probiotics-help-with-candidiasis/)**
- **[Probiotics Through the Ages](/2024/09/10/probiotics-through-the-ages/)**

## Related paths

- **[Angular Platform](/reading-paths/angular-platform/)** — Companion code patterns and MCP workflows for production Angular teams.
- **[Systems & Linux](/reading-paths/systems-and-linux/)** — Cursor install on Manjaro and desktop Linux context for local AI setup.
