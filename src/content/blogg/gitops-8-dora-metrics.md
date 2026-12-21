---
title: "GitOps part 8: Measuring DORA metrics"
date: 2026-12-21
draft: true
categories: ["GitOps"]
tags: ["gitops-series", "gitops", "dora", "grafana"]
---

<!-- OUTLINE: replace bullets with your own text -->

## The four (five) metrics
- Deployment frequency, lead time for changes, change failure rate, time to restore (and reliability)

## Where the data comes from in a GitOps setup
- Deploy frequency: ArgoCD sync events / commits to config repo
- Lead time: first commit in app repo to synced in prod
- Change failure rate: reverts, rollbacks, incidents linked to a deploy
- Time to restore: incident tool or alert open/close

## Building the dashboard
- Grafana, data sources, example queries

## Pitfalls
- Gaming the numbers, measuring teams instead of the system
