# How fitness apps source exercise media

**Research date: 2026-11-26.** Vendor prices and license terms can change. Recheck the linked terms before buying or publishing assets.

## Summary

A fitness app can source exercise demonstrations by buying a ready-made library, licensing individual media, filming coaches or performers, commissioning 2D or 3D animation, or accepting submissions from coaches and users. Stock media and generative AI can fill supporting roles, but neither gives a dependable library of accurate, consistent exercise instructions by itself.

For a new app, first decide which movements need demonstrations and how much control the product needs over gender representation, angles, equipment, form cues, and updates. Then compare a small licensed library against filming the highest-priority movements. Keep the media provider-independent in the app and record rights for each asset.

## Sourcing methods

| Method | What the app receives | Advantages | Tradeoffs | Good fit |
|---|---|---|---|---|
| Downloadable exercise dataset | Exercise records plus GIFs, images, or clips | Fast to integrate; predictable one-time cost; can self-host | Fixed catalog and visual style; content may lack updates or demographic variety | An MVP with a standard set of movements |
| Exercise-media API | Catalog and media fetched from a vendor | Catalog may change without a new shoot; metadata and media arrive together | Ongoing fees, request limits, vendor dependency, and caching rules | A product that needs a broad catalog and can depend on a service |
| Per-asset licensing | Selected illustrations, GIFs, or videos | Choose only required movements; can fill gaps in a larger library | Per-item cost; coverage and consistency vary | Special exercises or a targeted catalog |
| In-house or commissioned filming | Coach or performer demonstrations | Control over form, camera, set, wardrobe, coaching cues, and representation | Production, editing, releases, and reshoots take time and money | A distinctive coaching experience or precise instruction |
| 2D or 3D animation | Illustrated sequences, rigs, or rendered clips | Consistent framing; no live performer required; can show anatomy or movement paths | Animator time; quality depends on review by a qualified coach | Anatomy overlays, simplified movement cues, or interactive models |
| Coach or user submissions | Uploaded demonstrations | Can grow with a coaching or community product | Rights, moderation, technical consistency, and safety review | A product where user content is part of the experience |
| Generative media | Synthesized images or video | Fast concept art and low-cost drafts | Outputs can contain movement errors; repeatable form and identity are difficult to guarantee | Backgrounds, mood boards, and non-instructional art |

These are production options, not claims about the private workflows of named apps. Companies rarely disclose the source and rights history for each exercise asset. Treat conclusions based only on a product's visual style as inference, not confirmation.

## Examples of catalog sources

### Downloadable libraries

[ExerciseDB's current pricing page](https://exercisedb.io/pricing) lists 1,394 structured exercises, downloadable data and GIFs, self-hosting, and one-time packages priced at $199 and $599. Its [terms](https://exercisedb.io/terms) say the license is for using the data and GIFs in a product, and prohibit redistribution of the raw library or GIFs as a standalone package. Its FAQ says the visuals are generally male-only and that future updates are not included. Check the actual sample files and full license before purchase. These are vendor statements, not an independent audit of the media or rights chain.

[Gymvisual](https://gymvisual.com/) sells exercise illustrations, animated GIFs, and videos. Its [license](https://gymvisual.com/content/9-license) expressly lists use in Android and iOS apps and describes the paid license as worldwide and perpetual. The same terms prohibit redistribution, standalone resale, and using the media to train or generate content with AI. Check that the selected license covers the planned in-app use, especially if users can export or download the original files.

### APIs

[Wrkout](https://wrkout.xyz/) advertises a REST API with exercise data, images, and videos. Its published plans currently distinguish non-commercial image access from commercial plans, set monthly request limits, and require attribution. Its highest displayed tiers include unwatermarked images and videos. Confirm which plan grants commercial video use and whether caching is allowed before integrating it. API access does not automatically grant rights to retain or redistribute media outside the vendor's terms.

### Open and community-maintained sources

[wger](https://github.com/wger-project/wger) is an open-source fitness application with exercise data and community-contributed media. Its repository separates the software license from exercise content, which it describes as Creative Commons with terms attached to individual entries. Review the license and attribution for each item you copy. Do not assume that the application's software license covers every image or exercise record.

The [free-exercise-db repository](https://github.com/yuhonas/free-exercise-db) includes exercise JSON and image files. Its [Unlicense file](https://github.com/yuhonas/free-exercise-db/blob/main/LICENSE.md) is present in the repository, but the README does not document a clear license and provenance for every image. A repository-level license alone does not resolve whether every contributed image is cleared for commercial use. Treat assets with missing provenance as unusable until the rights holder and license are established.

### Stock marketplaces

Stock media can support marketing, onboarding, and general gym atmosphere. It is a weaker source for canonical exercise instruction because the app may need an exact movement, equipment setup, angle, and coaching context.

Read the license for the exact asset and intended distribution. For example, [Adobe Stock's license summary](https://stock.adobe.com/license-terms) limits a Standard license to 500,000 copies or views in specified uses and bars distributing the stand-alone file. The [Envato Elements license](https://help.elements.envato.com/hc/en-us/articles/360000628966-Envato-Elements-License) is project-based and restricts redistribution and on-demand services. [Pexels](https://www.pexels.com/license/) permits use in apps but prohibits implying endorsement by people or brands shown and prohibits redistribution as a stock library. Marketplace availability does not establish that a depicted person endorsed the app or that every use is covered.

## Creating original demonstrations

### Filming

Filming gives the product the most direct control over the coach, body representation, equipment, camera, pace, and spoken cues. A repeatable production brief should define the exercise name, start and end positions, camera views, equipment, wardrobe, lighting, clip length, looping rules, and review criteria.

Before recording, agree on a written release that covers the planned commercial app use, media formats, edits, territories, duration, promotion, and any paid advertising. Keep music out of short demonstrations unless the production has the required rights. Have a qualified coach review movement and cues before release. Production cost depends on location, crew, performer, editing, reshoots, and the number of clips captured in a session; any per-exercise estimate should be built from a local quote rather than copied from a generic industry figure.

### 2D, 3D, and motion capture

2D illustration and frame-based animation work for simple movement loops. A 3D rig can support alternate angles or anatomy overlays, but the model and animation still need review for realistic joint ranges and equipment interaction. Motion capture records a performer's movement; cleanup and coaching review remain necessary.

Tools such as [Rokoko Studio](https://www.rokoko.com/pricing) provide motion capture recording and FBX export, including a free software tier at the time of research. This is a tool price, not a cost estimate for producing a finished exercise library. Budget separately for performers, capture hardware, cleanup, rigging, rendering, and review.

### Interface animations

Lottie, dotLottie, and Rive are formats and runtimes for interface graphics. They can animate a timer, a progress indicator, a muscle highlight, or a simple cue. They are not turnkey exercise catalogs. [dotLottie](https://dotlottie.io/) packages animations and shared assets in a compressed container; [Rive](https://rive.app/pricing) provides interactive graphics and runtimes. Choose these when the visual is designed as interface motion, not when you need realistic human form.

## AI-generated media

Video generation prices are low enough for drafts, but price does not establish instructional accuracy. As of this research, [Google's Gemini API pricing](https://ai.google.dev/gemini-api/docs/pricing) lists Veo 3.1 video at $0.05 to $0.60 per second depending on model and resolution. [Runway's Gen-4.5 documentation](https://help.runwayml.com/hc/en-us/articles/46974685288467-Creating-with-Gen-4-5) lists 12 credits per second, while plan pages determine the effective subscription cost per credit. Prices differ by product and plan, so a per-clip estimate must state the specific service and billing basis.

Generated clips should not be presented as correct exercise instruction without human review. Review the full movement, not just a representative frame: check joint paths, balance, equipment contact, range of motion, and whether the movement remains consistent across repetitions. This is a practical quality-control recommendation. The sources reviewed here do not establish that generated exercise videos meet a biomechanics or coaching standard.

## Media format choices

| Format | Useful for | Main tradeoff |
|---|---|---|
| GIF | Short looping demos with broad compatibility | Large files and limited color compared with modern video |
| MP4 or another supported video codec | Live-action demonstrations and longer clips | Requires video playback and poster-image handling |
| WebP or AVIF still | Exercise thumbnails or a single pose | Does not show movement |
| Sprite sheet | Frame-by-frame scrub or a simple loop | Requires custom frame selection and can use substantial memory |
| Lottie or dotLottie | Vector interface motion and simple diagrams | Not suited to realistic filmed movement |
| Rive | Interactive vector graphics and interface state changes | Requires its runtime and authored Rive files |
| GLB or another 3D asset format | Interactive models or alternate camera angles | Requires rendering support and careful optimization |

There is no universal file-size figure for these formats. Resolution, duration, frame rate, color, compression, and animation complexity determine size. Encode representative clips and measure them on the target devices before choosing storage and delivery limits.

## Rights and operations checklist

For each asset, keep a record of:

- A stable asset ID and the exercise record it belongs to.
- The source, creator, acquisition date, and original file hash.
- The license or written permission, order or contract ID, and a saved copy of the terms that applied at acquisition.
- The allowed use, territory, duration, attribution, modification rules, and any audience or copy limits.
- Model and property release records where relevant.
- Whether the asset can be cached offline, included in app bundles, shown in ads, or exported by users.
- Review status for exercise accuracy, accessibility, representation, and captioning.

Store media behind app-level exercise IDs rather than exposing vendor filenames or APIs throughout the app. Keep a manifest that can map an exercise ID to a provider asset and version. This makes it possible to replace, update, or remove an asset without changing exercise records or application screens.

Before choosing a provider, test the purchase or license against the actual product behavior. Ask whether the license covers app distribution, offline copies, CDN hosting, updates, derivative edits, user exports, and use after subscription cancellation. Ask the vendor when the published terms do not answer a material question. For high-value or ambiguous rights, get legal review.

## A practical selection process

1. Make a list of the movements the first product version needs. Add equipment, intended audience, and required camera views.
2. Review sample assets for movement accuracy, visual consistency, representation, and resolution.
3. Compare the total cost and rights for a library against a small filming pilot. Include editing, releases, hosting, and future updates.
4. Buy or commission a small batch first. Test it in the actual app on target devices and networks.
5. Record the license and provenance at asset level before launch. Keep the original files and the terms that applied when acquired.
6. Expand the library only after users and coaches confirm that the media helps them understand the movement.

## Source notes

Primary sources are linked beside the claims they support. Vendor pages document the vendor's own catalog, prices, and terms; they do not independently verify rights ownership, exercise accuracy, or competitor practices. Price figures are snapshots as of the research date. No reliable public disclosure was found in the sources reviewed that establishes how specific large fitness apps source every exercise demonstration.
