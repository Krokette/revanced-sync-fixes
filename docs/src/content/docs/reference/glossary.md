---
title: Glossary
description: The words of ReVanced and Reddit’s API used in these pages — bundle, .rvp, extension, fullname, Listing, morechildren, obfuscated, Spoof client.
sidebar:
  order: 2
---

| Word | Meaning here |
|---|---|
| **Bundle** | A set of patches ReVanced Manager loads, from a file or a URL. This project is one bundle. |
| **`.rvp`** | The bundle file: the patches’ classes and `classes.dex`, plus the extension. |
| **`stable.json`** | The small file Manager reads from a URL to find a bundle’s latest `.rvp`. |
| **Extension** | Code a patch adds to the app. Here, `SyncFixes`, shipped as `krokette-syncfixes.rve`. |
| **Hook** | The few bytecode instructions a patch inserts into Sync to call the extension. |
| **Obfuscated** | Renamed to short meaningless names (`y8/q`) at build time; they differ between versions and between free and Pro. |
| **Fullname** | A Reddit id with its type prefix: `t3_` for a post, `t1_` for a comment. |
| **Listing** | Reddit’s JSON wrapper for a list of things (`{"kind":"Listing","data":{"children":[...]}}`). |
| **`/api/morechildren`** | The endpoint behind “View more”, blocked for third-party apps since October 2026. |
| **Spoof client** | An official ReVanced patch that lets third-party Reddit apps sign in. These patches work alongside it. |
| **ReVanced Manager** | The Android app that patches APKs with bundles. |
| **revanced-cli** | The same patcher, on a computer. |
