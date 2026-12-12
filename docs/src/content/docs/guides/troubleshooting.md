---
title: Troubleshooting
description: A patch that says it couldn’t find what it expected, Sync crashing on galleries with NoSuchMethodError, revanced-cli failing to sign, and fixes that seem to do nothing.
sidebar:
  order: 1
---

## A patch says it couldn’t find what it expected

The APK isn’t Sync v23.06.30-13:39, free or Pro. Every patch checks the code it changes (a class, a method with its exact signature, a single matching instruction) and stops with an error rather than patch the wrong place. Get the original APK of that exact version.

## Sync crashes when you open a gallery

If the crash log mentions `NoSuchMethodError` and `SyncFixes`, your Sync holds another Sync gallery fix as well, from a second bundle or from an earlier patch. Versions before **v1.0.2** used the same internal names as that other fix, and only one of the two survives patching.

1. Update this bundle to v1.0.2 or later, or keep only one gallery fix.
2. Patch the **original** Sync APK again (not the one already patched).

Why it happens: [unique names](/revanced-sync-fixes/developers/how-it-hooks/#names-no-other-bundle-uses).

## Nothing changed after the bundle updated

Updating the bundle doesn’t touch the installed app. Patch Sync again and install: [stay up to date](/revanced-sync-fixes/start/update/).

## revanced-cli can’t sign the APK

Run revanced-cli with an OpenJDK build such as Temurin. Oracle’s JDK can’t sign the APK.

## Galleries work but “View more” stops at some point

That’s a limit of Reddit’s API, not a failure: [known limits](/revanced-sync-fixes/understand/known-limits/).

## Still stuck

Open an [issue](https://github.com/Krokette/revanced-sync-fixes/issues) with your Sync version (free or Pro), the bundle version and, for a crash, the log. For a security problem, don’t open a public issue: see [security](/revanced-sync-fixes/understand/security/).
