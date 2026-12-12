---
title: Stay up to date
description: How a new release of the bundle reaches ReVanced Manager, why Sync doesn’t change by itself, and when you need to patch again.
sidebar:
  order: 2
---

The link you added in [Install](/revanced-sync-fixes/start/install/) points at `bundles/stable.json` in this repository. Each release updates that file with the new version and its download; ReVanced Manager reads it and offers the new bundle, or takes it by itself if **auto-update** is on.

**Sync doesn’t change by itself.** A new bundle only changes what Manager *would* patch. To get the fix into the app, patch Sync again ([step 2 of Install](/revanced-sync-fixes/start/install/#2-patch-sync)) and install.

Each release says in its notes whether you need to. For example, v1.1.0 added Sync Pro and changed nothing for the free version: no need to repatch it.

## Where releases come from

Only from this repository: the Manager link above, or [Releases](https://github.com/Krokette/revanced-sync-fixes/releases). Other copies of the bundle are not from this project. Only the latest release is supported.
