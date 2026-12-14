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
