---
title: "GitOps part 3: A production-ready ArgoCD setup"
date: 2026-12-21
draft: true
categories: ["GitOps"]
tags: ["gitops-series", "gitops", "argocd", "kubernetes"]
---

<!-- OUTLINE: replace bullets with your own text -->

## Installation
- HA mode, Helm chart, ArgoCD managing itself

## Access
- SSO, RBAC per team, projects (AppProject) to limit what each team can deploy where

## Repo structure
- App repo vs config repo, mono vs multi repo, what you chose and why

## Applications at scale
- App of apps vs ApplicationSets (cluster/env generators)

## Sync policies
- Automated sync, prune, self-heal, sync waves and hooks

## Operating it
- Notifications, metrics in Grafana, upgrades of ArgoCD itself
