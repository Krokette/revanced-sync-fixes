---
title: Known limits
description: What the patches can’t bring back — comments past Reddit’s 500-per-request cap, replies deeper than two levels from a top-level “View more”, and awards.
sidebar:
  order: 2
---

| Limit | What you see | Why |
|---|---|---|
| **500 comments per request** | In very large threads (thousands of comments), the top-level comments past that point can’t be loaded: their “View more” row disappears | Reddit returns at most 500 comments per request, and the request that would fetch the rest (`/api/morechildren`) is the one Reddit blocked |
| **Two levels of replies from a top-level “View more”** | Deeper replies show **Continue thread**, which opens them on their own page | At the top level the request asks for `depth=3`, to spend the 500 comments on more top-level comments rather than deep replies. Under a comment it asks for `depth=10` |
| **Awards** | The awards dialogs still fail | Reddit retired awards; there is nothing left to load |

If something else stopped working after October 2026, it’s probably not one of the three blocked endpoints: open an [issue](https://github.com/Krokette/revanced-sync-fixes/issues).
