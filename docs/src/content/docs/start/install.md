---
title: Install
description: Add the bundle link to ReVanced Manager, patch the original Sync APK with the official patches plus these two, and install over your current Sync.
sidebar:
  order: 1
---

You add this bundle to ReVanced Manager next to the official one, then patch Sync again. Your accounts and settings stay.

## What you need

- **Sync for Reddit v23.06.30-13:39**, free (`com.laurencedawson.reddit_sync`) or Pro (`com.laurencedawson.reddit_sync.pro`). Another version won’t patch: see [why](/revanced-sync-fixes/understand/what-changed/#why-only-this-version).
- **ReVanced Manager**, with the official patches you already use for Sync (**Spoof client** and the rest).

## 1. Add the bundle link

In ReVanced Manager, go to **Patches**, tap the **pencil icon** (bottom right), then **Add patches** → **Enter URL**, and paste:

```
https://raw.githubusercontent.com/Krokette/revanced-sync-fixes/main/bundles/stable.json
```

Use this link, not the `.rvp` file. Manager reads it to find each new release, so the bundle stays up to date; turn on **auto-update** in the bundle’s settings to get updates without being asked.

:::caution
A link to the `.rvp` itself doesn’t work, and a `.rvp` added as a local file never updates. If you added the file before, delete that bundle and add the link instead.
:::

## 2. Patch Sync

Patch the **original** Sync v23.06.30-13:39 APK with the same official patches as before (**Spoof client** and the others), and turn on **Fix Reddit galleries** and **Fix load more comments** from this bundle.

Repatching the Sync you already have installed also works, unless another Sync fix bundle was used on it before: then start from the original APK ([why](/revanced-sync-fixes/guides/troubleshooting/#sync-crashes-when-you-open-a-gallery)).

## 3. Install

Install the patched APK. Sync updates in place and keeps your accounts and settings, as long as the same Manager patched it before.

Next: [stay up to date](/revanced-sync-fixes/start/update/).
