---
title: This documentation
description: Where the site lives, how to run it, the generated patch list, how it’s published, and the rule that keeps it right.
sidebar:
  order: 5
---

The site is a [Starlight](https://starlight.astro.build/) project in `docs/`, next to the code it describes. One page = one Markdown file in `docs/src/content/docs/`; sidebar groups follow the folders.

```bash
cd docs
npm install
npm run dev      # http://localhost:4321/revanced-sync-fixes/
```

`npm run build` fails on a broken internal link or anchor, and when the [patch list](/revanced-sync-fixes/reference/patches/) no longer matches the Kotlin patches.

## The rule

A behaviour change updates its page in the same commit ([D11](/revanced-sync-fixes/developers/decisions/#d11--a-behaviour-change-updates-its-doc-page-in-the-same-commit)).

## The generated patch list

Reference → Patches is written from the `bytecodePatch(name = …, description = …)` and `compatibleWith(…)` of each patch:

```bash
npm run gen:patches     # rewrite it
npm run check:patches   # only check (run by npm run build)
```

## Links

The site is served under `/revanced-sync-fixes/` on GitHub Pages, so links between pages are absolute **with that base**: `/revanced-sync-fixes/start/install/`. `npm run dev` serves the same base, and the link checker refuses relative links, so a link that works locally works on Pages.

## Publishing

`.github/workflows/docs.yml` builds the site on every pull request and push to `main`, and deploys it to GitHub Pages only on a release tag (`v*`): the site always describes the latest release, not unreleased work. Pages must be enabled once in the repository settings, with **GitHub Actions** as its source.

## The voice

- The first paragraph says what the thing is for. No history, no superlatives.
- Short sentences, the reader’s action first. App and Manager labels in **bold**, word for word.
- A limit is stated plainly, with what to do instead.
- Every page has a `description` listing what it covers.
