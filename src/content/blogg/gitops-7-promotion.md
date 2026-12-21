---
title: "GitOps part 7: Promoting changes from dev to prod"
date: 2026-12-21
draft: true
categories: ["GitOps"]
tags: ["gitops-series", "gitops", "argocd", "ci-cd"]
---

<!-- OUTLINE: replace bullets with your own text -->

## Promotion models
- Folder per environment vs branch per environment (and why branches hurt)
- Image tag bump via PR, automated for dev, approval for prod

## Tooling
- ArgoCD Image Updater, Kargo, or a small CI step

## Rollback
- `git revert` as rollback, what ArgoCD rollback does and does not do

## Guardrails
- Required reviews on prod paths, sync windows, smoke tests after sync
