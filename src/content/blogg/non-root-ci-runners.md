---
title: "Running Ansible and CI runners as non-root"
date: 2026-12-21
image: "/images/blogg/non-root-runners.jpg"
draft: true
categories: ["DevOps"]
tags: ["ansible", "ci-cd", "security", "github-actions"]
---

<!-- OUTLINE: replace bullets with your own text -->

## Why bother
- Runner as root = any pipeline step owns the host
- Compliance/audit question you could not answer before

## The setup
- Dedicated service user with fixed UID (example: `--user 992` for container runners)
- `ANSIBLE_HOME` pointed at a writable directory instead of `~/.ansible`
- Secrets only exposed to protected branches

## The gotchas
- File ownership on mounted volumes and caches created by the old root runner
- Ansible temp/fact cache dirs that assumed a home directory
- SSH key and `known_hosts` permissions
- `become`/sudo rules: what the runner user is actually allowed to do
- Tools in the image that silently expected root

## Migration path
- One runner group at a time, keep the root runner as fallback until green
- How you found the failures (which jobs broke first)

## Result
- What is left on root and why
