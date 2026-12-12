---
title: Security
description: What the patch code may and may not do inside Sync — one host, validated ids, known sorts only — and how to report a vulnerability privately.
sidebar:
  order: 3
---

These patches run inside Sync, with your Reddit login. So the code they add (`SyncFixes.java`) is kept narrow on purpose:

- **One host.** Every rewritten request goes to `https://oauth.reddit.com/`, the host Sync already sends its signed-in requests to. Nothing goes anywhere else.
- **Ids are checked before they reach a URL.** Reddit ids are base 36 (`[a-z0-9]+`). If an id doesn’t look like one, the original request is left unchanged, so nothing in a comment or post can alter the request’s path or query.
- **Known sorts only.** The comment sort is added to the URL only if it is one Reddit knows (`confidence`, `best`, `top`, `new`, `controversial`, `old`, `random`, `qa`, `live`).
- **Only the gallery URL it expects.** The gallery rewrite matches exactly `https://(oauth|www).reddit.com/api/info?id=t3_<id>`; any other URL passes through untouched.
- **Bounded work.** Comment trees are walked at most 50 levels deep, deeper than anything Reddit returns.
- **No new permissions**, no new storage, no analytics.

## Reporting a problem

Don’t open a public issue for a security problem: report it privately through [Report a vulnerability](https://github.com/Krokette/revanced-sync-fixes/security/advisories/new).

Only the latest release is supported. Install it through the Manager link in [Install](/revanced-sync-fixes/start/install/) or from [Releases](https://github.com/Krokette/revanced-sync-fixes/releases): other copies of the bundle are not from this project.
