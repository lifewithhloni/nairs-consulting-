# Naires Consulting website: site-v06 (development build)

**Status:** Development build. site-v03 passed Gate 3 internal QA; site-v04 added owner-supplied photographs; site-v05 removed the About photo (owner decision 2026-12-07) and passed Gate 3; site-v06 is a layout redesign at the owner's instruction (2026-12-07) and needs QA re-review. It has not been approved for delivery or publishing (Gate 4). Do not deploy.

**Built:** 2026-12-05 by the Web Developer (LM Media Solutions), from the Gate 2 approved documents (Direction A and all 13 recommended defaults):
- `03-STRATEGY/2026-12-05_positioning-and-creative-direction_v01.md`
- `03-STRATEGY/2026-12-05_sitemap-and-ui-specification_v01.md`
- `04-WORKING-FILES/2026-12-05_content-outline-and-copy-deck_v01.md` (all visible copy)

**v06 changes:** layout redesign following the owner's reference (owner instruction in chat, 2026-12-07), as set out in `03-STRATEGY/2026-12-07_redesign-brief_reference-layout_v01.md`. Only the layout patterns are taken; the palette, type, copy and images are Naires' own. New hero image 05. At the owner's instruction, rounded cards and pill buttons replace the Gate 2 rule of 0 to 4 px corners. See "Changes from site-v05" at the end.

**v04 changes:** four owner-supplied images added (owner instruction in chat, 2026-12-05: "use these images on this website wherever u see fit"). This changes the Gate 2 imagery direction, which previously had no photography; the change is recorded in `PROJECT-LOG.md` (2026-12-05) and the About image was removed in site-v05 by owner decision (2026-12-07). See "Changes from site-v03" at the end.

**v03 changes:** fixes from `05-QA/2026-12-05_qa-report_site-v02_v01.md`; v02 changes from `05-QA/2026-12-05_qa-report_site-v01_v01.md`. See the change tables at the end.

**Stack:**
- Static HTML, one CSS file and one small vanilla JavaScript file.
- No build step, no frameworks, no cookies and no storage.
- No requests to any other website (no CDN, Google Fonts, analytics, maps or reCAPTCHA). Photos are self-hosted WebP files.
- The only external link is the footer credit to https://www.lmmediasolutions.co.za/.

## How to view

**Option 1: open from disk.** Double-click `index.html`. Every page except `404.html` works this way, because they use relative links.

**Option 2: local web server.** This is recommended, and the 404 page needs it. From this folder, run:

```
python -m http.server 8000
```

Then open http://localhost:8000/. This only serves files on your own computer and publishes nothing.

`404.html` uses root-relative paths (`/assets/...`), because hosts serve it at whatever URL failed. It only looks right from a server root, and opened from disk it looks unstyled, which is expected. Making the host serve it for missing pages is a hosting setting and is out of scope.

## Pages and features

| Page | Content | Features |
|---|---|---|
| Home (`index.html`) | Hero with the three-service H1; services overview 01/02/03; About teaser; contact band | Full-bleed hero with image 05. The H1, supporting line, "See our services" button and "Call us" block sit on a navy overlay; white text was measured at 4.5:1 or more on every pixel behind it. Below 1024 px: the navy text block comes first, then image 05 cropped to the people. "What we do" chip and three service cards (white, teal tint, navy). About section: a collage of image 02 (logo panel cropped out), a "Three services" card and image 04, plus the approved About copy, button and call block. No block placeholders (facts only). Phone call is the primary action. Each service links to its section on the Services page. Hero entrance animation finishes in under 800 ms. |
| About (`about.html`) | Introduction; "What we do" links; "Our background" (4 placeholders); "Company details" for procurement (4 placeholder rows); contact band | Compact navy page header. No photo (owner decision 2026-12-07). Placeholders are grouped so they are easy to find and fill. |
| Services (`services.html`) | Jump links; three anchored sections (`#project-management`, `#engineering`, `#organisational-change-management`); contact band | Compact navy page header with jump links; photo band under it (image 03). Each section has a general overview, a "Typical scope" placeholder, a call button and an enquiry link. Each section can later become its own page without a redesign. |
| Contact (`contact.html`) | Large phone link and call button; contact details list (4 placeholders); enquiry form `#enquiry` | The form is not connected: a notice sits before the fields and is repeated above the button. Validation, error summary and inline errors all work. It never sends (see below). |
| Privacy Policy (`privacy-policy.html`) | Draft banner; "Last updated" placeholder; contents list; 9 sections; link back to Contact | Plain-language draft with no compliance claim and no invented contact. Unconfirmed practices are shown as placeholders. |
| 404 (`404.html`) | "Page not found" message; links to Home, Services and Contact | Uses root-relative paths for hosting. |

**Every page:**
- **Header:** logo linking to Home; nav (Services, About, Contact); "Call 072 619 9779" button.
- **Below 900 px:** a phone icon button and a Menu/Close disclosure. Without JavaScript the nav shows as a wrapped row instead.
- **Footer:** logo, description, page links, phone, the contact-details placeholder, Privacy Policy link, "&copy; 2026 Naires Consulting", and the "Designed by LM Media Solutions" credit (opens in a new tab).
- **Accessibility:**
  - skip link, landmarks and one H1;
  - visible focus ring;
  - targets at least 44 px;
  - reduced motion removes all movement;
  - content stays visible if JavaScript fails;
  - all content prints, including sections not yet revealed on screen.
- **Metadata:** `lang="en-ZA"`, a title and description on each page, Open Graph site name, type, title and description, favicons, and `noindex, nofollow` (Gate 2 decision 9).

## Files

```
site-v06/
  index.html  about.html  services.html  contact.html  privacy-policy.html  404.html
  README.md
  assets/css/styles.css
  assets/js/main.js
  assets/img/naires-consulting-logo-1x.png          header, 181 x 100 (straight LANCZOS downscale)
  assets/img/naires-consulting-logo-2x.png          header, 362 x 200
  assets/img/naires-consulting-logo-footer-1x.png   footer, 203 x 112 (shown at 112 px, never upscaled)
  assets/img/naires-consulting-logo-footer-2x.png   footer, 406 x 224
  assets/img/favicon-32.png                         "nc" mark cropped from the PNG, on a white square
  assets/img/apple-touch-icon.png                   same, 180 x 180
  assets/img/photos/*.webp                          12 responsive photo files, all in use (see "Photos" below)
  assets/fonts/*.woff2                              Manrope 600/700, Source Sans 3 400/400 italic/600
  assets/fonts/OFL-manrope.txt                      SIL Open Font Licence 1.1, Manrope
  assets/fonts/OFL-source-sans-3.txt                SIL Open Font Licence 1.1, Source Sans 3
  assets/fonts/README.md                            font sources, file list and licence notes
```

**Logo source files:**
- The trimmed master logo (1587 x 876) is not part of the site. It is kept at `04-WORKING-FILES/brand/2026-12-05_logo-trimmed-master_v01.png`.
- `04-WORKING-FILES/2026-12-05_logo-derivation_v02.py` makes the display copies and favicons. It first checks that the master is still an exact transparent-margin crop of the working copy, and it never changes either file.

## Photos

The four owner-supplied images (1672 x 941 WebP working copies in `04-WORKING-FILES/owner-images/`, never modified) are turned into responsive files by `04-WORKING-FILES/2026-12-05_image-derivation_v01.py`. The script only crops and downscales (LANCZOS, never upscaled); WebP quality 78. Pages use `srcset`/`sizes` with `width` and `height` set to avoid layout shift. All photos are lazy-loaded except the hero, which uses `loading="eager"` and `fetchpriority="high"`. There are no captions; the alt text describes what is visible and does not say the people are Naires staff or that the scene is a Naires project.

| Page | Image | Crop (left, top, right, bottom) | Files |
|---|---|---|---|
| Home hero, from 1024 px (site-v06) | 05 office meeting, city view | none (full frame, 1672 x 941); shown with `object-fit: cover`, anchored right | `hero-office-city-wide-1024/1600.webp` |
| Home hero, below 1024 px (site-v06) | 05 office meeting, city view | (480, 60, 1672, 941), 1192 x 881 | `hero-office-city-640/1024.webp` |
| Home About collage, large image (site-v06) | 02 open pit at sunset | (560, 40, 1672, 672), 1112 x 632 | `hero-open-pit-640/1024.webp` |
| Home About collage, small image (site-v06) | 04 office meeting, hi-vis | none (full frame); shown with `object-fit: cover` | `home-team-discussion-640/1024/1600.webp` |
| Not used in site-v06 | 02 panoramic crop (0, 150, 1672, 672) | — | `hero-open-pit-wide-1024/1600.webp` removed from site-v06 by the Ops Lead (no page referenced them) |
| About | Not used from site-v05 (owner decision 2026-12-07: it sat above the "Leadership and team" placeholder and implied an unconfirmed team) | — | — |
| Services, under the page header | 03 processing plant, drawings | (0, 90, 1672, 926), 2:1 | `services-processing-plant-640/1024/1600.webp` |

**Image 02 logo panel:** the supplied image has a white, teal and navy panel with the Naires logo baked into the bottom-right corner. Its highest point is at y = 692 (right edge, measured). Both hero crops end at y = 672, so no part of the panel is shown; the script refuses any crop that reaches the panel.

## Fonts

- **Files:** self-hosted Manrope (600, 700) and Source Sans 3 (400, 400 italic, 600), WOFF2, Latin subset. The Ops Lead placed the five files on 2026-12-05 and reported that the owner had approved the download.
- **Licence:** both families are under the SIL Open Font Licence 1.1. The licence texts are included as `assets/fonts/OFL-manrope.txt` and `assets/fonts/OFL-source-sans-3.txt`, which the Ops Lead added from the official google/fonts repository. They must stay with the font files in any handover or deployment.
- **Preload:** the Manrope 700 file is preloaded on every page.
- **More detail:** file names, sources and sizes are in `assets/fonts/README.md`.

## How the contact form works now

- The form has **no `action`** and `data-endpoint=""`, so nothing can be sent anywhere.
- Without JavaScript, the "Send enquiry" button is disabled.
- With JavaScript, the button is enabled so validation can be tested:
  - an empty or invalid submit shows an error summary, which takes focus, plus inline errors;
  - as fields are fixed, their inline errors clear and they drop out of the summary, which hides once everything is fixed;
  - a valid submit shows "Your message has not been sent. This form is not yet connected. Please call 072 619 9779 to reach Naires Consulting.";
  - the visitor's text is kept, no success message is shown and no network request is made.
- The "not yet connected" notice comes before the fields, and a shorter repeat sits above the button.

## How to connect the form later (only after owner approval of a destination)

Connecting the form is outside the current scope. Do it only after the owner approves where enquiries go, and after the Privacy Policy is updated to match.

1. In `contact.html`, on `<form id="enquiry-form">`:
   - set `action="APPROVED-URL"` (the fallback when JavaScript is off);
   - set `data-endpoint="APPROVED-URL"`;
   - set `data-form-status="connected"`.
2. Remove `disabled` from the submit button.
3. Remove both not-connected notices (search `data-tbc="form-endpoint"`).
4. `assets/js/main.js` already contains a dormant connected state. It runs only when the endpoint is set and the status is `connected`:
   - it sends with `fetch` (POST, FormData) and shows "Sending..." on the button while it waits;
   - it shows success only after a 2xx response, in its own `role="status"` region (`#form-success`);
   - on failure it keeps the visitor's text and shows "Your message could not be sent. Please call 072 619 9779." in the `role="alert"` region (`#form-status`).
5. **Approve the success wording first.** The draft is "Your enquiry has been sent. Response time: To be confirmed by Naires Consulting". Replace the response-time placeholder with Naires' confirmed wording before connecting.
6. Add a spam honeypot field.
7. Update the Privacy Policy sections "Information this website collects", "Storage and retention" and "Sharing" with the processor, storage location and retention period.
8. Test on the real host before Gate 4.

## Placeholders

Every placeholder shows "To be confirmed by Naires Consulting". Each one also carries `data-tbc="key"` and an HTML comment `<!-- TBC: key -->`.

To find them all, search for `data-tbc`. There are two kinds:
- block panels (`.tbc`);
- inline text in lists (`.tbc-inline`).

| Key | Page | What Naires must supply |
|---|---|---|
| `about-background` | About | Company background and founding |
| `about-leadership` | About | Leadership and team, if they are to be shown |
| `about-sectors-regions` | About | Commodities, operation types, regions served |
| `about-credentials` | About | Registrations and qualifications that can be evidenced |
| `procurement-facts` | About | Registered name, registration number, B-BBEE level, VAT status. Before launch, delete any row Naires does not want published. |
| `services-pm-scope` | Services | Project management scope |
| `services-eng-scope` | Services | Engineering disciplines and scope |
| `services-ocm-scope` | Services | Change management approach and scope |
| `contact-email` | Contact | Public email address |
| `contact-address` | Contact | Physical or postal address |
| `contact-hours` | Contact | Business hours and response time. Also used in the dormant success message. |
| `contact-person` | Contact | Named contact person (optional) |
| `form-endpoint` | Contact | Form destination (both not-connected notices) |
| `privacy-updated` | Privacy | Last-updated date |
| `privacy-legal-name` | Privacy | Registered legal name |
| `privacy-information-officer` | Privacy | Information Officer and contact details (used twice) |
| `privacy-host-logs` | Privacy | Whether the host keeps server logs |
| `privacy-use` | Privacy | Any other use of enquiry information |
| `privacy-retention` | Privacy | Storage location and retention period |
| `privacy-processors` | Privacy | Service providers; the "we do not sell" statement is added only if confirmed |
| `privacy-security` | Privacy | Specific security measures |
| `footer-contact` | Footer (all pages) | Email and address to show |
| `footer-legal-name` | Footer (all pages) | Registered name for the copyright line (currently "&copy; 2026 Naires Consulting", the trading name) |

## What Naires Consulting must confirm before publishing

1. Everything in the placeholder table above.
2. The final spelling of the trading name, "Naires Consulting". It is used throughout the copy, titles, metadata and the copyright line.
3. That the supplied logo is the final approved mark. Also supply a vector master, a reversed version and the official colour values. If the colours differ, the contrast table must be checked again.
4. That the general service descriptions fairly reflect how Naires works. They describe each discipline in general terms and make no claims about Naires.
5. That 072 619 9779 is the right number and is South African (linked as `tel:+27726199779`).
6. The Privacy Policy as a whole, including that the website is operated for Naires Consulting. It is a draft, makes no compliance claim, and has its own draft banner.
7. Approval of the four supplied images. They appear to be AI-generated illustrations: the people are not identified Naires staff, and they show the Naires logo on screens and hard hats. Confirm Naires is comfortable that visitors may read them as its own team, offices and projects, and confirm usage rights.
8. Approval of image 05 (the home page hero), including usage rights and consent. It appears to be AI-generated: one person wears what looks like a yellow tape measure as a belt. The people are not identified Naires staff. The window shows a recognisable city skyline with a tall communications tower, which may lead visitors to assume where the firm is based. That location is unconfirmed, and the alt text does not name it.
9. The domain, the host and who publishes. These are needed before the canonical URL, `og:url`, a share image and `sitemap.xml` can be added.

## Before any publishing step (owner approval required)

- Remove `<meta name="robots" content="noindex, nofollow">` from every page. It was added under Gate 2 decision 9.
- Remove "Draft policy, to be confirmed." from the Privacy Policy meta description. Remove the draft banner once the policy is confirmed.
- Fill or remove every placeholder.
- Connect or remove the form.
- Configure the host to serve `404.html`.
- Check on the real host that it sets no cookies and keeps logs only as stated in the Privacy Policy.
- Keep the OFL licence files alongside the font files.

## Known limitations

- **Logo trim.** The supplied PNG has faint, almost invisible speckles (alpha 1 to 19 out of 255) far outside the artwork. Only fully transparent margins (alpha 0) were trimmed, so the master still has some empty space: the artwork fills about 80% of its width and 77% of its height. To keep the artwork legible, the logo box is 80 px high on desktop (artwork about 61 px), 64 px on mobile (about 49 px) and 112 px in the footer. QA #5 is with the owner for a decision.
- **Favicons.** They are downscaled from a raster image, so the curves are soft at 32 px; a vector master would fix this. `favicon.ico` and the 48, 192 and 512 px icons with a web manifest are still to be produced before Gate 4 (QA #7).
- **Mobile menu.** It opens with a 200 ms animation and closes instantly; the spec suggested 150 ms for closing. QA accepted this (#13).
- **Testing.** Only headless Microsoft Edge (Chromium) has been used, at 320, 375, 768 and 1366 px, with and without JavaScript. Firefox, Safari, real phones and screen readers are still to be tested before Gate 4.

## Changes from site-v01 (QA report site-v01, 2026-12-05)

| QA # | Change |
|---|---|
| 1 | Privacy "Storage and retention": the retention commitment is replaced with neutral wording. The `privacy-retention` placeholder is kept. |
| 2 | OFL licence texts are now in `assets/fonts/`, and both READMEs list them. |
| 3 | Privacy: "If you phone us, we may receive your phone number..." |
| 4 | Privacy: "This website is operated for Naires Consulting..." and "This policy will be updated if this changes." |
| 6 | New footer logo images (112 px at 1x, 224 px at 2x) from the v02 derivation script, so the footer logo is no longer upscaled. |
| 8 | The unused master logo is no longer in the site folder (moved by the Ops Lead). |
| 9 | The footer "Pages" heading is visually hidden but still read by screen readers. |
| 10 | The footer phone number is underlined and in the darker teal used for text links. |
| 11 | Privacy contents links are at least 44 px high. |
| 12 | A print rule makes content not yet revealed on screen print normally. |
| 14 | The error summary updates as fields are fixed and hides when nothing is left. |
| 15 | The dormant success message uses a separate `role="status"` region and includes the response-time placeholder. |
| 16 | This "Pages and features" section was added. The confirmation list now includes the trading-name spelling and the final logo. |
| 17 | The CSS font comment is corrected. |
| 21 | `matchMedia` is guarded in `main.js`. |

## Changes from site-v02 (QA report site-v02, 2026-12-05)

| QA # | Change | Files |
|---|---|---|
| 25 | Error summary is no longer a live region (`role="group"` instead of `role="alert"`); it is announced when it takes focus on submit. After a failed submit it is rebuilt only when the set of errors changes, so typing does not re-announce it. | `contact.html`, `assets/js/main.js` |
| 23 | Version labels in file headers updated to site-v03. | `assets/css/styles.css`, `assets/js/main.js` |
| 24 | Footer page links pulled up by half the touch-target difference so "Home" lines up with the "Contact" heading at 1024 px and above (measured equal in the browser). | `assets/css/styles.css` |

## Changes from site-v03 (owner instruction, 2026-12-05)

| Change | Files |
|---|---|
| Four owner-supplied photos added as responsive WebP files (crop and downscale only). | `assets/img/photos/` (12 files), `04-WORKING-FILES/2026-12-05_image-derivation_v01.py` |
| Home hero: line graphic replaced by image 02 as a band below the hero text; panoramic crop from 1024 px, taller crop below that; the baked-in logo panel is cropped out. Hero text widened to 9 columns on desktop. | `index.html`, `assets/css/styles.css` |
| Home About teaser: image 04 beside the text on desktop, below it on smaller screens. | `index.html`, `assets/css/styles.css` |
| About: image 01 after the introduction. | `about.html`, `assets/css/styles.css` |
| Services: image 03 under the page header, before section 01. | `services.html`, `assets/css/styles.css` |
| Alt text added for each photo. No captions or other new copy. | `index.html`, `about.html`, `services.html` |
| Naires-must-confirm list: image approval and usage rights added (item 7). | `README.md` |
| Version labels updated to site-v04. | `assets/css/styles.css`, `assets/js/main.js`, `assets/fonts/README.md`, `README.md` |

## Changes from site-v04 (QA report site-v04 and owner decision, 2026-12-07)

| Item | Change | Files |
|---|---|---|
| QA #27 (owner decision: "Keep, drop About image") | About photo removed, with its three derivatives. Home and Services photos kept; Naires approval of all images remains a Gate 4 precondition (confirmation item 7). | `about.html`, `assets/img/photos/` |
| QA #27 (optional) | Hero and Services alt text state which hard hats carry the Naires Consulting logo, matching what sighted visitors see. | `index.html`, `services.html` |
| QA #30 | Added `home-team-discussion-1600.webp` (straight LANCZOS downscale of the uncropped source) to the teaser `srcset` for sharp 2x desktops. | `index.html`, `assets/img/photos/` |
| QA #29 | Accepted: the hero photo band places the services overview below the fold at 1366 x 768. | — |
| Labels | Version labels updated to site-v05. | `assets/css/styles.css`, `assets/js/main.js`, `assets/fonts/README.md`, `README.md` |

**Image 05 (site-v06):**
- It is made by `04-WORKING-FILES/2026-12-07_image-derivation_v02.py`, which writes only into `site-v06/assets/img/photos/`. The script only crops and downscales (LANCZOS, WebP quality 78).
- The source has a navy gradient on its left third. The page adds a CSS navy overlay: 78% opacity under the text column, fading to clear further right.
- With that overlay, white hero text keeps at least 4.5:1 contrast. Measured in headless Microsoft Edge on 2026-12-07: the page was rendered once with the hero text hidden (background only) and once with the text boxes filled in a marker colour; the brightest background pixel under any text box gave the worst case. Lowest white-text contrast: 8.30:1 at 1024 px, 8.86:1 at 1366 px, 8.88:1 at 1600 px. The teal-light accent ("for mining companies"): 7.24:1, 7.52:1 and 7.19:1. The measurement covers the H1, supporting line and call block text; the "See our services" button has its own solid background (navy on teal-light, 8.28:1).

**Reproducing the photos:** site-v05 photos = the output of `04-WORKING-FILES/2026-12-05_image-derivation_v01.py` (which targeted site-v04) with the changes in `04-WORKING-FILES/2026-12-07_site-v05-changes_v01.py` applied (About files removed, teaser 1600 px file added). Re-running the v01 script alone does not reproduce site-v05. **site-v06** photos are the site-v05 files (copied with the site) plus the four image 05 files from `04-WORKING-FILES/2026-12-07_image-derivation_v02.py`.

## Changes from site-v05 (owner instruction, 2026-12-07)

**Brief:** `03-STRATEGY/2026-12-07_redesign-brief_reference-layout_v01.md`. Only the reference's layout patterns are used. No statistics, ratings, names, emails, social links, stars, check marks or emoji-style glyphs were added.

| Change | Files |
|---|---|
| New hero image 05, as a full-frame version and a crop focused on the people (crop and downscale only). | `assets/img/photos/hero-office-city-*.webp` (4 files), `04-WORKING-FILES/2026-12-07_image-derivation_v02.py` |
| Navy utility bar on every page with "Consulting for mining companies" and the phone number (`tel:` link). The tagline is hidden below 400 px. | all six pages, `assets/css/styles.css` |
| Pill buttons everywhere, plus a new teal-light "accent" button with navy text (8.28:1). | `assets/css/styles.css` |
| **Home hero:** full-bleed image 05 under a navy overlay. It carries the approved H1 with "for mining companies." in teal-light, the supporting line, a "See our services" button and a "Call us" block (teal icon circle, label and number in one `tel:` link). The hero eyebrow was dropped because the same text now sits in the utility bar. Below 1024 px: navy text block, then the people crop. | `index.html`, `assets/css/styles.css` |
| **Home services:** "What we do" chip, with the approved sentence "We work with mining companies across three disciplines." as the H2. Three cards (white, teal tint, navy) with the approved summaries and links, 12 px corners. | `index.html`, `assets/css/styles.css` |
| **Home About:** collage of image 02 (large), a "Three services" card with the service names as chips, and image 04. Beside it: "About" chip, the approved heading and copy, an "About Naires Consulting" button and a "Call us" block. | `index.html`, `assets/css/styles.css` |
| Compact navy page headers on About, Services, Contact and Privacy. The Privacy page header now holds only the H1; the draft banner and the policy follow below it. | `privacy-policy.html`, `assets/css/styles.css` |
| Rounded photos and enquiry panel (12 px). | `assets/css/styles.css` |
| Naires-must-confirm list: item 8 added (image 05 approval, rights and consent; possible location implied by the skyline). | `README.md` |
| Version labels updated to site-v06. | `assets/css/styles.css`, `assets/js/main.js`, `assets/fonts/README.md`, `README.md` |

**Unchanged:** all approved copy, placeholders, form behaviour, `noindex`, the footer credit, `tel:` links, focus styles, 44 px targets, reduced motion and the no-JavaScript fallback.
