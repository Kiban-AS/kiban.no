---
title: "Why our small static site needed Dependabot"
date: 2026-12-21
image: "/images/blogg/dependabot.jpg"
draft: true
categories: ["DevOps"]
tags: ["dependabot", "astro", "nodejs", "supply-chain"]
---

<!-- OUTLINE: replace bullets with your own text -->

## The situation
- Astro site for kiban.no, built from a theme, not touched for a while
- `npm audit`: 1 critical (cross-spawn), several moderate

## Updating everything at once
- Astro 6 to 7, Vite 8, MDX, sharp, marked: one big jump
- Astro 7 requires Node >= 22.23.4, CI was on 22.x and Netlify on 20
- Astro 7 no longer ships `@astrojs/markdown-remark`, our remark plugins needed it
- TypeScript 7 not supported by `astro check` yet, stayed on 6
- `overrides` for a transitive dependency with a compatible fix

## What we could not fix
- `css-what` inside Astro/svgo, build-time only, waits for upstream
- Why build-time vulnerabilities on a static site are low risk (but not zero)

## Dependabot config
- Weekly npm + GitHub Actions
- Minor/patch grouped in one PR, majors separate
- Enable security updates in repo settings

## Takeaway
- Small, frequent updates beat one painful jump every 18 months
