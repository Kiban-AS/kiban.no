---
title: "GitOps part 5: Kustomize overlays for dev, test and prod"
date: 2026-12-21
draft: true
categories: ["GitOps"]
tags: ["gitops-series", "gitops", "kustomize", "argocd"]
---

<!-- OUTLINE: replace bullets with your own text -->

## Base and overlays
- `base/` with plain manifests, `overlays/dev|test|prod/`
- Show directory layout

## Typical per-environment changes
- `images:` for image tags, `replicas:`, patches for resources
- `configMapGenerator` with env-specific values and hash suffix for rollouts

## Kustomize + Helm
- `helmCharts` in kustomization or Helm + Kustomize post-render
- When to pick Helm, Kustomize or both

## ArgoCD with overlays
- One Application (or ApplicationSet) per overlay
- `kustomize build overlays/prod` to review
