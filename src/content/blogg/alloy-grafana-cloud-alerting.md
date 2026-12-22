---
title: "From per-host exporters to Grafana Alloy and Grafana Cloud alerting"
date: 2026-12-21
image: "/images/blogg/alloy-observability.jpg"
draft: true
categories: ["Observability"]
tags: ["grafana", "alloy", "prometheus", "alerting"]
---

<!-- OUTLINE: replace bullets with your own text -->

## Where we started
- Fleet of Linux and Windows hosts, one standalone exporter per job, each with its own port and config
- Alert rules spread out on-prem, hard to know what actually alerted
- Why this stopped scaling (fill in: number of hosts, exporters, ports)

## Why Alloy
- One agent per host instead of N exporters
- Config as code, same pipeline for metrics (and later logs)
- Dashboards stay where they are, alert rules and on-call move to Grafana Cloud

## Rollout strategy
- Run Alloy side by side with the old exporters, compare series before switching
- Linux and Windows rolled out separately (different config formats, different packaging)
- Remove old scrape configs only once coverage is confirmed

## What broke
- `job` label changed, so existing dashboards and alerts silently returned nothing
- Label collisions between scrape targets (describe the concrete case)
- Windows specifics
- How you found each one (missing data, not errors)

## Lessons
- Diff the label sets, not just "is the target up"
- Alert on absent data, not just on bad values
- What you would do differently

## Before and after
- Number of agents/ports/configs before vs after, time to add a new host
