# Curated Content Inventory

Editorial map for reading paths and series (~120 evergreen posts). Historical news/commentary pre-2024 bulk excluded.

Tag rules for choosing and retagging facets: [`docs/tag-strategy.md`](./tag-strategy.md).

## Series (machine-readable)

| Series ID | Posts | Path(s) |
|-----------|-------|---------|
| modern-angular | 7 | Angular Platform |
| frontend-testing | 3 | Frontend Quality |
| bio-dynamics-lab | 5 (+ teaching) | AI & Data Tools |
| jupyter-copilot | 4 EN / 3 DE | AI & Data Tools |
| split-ai-workflow | 2 | AI & Data Tools, Systems & Linux |
| micro-frontends | 3 | Frontend Architecture, Angular Platform (related) |
| chaos-engineering | 3 | Frontend Quality, Systems & Linux (related) |
| legacy-and-modernization | 2 | Engineering Leadership, Frontend Architecture |
| essential-skills | 4 | Engineering Leadership |
| team-communication | 3 | Engineering Leadership |
| observability | 2 | Systems & Linux |
| hardware-debugging | 2 | Systems & Linux (cross-section Electronics) |
| practical-electronics | 7 | Electronics; [beginner workshop and editorial plan](practical-electronics.md), no reading path |
| shadow-ownership | 3 | Engineering Leadership |
| ecosystem-blind-spot | 2 | Engineering Leadership |
| linux-networking | 4 | Systems & Linux |
| frameworkless-php-host | 4 | Systems & Linux |
| better-health-decisions | 3 | Health series; no reading path |

## Reading paths (manual curation)

| Path | Target audience | Primary clusters |
|------|-----------------|------------------|
| Angular Platform | Senior Angular / platform leads | modern-angular, Angular satellites, related series |
| Engineering Leadership | Tech leads, architects | essential-skills, team-communication, shadow-ownership, ecosystem-blind-spot, essays, legacy |
| Systems & Linux | Infra-curious frontend leads | desktop Linux, DevOps, observability, resilience |
| Frontend Quality | QA-minded seniors | frontend-testing, chaos-engineering, debugging |
| AI & Data Tools | Notebooks, LLMs, interactive data | jupyter-copilot, split-ai-workflow, research workspace (standalone), bio-dynamics-lab, Health context |
| Frontend Architecture | Architects at scale | micro-frontends, platform extensibility, real-time, delivery authority |

## Angular satellites (not in modern-angular series)

- Six Months with Angular 2 After Years of AngularJS (2017 migration field report; Angular Platform → Migration context)
- From Laravel and AngularJS to Spring Boot and Angular (2017 full-stack migration field report; Angular Platform → Migration context)
- The Frontend Is a Privileged System Now (install hooks, CI identities, release credentials; Angular Platform → Security framing; also Engineering Leadership, Frontend Architecture)
- Why Client-Side Frameworks Need Security Updates (SSR / XSRF / XSS CVEs via Angular case study; Angular Platform → Security)
- Modern Auth Patterns for Angular Frontends (OIDC/BFF, HttpOnly cookies, interceptors & guards; Angular Platform → Security)
- Content Security Policy (CSP) and Angular (report-only → enforce, nonces, proxy headers, scanner; Angular Platform → Security)
- Dependency Risk, SBOMs, and Automated Security for Angular (SBOM + CI audit gates, Dependabot/Snyk, Slack/Mastodon; Angular Platform → Security)
- Securing Angular PWAs in 2026 (HTTPS/SW scope, safe caching, offline sessions; Angular Platform → Security)
- ViewChild / ContentChild
- Design Patterns in Angular
- Advanced Dependency Injection
- Advanced Change Detection
- GraphQL integration + REST migration pair
- Reusable Shared Module in Angular (library publish / npm link)
- Companion code post

## Leadership essays (standalone)

- Cost of Consistency (design systems)
- Startup Execution
- After Generation: Where the Product Lives (placement after a cheap demo: host platform, batteries-included box, or rented runtime)
- The Frontend Is a Privileged System Now
- Building Resilient Teams
- Mentorship in Tech
- I Interview Frontend Hires for Other Companies (borrowed-mandate hiring path: intake, level translation, slate, loop, recommendation)
- Choosing the Right Tech Stack
- Shadow Ownership (3-post series: pattern, lead playbook, senior IC playbook)

## Desktop Linux (standalone, Systems path)

- Ubuntu, Manjaro, and the Linux Desktop I Thought I'd Left Behind
- How Ubuntu Ships Kernels (GA, HWE, OEM, mainline, DKMS)
- How Ubuntu Ships Releases (LTS vs interim, do-release-upgrade as default, rewriting sources when you can recover a stuck apt)
- Building a Tiny Linux App to Explain Desktop Stutter
- How I Learned My Linux Machine Has Been Compressing Memory for Years
- The HDMI Port Was Keeping NVIDIA Awake

## DevOps / infra (Systems path)

- Maintainable Command-Line Workspace on Linux (terminal, shell, multiplexer, dotfiles, and SSH overview)
- Cursor on Manjaro, oh-my-zsh, Docker, K8s, Beyond K8s, shell scripting
- Advanced Networking in Linux series (4): VLANs/bonding/bridging, router/nftables, namespaces/veth, VXLAN/CNI
- Frameworkless PHP on One Host series (4): post-response jobs, yt-dlp operations, WebAuthn/TOTP, and per-user cloud OAuth

## AI & knowledge (standalone, AI & Data Tools path)

- One AI Chat Is Not a Research Workspace (Git + Markdown research inbox; chat is a lens, not the archive)
- Obsidian on a Git Research Vault (open that repo as an Obsidian vault; Git remains the archive)
- Coding Agents Are Becoming CI Workers (sandbox, egress allowlist, propose/dispose CI, telemetry, kill switch; AI & Data Tools → Running agents safely)

## Cross-section

- Health: Teaching with Bio-Dynamics, probiotics cluster (4 posts), Making Better Health Decisions (3 posts)
- Electronics: device debug, intermittent faults
