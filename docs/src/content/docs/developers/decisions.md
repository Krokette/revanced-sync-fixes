---
title: Decisions
description: The project’s numbered decisions — what was decided and why — so a comment or commit can cite D3 and the reason can be found.
sidebar:
  order: 4
---

Each non-obvious choice has a number. A decision is never rewritten: a new one replaces it and says which, so both stay findable. Gathered from the code, its comments and the README on 12 December 2026.

### D1 — Rebuild on `/comments`, which Reddit still allows
`/api/info`, `/by_id` and `/api/morechildren` answer `403 Blocked` to third-party apps since October 2026. `/comments/<post>.json` carries the same data, so both features are rebuilt on it, and Sync gets replies in the shape it already parses.

### D2 — One exact Sync version, free and Pro
The patches name obfuscated classes and methods. Supporting a version means finding and checking its names again; the bundle supports v23.06.30-13:39 only, free since v1.0 and Pro since v1.1.0.

### D3 — A patch stops rather than guesses
Each class, method signature and hooked instruction is checked; zero or several matches throw. A wrong version fails in Manager instead of producing a broken app.

### D4 — Names no other bundle uses
Manager keeps only the first class or extension file of a given name across all bundles. Since v1.0.2: `extensions/krokette-syncfixes.rve` and `app.revanced.extension.krokette.syncfixes.SyncFixes`.

### D5 — Patches only add calls; the logic lives in Java
Bytecode hooks stay a few `invoke-static` lines; everything else is in `SyncFixes.java`, testable on a computer without Android.

### D6 — One host, validated ids, known sorts
Rewritten requests go only to `https://oauth.reddit.com/`; ids must be base 36; a sort must be one Reddit knows. Anything else leaves the original request untouched. See [security](/revanced-sync-fixes/understand/security/).

### D7 — At the top level, spend the 500 comments on breadth
Reddit returns at most 500 comments per request. A top-level “View more” asks for `depth=3` (more top-level comments, deeper replies behind **Continue thread**); under a comment, `depth=10`.

### D8 — A pinned, checksummed build without Gradle
`build.sh` downloads exact versions of revanced-cli, kotlinc, R8 and org.json and checks their SHA-256. One JDK and curl are enough, on any OS.

### D9 — Distribute through `stable.json`, not the `.rvp`
A bundle added by URL updates itself; a `.rvp` added as a file never does. The README and the site only give the `stable.json` link.

### D10 — One official repository
Fixes for Sync come from this repository so everyone gets them from one place. Ports to other Reddit apps are welcome as their own projects.

### D11 — A behaviour change updates its doc page in the same commit
The site lives in `docs/`; see [this documentation](/revanced-sync-fixes/developers/documentation/).
