# Portfolio project allocation and contribution sources

Reviewed 19 October 2026. The two portfolio selections do not share projects.

## FrameBreed: traditional CGI and VFX

- **New Balance / Gator Run**: existing project details and crew credits retained. Robert is publicly credited in Technical Direction. [Studio post](https://www.instagram.com/framebreedstudio/reel/DUAxPJRDDQg/) and [official project](https://www.framebreed.com/work/gato-run).
- **RAYE / Click Clack Symphony**: existing local Digital Stage archive supplied the 3D sequence and making-of. Presented under FrameBreed at Robert's explicit request. Published music-video credits name Robert and Cosmin Moldovan in VFX Supervision. [Published credits](https://popnable.com/uk/songs/1389196-raye-click-clack-symphony), [production partner](https://www.farmlocations.co.uk/work/raye-click-clack-symphony-2026/).
- **Mentos / Mammoth**: Robert confirmed this is the intended Mentos project. Technical Direction credit and @anghel.w tag are in the [studio's making-of post](https://www.instagram.com/framebreedstudio/reel/DaSd3sBsFHw/). The dolphin campaign is excluded because its published crew list does not name Robert.
- **Croco**: Robert is tagged in Technical Direction in the [studio post](https://www.instagram.com/framebreedstudio/reel/DYjb4q0MpKC/). Video imported from that public making-of post.
- **IG / Fat Cats**: Robert directly confirmed overall direction for the FrameBreed contribution. Broader campaign direction belongs to Josh Cohen; agency Otherway and production Eyeline are credited separately. [Campaign and film source](https://marcommnews.com/otherway-cuts-through-the-noise-of-modern-investing-with-new-ig-campaign/), [agency announcement](https://www.linkedin.com/posts/otherway_the-investors-champion-very-proud-to-launch-activity-7432047211296976896-LBii).
- **MacuShield / Planeta Solaria**: Robert directly confirmed rigging, previs and limited rendering support. [Official project and public film](https://www.framebreed.com/work/macushield---2025-campaign). Do not invent a broader directing or producer role for Robert.
- **Salt Bank / Christmas**: published FrameBreed company updates name Robert in Technical Direction alongside Cristian Afteni and Ciprian Dumitru in the campaign directed by Hypno. [Studio updates](https://www.linkedin.com/company/framebreed/). Video is from [the 2025 studio project](https://www.framebreed.com/work/salt-xmax). The older 2024 Janis Nords campaign has a different team and is not used. The studio website's descriptive credits appear inconsistent between editions; use the published team update for Robert's role.

IG and MacuShield personal contributions are first-party confirmations by Robert, not claims inferred from a missing public tag.

## Digital Stage: AI and hybrid production

Virgin Media, eMAG Wallet, S.Pellegrino, Nutline, Heineken, Hidrofugal and Kaufland remain in the selection. House of Errors was moved into this selection at Robert's explicit request, retaining its detailed split between AI transition work and SS25 lighting/render work. Existing production partners and crew credits are preserved; portfolio grouping does not replace historical production credits.

## Media handling

Films are served from local public assets. Public Instagram clips were imported with audio and are identified as studio breakdowns where applicable. Temporary signed CDN addresses are not used as production URLs. Video frames supply the new project previews. Existing Digital Stage logo fixes and English-first language behavior are preserved.

## Brand assets and career dates

Official assets added 19 October 2026: Mentos wordmark extracted unchanged from the [Mentos homepage](https://www.mentos.com.mx/), [Croco logo](https://croco.ro/wp-content/uploads/2018/09/logo1.png), [IG website logo](https://www.ig.com/uk), [MacuShield logo](https://macushield.ro/wp-content/uploads/2021/07/logo-Macu.png), and [Salt Bank logo](https://salt.bank/themes/ideabank/assets/logos/salt.svg). The Salt source is an SVG symbol; a use element makes that symbol render as a standalone image. Brand colours are retained where monochrome filtering would obscure the mark.

Career timeline uses Mar 2024 to present for the overall FrameBreed engagement and Aug 2025 to present for Digital Stage. FrameBreed's detailed progression remains 3D Generalist until Nov 2025, then Technical Director. Dates explicitly confirmed by Robert.


### Refined monochrome logos
- MacuShield: original vector wordmark extracted from public product leaflet https://media.bebetei.ro/gallery/7087/macushield-gold-90-capsule-macu-vision-2608.pdf, page 1, UK header. Original letter outlines retained, recoloured white.
- Croco: higher-resolution original https://croco.ro/wp-content/uploads/2015/07/logo1.png. White lettering and oval selected with a soft SVG luminance mask, preserving antialiasing.

### Croco thumbnail and compact lockup — 19 October 2026

Replaced the tightly cropped character close-up with the baking conveyor shot at 3.8 seconds of the existing film. Both project-card variants and the film poster share the new local still. The white logo uses the existing official-source lettering and oval, cropped to the main wordmark without the small biscuit tagline. Increased its card size slightly, added restrained contrast behind it, and removed the inherited directory-image zoom for this project. Source film, credits and role copy are unchanged. Build/TypeScript, image decoding, 320–1440px framing, slider keyboard navigation and nested film open/close checked; desktop/mobile screenshots inspected.

### Croco clean vector lettering — 20 October 2026

The filtered raster lockup lost letter detail at small constellation sizes. Replaced the active mark with a standalone SVG containing smooth letter paths, traced from the five original white letter fills in the official-site source (`croco-original-369.png`). The original oval and biscuit tagline are excluded from this compact wordmark; there is no embedded bitmap or colour-selection filter. The plain Croco lettering form is also visible in the public [2012 trademark bulletin](https://osim.ro/wp-content/uploads/Publicatii-OSIM/BOPI-Marci/2012/bopi8_sp32_09august2012.pdf). The [public product leaflet](https://mediterranean-bc.com/catalogos/croco.pdf) was inspected as a brand reference but its main logo is raster, so it was not described as an original vector source.

Adjusted optical sizing for the small floating tile and gallery cards. The same SVG is used by the logo ribbon, cards and detail header. Build/TypeScript and diff checks pass. Rendering/decoding checked at 320/390/768/1440px, with visual inspection of both hero sizes, the directory card and light-background project header; no runtime errors.

## doodl. — 13 December 2026

Added after SPETA in the renamed Apps developed by me / Aplicații dezvoltate de mine section. Source: owner-supplied `doodl - documentatie de proiect.pdf`, dated 13 December 2026, pages 1–8. Roles: concept, product, UI/UX and full-stack development. Public copy summarizes the daily drawing prompt, 30-minute drawing window, post-to-unlock friends, stroke replay, collaborative drawing and games. Credit retained: a Digital Stage project.

Status is explicitly preparing for launch, with planned App Store and Google Play release; no live store listing, approval or published download is implied. iOS, Android and web are listed as target platforms. Demo screenshots are labelled as demo imagery, not independent evidence that the full production backend was tested.

Two screenshot composites are extracted intact from page 2 and encoded as 1600px WebP images under `public/side-projects/doodl/`; the original PDF and internal architecture/algorithms are not published. No Claude/private client demo link is published. The listed presentation hostname could not be resolved during this session, so no unverified website link or store badge is displayed.

Validation: production build and TypeScript pass. Sixteen responsive gallery states (EN/RO, two previews, 320/390/768/1440px) pass without page/text overflow, duplicate IDs or runtime errors. Both previews decode at 1600px; keyboard selection and opening the full-size image work. The native mobile preview viewport scrolls using the keyboard and resets to its start when switching previews. SPETA remains immediately before doodl. in the document order.

## Digital Stage selection refresh — 14 December 2026

Compared the public `https://digitalstage.ro/` project dataset (`glass.js?v=20261214b`) with the existing portfolio and the authorized chat **Creează site portofoliu AI**. The public dataset is byte-identical to the local Digital Stage source snapshot used for media import; that source project was read only.

Added five distinct projects, preserving the studio’s current ordering and descriptions:

- [Kaufland — Mother & Child](https://digitalstage.ro/kaufland-mamica): Full AI, 2026, 30-second film in TV 16:9 and social 9:16. Workflow/year and first-position selection were explicitly confirmed in the source chat.
- [OAK — Sofa & Table](https://digitalstage.ro/oak): Hybrid, 2026, two 20-second films; filmed set, background replacement and VFX. Uses the selected tree thumbnail and supplied Oak Furnitureland logo.
- [Croco — Christmas](https://digitalstage.ro/croco-christmas): Film, 2026, 30 seconds; title and neutral film classification follow the latest published copy. This is separate from the existing FrameBreed Baking Crocodile project. Uses the approved clean Croco wordmark.
- [Old Spice — Gifting](https://digitalstage.ro/old-spice): Hybrid, 2026, 20-second TVC plus its making-of. Uses the published custom thumbnail and original transparent brand mark.
- [eMAG Crazy Days — Ada WWE](https://digitalstage.ro/emag-crazy-days): Hybrid, 2026, 12-second final film plus original before-postproduction clip. The existing viewer presents those as individually selectable media, consistent with the older Wallet entry.

Refreshed [Nutline](https://digitalstage.ro/nutline) to seasonal films / Christmas, 2026: adds Christmas 1:1 and 4:5, the published Christmas thumbnail and updated bilingual scope. Football, Summer and Back to School remain. Four films are represented by five media variants.

The existing eight projects and their personal role/crew details are preserved, including the owner-curated House of Errors entry. The five new project entries use the established Producer / team-coordination role; no additional directors, agencies or unconfirmed specialist contributions are invented. The selection now contains thirteen projects.

Imported only referenced public media/brand assets (28 source files), not the Digital Stage website code. The three largest new clips have H.264/AAC delivery copies with faststart and unchanged dimensions/content; originals remain in the read-only Digital Stage source. Added responsive WebP candidates incrementally, preserving previously generated immutable asset bytes. Logo ribbon now de-duplicates shared brand assets across campaigns and requests candidates appropriate to its small slots.

Validation: build and TypeScript pass; 48 responsive project states across EN/RO at 320/390/768/1440px pass, plus eight post-fix Kaufland states. Fourteen videos play and seek, including both portrait formats and existing Nutline clips. All 43 gallery/ribbon images decode; 17 unique ribbon logos; no final failed requests, duplicate image entries or runtime errors. Six dialog focus/restore checks pass. FrameBreed Croco and Digital Stage House of Errors remain. Measurements are in `digitalstage-update-2026-12-14.json`.


## Compact case study layout — 14 December 2026

Reduced case-study heading sizes, outer spacing, task-card padding and credit-grid gaps. Context/facts and personal contribution sit side by side from 1000px, stacking on narrower screens. Logos in the light project-detail layer use a charcoal filter; gallery and ribbon logos retain their existing treatment. All project copy, media and credits remain intact. Outcome is an ordinary content block rather than a nested complementary landmark.

Validation: production build/TypeScript pass; 200 responsive layout states, 80 axe accessibility states and keyboard/nested-viewer/navigation checks for all 20 projects pass. No runtime errors or residual inert background. Detailed results in `project-layout-2026-12-14.json`.


## Project card alignment — 15 December 2026

Summary panels now stretch to equal row height. Shared 16px desktop / 12px mobile column spacing aligns summary, media, credits and previous/next navigation. Credits use two equal columns with equal row heights; section headings and unpaired final credits occupy the full row. On mobile credits stack, with no empty column. Task lists use the full row for an unpaired final task. Cards grow with their content; no fixed text height or clipping. Existing project content and focus behavior are preserved.

Validation: 200 responsive layout states, including measured summary-height equality and complete credit-row geometry, 80 axe states and keyboard/media/navigation checks for all 20 projects pass. Desktop top/bottom and mobile bottom screenshots reviewed. Production build and TypeScript pass. Build security notification resolved with Next 16.4.2 → 16.4.6 patch update; package audit reports zero vulnerabilities. Results: `project-alignment-2026-12-15.json`.


## Language selector alignment — 15 December 2026

Resolved a 40px container with 44px children, which clipped the selected segment and focus outline. Selector is now 50px high with 3px insets and two equal 44px targets. Header shell grows to accommodate it; mobile menu uses the same dimensions. Focus uses an inset outline, preserving visible keyboard feedback. Removed the conflicting late minimum-size override.

Validation: production build/TypeScript pass. EN/RO at 320/390/700/768/1024/1440px: equal button dimensions, centered labels, contained targets, keyboard focus, language switching and mobile menu dismissal pass. Four full-page axe states pass; no horizontal overflow or runtime errors. Desktop and mobile menu screenshots reviewed.


## CV refresh — 17 December 2026

English PDF is the exact user attachment `Robert_Anghel_CV_EN (4).pdf`, SHA-256 prefix `50711788b4c6`. Romanian PDF is the corresponding latest consulting edition from `CV_Consultanta_2026-12-14/Robert_Anghel_CV_RO.pdf`, SHA-256 prefix `7f484e258b4f`. Source documents are preserved unmodified. Both PDFs contain two pages; removed the outdated one-page description from EN/RO website copy. Refreshed first-page PNG previews and four responsive WebP candidates with new immutable filenames; existing optimized assets remain intact. Updated PDF/preview query versions and homepage sitemap date.

Validation: all four source PDF pages rendered and reviewed. Production build/TypeScript pass. Both download buttons deliver files byte-for-byte identical to their selected sources, with correct PDF content type and names. Preview/open/download URLs agree. EN desktop and RO mobile previews decode, use refreshed responsive images, and show no horizontal overflow or runtime errors.
