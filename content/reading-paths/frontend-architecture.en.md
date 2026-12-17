---
title: "Frontend Architecture"
description: "A curated reading path for architects choosing composition patterns, platform extensibility, and real-time systems at scale."
layout: reading-path
aliases:
  - /posts/techblog/paths/frontend-architecture/
weight: 60
pathGroup: techblog
pathCard:
  titleKey: reading_path_architecture_title
  descriptionKey: reading_path_architecture_desc
  icon: fa-solid fa-sitemap
hidemeta: true
comments: false
---

For architects and senior engineers choosing how to split, extend, and scale frontend platforms — not just which framework to pick.

## Composition patterns

Follow the [Micro Frontends](/2024/05/09/micro-frontends-why/) series in order:

1. **[Micro Frontends: Why?](/2024/05/09/micro-frontends-why/)** — When independent deploys beat a shared release train — and when they do not.
2. **[Micro Frontends: How?](/2024/05/09/micro-frontends-how/)** — Client-side composition with custom elements, and the contract the companion actually uses.
3. **[Micro Frontends: Working Example](/2024/05/11/micro-frontends-working-example/)** — Qwik shell, Angular and React remotes, live demo.

## When not this pattern

4. **[Micro Frontends vs Monorepo vs Shared Module](/2024/05/12/micro-frontends-vs-monorepo-vs-reusable-shared-module/)** — A standalone decision piece: when a monorepo or a library is the better call.

## Platform extensibility

5. **[Building Custom Angular Schematics](/2024/06/03/building-custom-angular-schematics-automating-code-generation/)** — Automating code generation for platform teams.
6. **[Custom Web Components with Stencil in Angular](/2024/06/26/implementing-custom-web-components-in-angular-with-stenciljs/)** — Framework-agnostic components inside Angular apps.

## Real-time and performance

7. **[Real-time Data in Frontend Applications](/2024/06/08/real-time-data-in-frontend-applications/)** — Patterns for live data without melting the UI.
8. **[Angular Web Workers and OffscreenCanvas](/2024/06/23/optimizing-angular-applications-with-web-workers-and-offscreencanvas/)** — Offloading heavy work from the main thread.

## Design systems

9. **[The Cost of Consistency: Design System Bottlenecks](/2025/12/25/cost-of-consistency-design-systems/)** — Lessons from building a design system without the rigidity trap.

## Delivery and authority

10. **[The Frontend Is a Privileged System Now](/2026/08/15/the-frontend-is-a-privileged-system-now/)** — Repositories, install hooks, and release identities are architectural boundaries. The browser is untrusted; the system that delivers the bundle often is not.

## Related series

- **[Legacy and Modernization](/2024/07/24/code-archaeology-exploring-and-modernizing-legacy-systems/)** — Code archaeology and the ethics of rewriting (2-post series).

## Related paths

- **[Angular Platform](/reading-paths/angular-platform/)** — Modern Angular signals, forms, and migration patterns.
- **[Engineering Leadership](/reading-paths/engineering-leadership/)** — Tech stack decisions and team-scale architecture judgment.
