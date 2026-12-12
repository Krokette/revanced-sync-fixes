---
title: Releasing
description: The files a release changes — VERSION, bundles/stable.json, the GitHub release with patches.rvp — in the order that keeps Manager from offering a bundle that isn’t there yet.
sidebar:
  order: 3
---

ReVanced Manager finds releases through `bundles/stable.json` on `main`. A release is therefore three things, in this order:

1. **`VERSION`**: the new version, e.g. `1.1.0`. `build.sh` writes it into the bundle’s manifest.
2. **A GitHub release** tagged `v1.1.0`, with `build/patches.rvp` attached (built from that commit), and notes that say whether users must patch Sync again.
3. **`bundles/stable.json`**: `version`, `download_url` (the release asset), `created_at`, and `description` (what Manager shows: the patches, and whether to repatch).

Commit `stable.json` **after** the release exists: Manager follows `download_url` as soon as it reads the file, and a link to a release that isn’t published yet fails for every user with auto-update on.

The docs site deploys on the same tag (`.github/workflows/docs.yml`), so it always describes the latest release.

:::note
This order is read from the repository’s files, not from a written process: there is no release script yet. If you write one, describe it here.
:::
