---
title: What changed at Reddit
description: The three API endpoints Reddit blocked for third-party apps in October 2026, the one that still works, and how each patch rebuilds its feature on it.
sidebar:
  order: 1
---

In October 2026, Reddit started answering **`403 Blocked`** to third-party apps on three endpoints: `/api/info`, `/by_id` and `/api/morechildren`. Two of Sync’s features depended on them. The comments endpoint, `/comments/<post>.json`, still works, so the patches rebuild both features on it.

```
before                                   after the patches
──────                                   ─────────────────
gallery ──► /api/info?id=t3_X   ✗ 403    gallery ──► /comments/X.json            ✓
                                                     (first element = the post Listing /api/info gave)

“View more” ──► /api/morechildren ✗ 403  “View more” ──► /comments/<post>/_/<parent>.json  ✓
                                                     (keep the wanted comments, in morechildren’s shape)
```

## Galleries

Sync asked `/api/info` for a gallery post to get its images. The patch rewrites that URL to `/comments/X.json` and, when the answer comes back, hands Sync only its first element: the post Listing, the same thing `/api/info` returned. Sync never notices the difference.

The gallery viewer also remembers the page you were on in the cached reply, which it reads as one JSON object; the patch converts the cached `/comments` reply the same way, so a reopened gallery starts where you left it.

## Load more comments

A “View more” row stands for a list of comment ids that Sync sent to `/api/morechildren`. The patch turns that request into a plain GET of the thread under the row:

- `/comments/<post>/_/<parent>.json` when the row sits under a comment,
- the post’s top-level comments when it sits at the top,

with the post’s sort kept. From the answer it keeps the comments the row stood for and their replies, and hands them to Sync in the flat shape `/api/morechildren` used (`{"json":{"data":{"things":[...]}}}`, parents before their replies).

## Why only this version

Sync’s code is obfuscated: its classes have names like `y8/q`, and they differ between free and Pro and between versions. The patches name the exact classes and methods of **v23.06.30-13:39**, and check each one before changing it. On another version they stop with an error instead of guessing. Details: [how the patches hook into Sync](/revanced-sync-fixes/developers/how-it-hooks/).

## Credit

This is a port of [revanced-rif-fixes](https://github.com/notBrian2/revanced-rif-fixes) by notBrian2, which fixes the same problems in rif is fun.
