---
title: "GitOps part 1: Your source of truth is not what is running"
date: 2026-12-21
image: "/images/blogg/gitops-source-of-truth.jpg"
draft: true
categories: ["GitOps"]
tags: ["gitops-series", "gitops", "terraform", "drift"]
---

<!-- OUTLINE: replace bullets with your own text -->

## The setup everyone has
- Terraform in git, reviewed in pull requests
- Someone runs `terraform apply` (laptop, pipeline on a schedule, another team)

## Where it goes wrong
- Merged is not applied: PR is green, infrastructure is still the old version
- Applied is not current: someone changes a resource in the console, state drifts
- Example: a security group or DNS record changed in git, but the old value is still live; users hit the old behaviour while everyone "knows" it is fixed
- `terraform plan` shows the truth, but only if someone runs it

## Why this happens
- Push model: git describes intent, a human or pipeline has to push it
- Nothing continuously compares desired state with actual state

## What GitOps changes
- An agent in the cluster pulls from git and reconciles continuously
- Drift is detected and shown (or reverted) automatically
- Merge = deploy, git history = audit log

## Where Terraform still fits
- Cloud resources and the cluster itself; GitOps for what runs in it
- Mention options for reconciling Terraform too (Atlantis, scheduled plans, controllers)

## Next in the series
- Pull vs push in practice, then ArgoCD in production
