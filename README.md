# Naires Consulting website: site-v03 (development build)

**Status:** Development build for QA re-review (Gate 3). It has not been approved for delivery or publishing (Gate 4). Do not deploy.

**Built:** 2026-12-05 by the Web Developer (LM Media Solutions), from the Gate 2 approved documents (Direction A and all 13 recommended defaults):
- `03-STRATEGY/2026-12-05_positioning-and-creative-direction_v01.md`
- `03-STRATEGY/2026-12-05_sitemap-and-ui-specification_v01.md`
- `04-WORKING-FILES/2026-12-05_content-outline-and-copy-deck_v01.md` (all visible copy)

**v03 changes:** fixes from `05-QA/2026-12-05_qa-report_site-v02_v01.md`; v02 changes from `05-QA/2026-12-05_qa-report_site-v01_v01.md`. See the change tables at the end.

**Stack:**
- Static HTML, one CSS file and one small vanilla JavaScript file.
- No build step, no frameworks, no cookies and no storage.
- No requests to any other website (no CDN, Google Fonts, analytics, maps or reCAPTCHA).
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
| Home (`index.html`) | Hero with the three-service H1; services overview 01/02/03; About teaser; contact band | No block placeholders (facts only). Phone call is the primary action. Each service links to its section on the Services page. Hero entrance animation finishes in under 800 ms. |
| About (`about.html`) | Introduction; "What we do" links; "Our background" (4 placeholders); "Company details" for procurement (4 placeholder rows); contact band | Placeholders are grouped so they are easy to find and fill. |
| Services (`services.html`) | Jump links; three anchored sections (`#project-management`, `#engineering`, `#organisational-change-management`); contact band | Each section has a general overview, a "Typical scope" placeholder, a call button and an enquiry link. Each section can later become its own page without a redesign. |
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
site-v03/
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
  assets/fonts/*.woff2                              Manrope 600/700, Source Sans 3 400/400 italic/600
  assets/fonts/OFL-manrope.txt                      SIL Open Font Licence 1.1, Manrope
  assets/fonts/OFL-source-sans-3.txt                SIL Open Font Licence 1.1, Source Sans 3
  assets/fonts/README.md                            font sources, file list and licence notes
```

**Logo source files:**
- The trimmed master logo (1587 x 876) is not part of the site. It is kept at `04-WORKING-FILES/brand/2026-12-05_logo-trimmed-master_v01.png`.
- `04-WORKING-FILES/2026-12-05_logo-derivation_v02.py` makes the display copies and favicons. It first checks that the master is still an exact transparent-margin crop of the working copy, and it never changes either file.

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
7. The domain, the host and who publishes. These are needed before the canonical URL, `og:url`, a share image and `sitemap.xml` can be added.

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
