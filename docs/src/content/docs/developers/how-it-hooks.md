---
title: How the patches hook into Sync
description: The repository’s layout, the exact classes and methods each patch changes in free and Pro, the checks that make a patch stop instead of guessing, and why the extension has unique names.
sidebar:
  order: 1
---

| Path | Contents |
|---|---|
| `patches/` | The two patches, in Kotlin, against the ReVanced patcher: where they hook into Sync |
| `extension/` | `SyncFixes.java`, the code the patches add to Sync. Pure Java + `org.json`, which Android provides |
| `test/` | `SyncFixesTest.java`: tests of `SyncFixes` that run on a computer |
| `bundles/stable.json` | The file ReVanced Manager follows to find the latest release |
| `build.sh` | Builds `build/patches.rvp` and runs the tests |

A patch only adds a few `invoke-static` calls into Sync’s bytecode; everything those calls do lives in `SyncFixes`, which is plain Java and testable on a computer.

## Fix Reddit galleries

| Where in Sync (free / Pro) | What the patch adds |
|---|---|
| The gallery request `y8/q` / `j8/q`, method `b(String)` / `c(String)` that returns the URL | Pass the URL through `SyncFixes.galleryUrl()`: `/api/info?id=t3_X` → `/comments/X.json` |
| Same class, `parseNetworkResponse`, right after `new String(byte[])` of the body | `SyncFixes.listing()`: keep the first element of the `/comments` reply, the post Listing |
| `MultiImageActivity.onDestroy`, after it reads the cached reply back | `SyncFixes.listing()` again, so the viewer can save the page you were on into it |

## Fix load more comments

| Where in Sync (free / Pro) | What the patch adds |
|---|---|
| The comments presenter `ya/d` / `ja/d`, right before it builds the request for a “View more” row | `SyncFixes.moreParent()`: hand over the row’s parent, the thread’s sort and the focused comment, which the request itself doesn’t know |
| The request `y8/f` / `j8/f`, its constructor | `SyncFixes.moreUrl()`: the subtree URL instead of morechildren, sent as GET (method 0, no form body); then `moreRegister()` ties that context to this request |
| Same class, `parseNetworkResponse` | `SyncFixes.moreBody()`: turn the `/comments` reply into morechildren’s `{"json":{"data":{"things":[...]}}}` shape before Sync parses it |

The presenter and the request run on different threads, so the context travels through a `ThreadLocal` until the constructor ends, then a synchronized weak map keyed by the request object, read on Volley’s network thread.

## Free or Pro

Both builds share the code but not the obfuscated names. A patch checks whether the free class exists (`classDefs["Ly8/q;"]`) and picks the Pro names otherwise.

## Stop rather than guess

Every lookup in `Shared.kt` throws a `PatchException` instead of carrying on:

- `method()`: the class must exist, and the method must match its name, parameter types **and** return type exactly;
- `indexOfOnly()`: the instruction to hook must appear **exactly once** in the method; zero or several matches stop the patch.

On another Sync version, the user sees “not found” in Manager, never a half-patched app. That’s why only v23.06.30-13:39 is supported.

## Names no other bundle uses

ReVanced Manager loads every bundle together, and the patcher keeps only the first class or extension file of a given name. Another Sync fix that also named its extension `syncfixes/SyncFixes` broke galleries in whichever bundle lost: `NoSuchMethodError`. Since v1.0.2 the extension is `extensions/krokette-syncfixes.rve` and the class `app.revanced.extension.krokette.syncfixes.SyncFixes`. Keep those names unique when adding code. ([D4](/revanced-sync-fixes/developers/decisions/#d4--names-no-other-bundle-uses))
