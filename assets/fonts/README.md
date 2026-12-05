# Fonts for site-v02

**Status: present.** The five WOFF2 files below were placed here on 2026-12-05 by the Agency Operations Lead. According to the Ops Lead, the owner approved the download. Do not modify, rename or re-subset these files.

**Source:** Google Fonts static files (fonts.gstatic.com), Latin subset, as reported by the Ops Lead:
- Manrope v23
- Source Sans 3 v20

The site serves them from this folder. **No page links to Google Fonts or any other CDN, and the site makes no third-party requests.** This matters for Gate 2 and for the statement in the draft Privacy Policy that the site does not load content from other websites.

The Web Developer checked that each file starts with the WOFF2 signature (`wOF2`).

| File | Family | Weight | Style | Size (bytes) | Used for |
|---|---|---|---|---|---|
| `manrope-latin-600.woff2` | Manrope | 600 | normal | 14,352 | Nav, buttons, labels, H3 |
| `manrope-latin-700.woff2` | Manrope | 700 | normal | 14,456 | H1, H2, service numbers (preloaded) |
| `source-sans-3-latin-400.woff2` | Source Sans 3 | 400 | normal | 15,696 | Body text |
| `source-sans-3-latin-400-italic.woff2` | Source Sans 3 | 400 | italic | 15,808 | Inline "To be confirmed" placeholders |
| `source-sans-3-latin-600.woff2` | Source Sans 3 | 600 | normal | 15,668 | Bold text in body copy and notices |

`assets/css/styles.css` declares them with `font-display: swap`. If a file fails to load, the text falls back to system-ui, "Segoe UI", Arial and then a generic sans-serif.

## Licence

Both families are licensed under the **SIL Open Font Licence 1.1**. The fonts may be used, embedded and redistributed with the website, provided the licence text goes with them. The licence texts are in this folder:

| File | Covers | Copyright line (from the file) |
|---|---|---|
| `OFL-manrope.txt` | Manrope | Copyright 2018 The Manrope Project Authors |
| `OFL-source-sans-3.txt` | Source Sans 3 | Copyright 2010-2020 Adobe, with Reserved Font Name "Source" |

The Ops Lead added both files on 2026-12-05 from the official google/fonts repository (github.com/google/fonts). The Web Developer checked that each contains the full "SIL OPEN FONT LICENSE Version 1.1" text.

**Keep the licence files with the font files** in any handover, copy or deployment.

The files are used unmodified. If either font is ever modified or re-subset, check the OFL terms first. Source Sans 3 has a Reserved Font Name ("Source"), so a modified version must not use that name.

This note is not legal advice.

The Latin subset covers the characters this site uses: English text, en dash, curly quotes, the copyright sign and the ellipsis. Other scripts are not included.
