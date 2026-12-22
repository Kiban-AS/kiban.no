---
title: "GitOps part 2: Pull vs push deployments"
date: 2026-12-21
image: "/images/blogg/gitops-pull-vs-push.jpg"
draft: true
categories: ["GitOps"]
tags: ["gitops-series", "gitops", "ci-cd", "kubernetes"]
---

<!-- OUTLINE: replace bullets with your own text -->

## Push: CI runs kubectl/helm against the cluster
- CI needs cluster credentials
- No drift detection after the pipeline finishes

## Pull: an agent in the cluster syncs from git
- Credentials stay in the cluster
- Continuous reconciliation, self-healing

## CI and CD split
- CI builds, tests and publishes images
- CD = a commit to the config repo (image tag bump)

## Trade-offs
- More moving parts, the config repo becomes critical
- When push is still fine
