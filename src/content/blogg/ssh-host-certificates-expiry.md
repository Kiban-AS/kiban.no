---
title: "SSH host certificates that expire silently when config management is off"
date: 2026-12-21
image: "/images/blogg/ssh-host-certificates.jpg"
draft: true
categories: ["Security"]
tags: ["ssh", "certificates", "config-management", "monitoring"]
---

<!-- OUTLINE: replace bullets with your own text -->

## SSH host certificates in 2 minutes
- Why host certs instead of TOFU and `known_hosts` sprawl
- Short lifetimes are a feature (example: 20 days)

## What renews them
- Renewal lives in config management (Salt/Ansible/Puppet run)
- Nobody thinks of that coupling until it breaks

## How it breaks
- Config management turned off on some hosts for a good reason (package upgrade issues, freeze, migration)
- Certs keep working... until day 20
- What users see: host key warnings, scripts and automation failing

## Detecting it
- `ssh-keygen -L -f /etc/ssh/ssh_host_ed25519_key-cert.pub` to read validity
- Export expiry as a metric and alert well before (for example at 5 days left)

## Fixing it properly
- Decouple renewal from the full config run (timer/cron, small dedicated job)
- Treat "config management disabled" as a tracked exception with an owner and end date
