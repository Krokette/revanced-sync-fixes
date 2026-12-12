---
title: Build and test
description: Build patches.rvp with one script and a JDK, what the script downloads and checks, what the tests cover, and how to try the bundle with revanced-cli.
sidebar:
  order: 2
---

## Build

You need a **JDK 17 or newer** (`java` on `PATH`, or `JAVA_HOME`) and **curl**, on Linux, macOS or Windows (Git Bash).

```bash
./build.sh
```

It writes `build/patches.rvp` and runs the tests on the way. Gradle isn’t needed.

## What the script does

1. **Downloads the pinned compilers** into `.tools/` on the first run, each checked by **SHA-256**; a mismatch stops the build:

   | Tool | Version | Used for |
   |---|---|---|
   | revanced-cli (all-in-one jar) | 6.0.0 | The patcher API the patches compile against (ReVanced Patches 6.x) |
   | Kotlin compiler | 2.3.21 | The patches |
   | R8 / d8 | 8.13.25 | Turning classes into `classes.dex`, which Manager loads |
   | org.json | 20250517 | Compiling the extension (Android provides it at run time) |

2. **Extension**: `javac --release 11`, then d8 to `extensions/krokette-syncfixes.rve`.
3. **Tests**: compiles `test/` and runs `SyncFixesTest`; a failed check stops the build.
4. **Patches**: kotlinc against revanced-cli, then d8. The `.rvp` holds both the `.class` files (for the desktop CLI) and `classes.dex` (for Manager).
5. **Packs** `build/patches.rvp` with a manifest carrying the name, the version from `VERSION`, the source, the author and the GPL-3.0 licence.

`javac`, `jar` and `d8` all run through the one `java` binary, so a single JDK on `PATH` is enough. On Windows the class path separator switches to `;` by itself.

## The tests

`test/SyncFixesTest.java` runs `SyncFixes` on a computer, against sample Reddit replies. Its 19 checks:

| Area | Checks |
|---|---|
| Galleries | URL rewritten; other URLs untouched; `null` URL; Listing unwrapped to the post; an object body or a broken body left untouched |
| “View more” URLs | nested and top-level URLs; a focused thread sends no sort; an unknown sort is dropped; `q&a` sent as `qa` |
| Picking comments | nested: wanted ones only, parents first, replies flattened; top level: the wanted comment and its reply only; nothing new gives an empty list; a reply deeper than 50 levels is cut |
| Safety | an odd parent id or post id leaves the request alone; a request the hook didn’t register is left alone |

The patches themselves (Kotlin) are checked by applying them to the real APK: their own lookups stop on anything unexpected ([how they hook](/revanced-sync-fixes/developers/how-it-hooks/#stop-rather-than-guess)).

## Try the bundle on a computer

With [revanced-cli](https://github.com/ReVanced/revanced-cli), together with the official patches:

```bash
java -jar revanced-cli-6.0.0-all.jar patch -p patches-official.rvp -b -p build/patches.rvp -b -o sync-patched.apk sync.apk
```

Run revanced-cli with an OpenJDK build such as Temurin: Oracle’s JDK can’t sign the APK.

## CI

`.github/workflows/build.yml` runs `./build.sh` on every push and pull request with Temurin 17, caches `.tools/` by the hash of `build.sh`, and uploads `patches.rvp` as an artifact. `.github/workflows/docs.yml` builds this site.
