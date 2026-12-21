---
title: "GitOps part 4: Helm values per environment"
date: 2026-12-21
draft: true
categories: ["GitOps"]
tags: ["gitops-series", "gitops", "helm", "argocd"]
---

<!-- OUTLINE: replace bullets with your own text -->

## The problem
- Same chart, different replicas, resources, hostnames, feature flags in dev/test/prod

## Layered values files
- `values.yaml` + `values-dev.yaml` / `values-test.yaml` / `values-prod.yaml`
- Show the directory layout and an ArgoCD Application using `valueFiles`

## What goes where
- Defaults in the chart, only differences per environment
- Keep prod diff small and reviewable

## Pitfalls
- Values drift between environments, copy-paste values files
- Templating logic in values (`tpl`) getting out of hand
- Rendering locally: `helm template -f values-prod.yaml` to review diffs
