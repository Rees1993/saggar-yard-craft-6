# Public accessibility sweep · 25 November 2026

Target WCAG 2.2 AA and axe accessibility best practices. Scan all 46 seeded public pages at 390 px and 1440 px. The inventory includes empty search. Add results, no results, paginated results, and a 404 for 50 routes and states per renderer. Check horizontal overflow at 320, 390, 640 and 1440 px. Include the separate renderer selection landing page. Check the anonymous built sites. [WCAG 2.2](https://www.w3.org/TR/WCAG22/) · [WAI evaluation guidance](https://www.w3.org/WAI/test-evaluate/).

## Findings to carry across renderers

| Finding | Scope | Evidence and status |
| --- | --- | --- |
| Contact confirmation live region started hidden | Shared behavior with separate Twig, Blade and React markup | Reproduced in source. The status region now exists before activation and remains in the accessibility tree. The visible toast mirrors the status. Chrome native accessibility inspection exposed the resulting status, and keyboard dismissal returned focus to Try demo. Spoken delivery still needs listening verification. |
| Liquid Light video has an audible track and no timed captions or audio-described version | Shared video, reproduced in Twig, Blade, Inertia and TanStack Start by the first scan | The source has a 218-second audio track. The browser reports the missing caption track for manual review. Prepare timed captions for relevant audio and an audio-described version of the visual demonstration. Describe the process in an adjacent text transcript too. Verify the finished adaptations against the source. |
| Image alternatives imported from Commons can contain credit copy, unrelated metadata or clipped sentences | Shared Craft asset fields. Twig, Blade, Inertia and TanStack Start forward that value. | Reproduced in the local seed manifest. The blacksmith forge image starts with a credit request, the blacksmith hammer image says “2016”, and the textile image has a file name for its alternative. Review the assets in context and author descriptions in Craft. Keep credit in the credit field. |
| Primary button text contrast dips below 4.5:1 | Shared button styling across all four renderers | Twig reported 4.44:1 on the Mara Ellison event and 4.35:1 and 3.93:1 on the results and no-results search states. Blade reproduced the failures. The shared button templates now switch directly between contrast-checked colors. |
| Breadcrumbs and entry copy fade through low contrast during the entrance | Reproduced on four Blade pages. Shared animation used by entry, listing, search and credits headers. | On Made in the Potteries, axe measured 3.73:1 on the breadcrumbs and supporting copy during the fade. The shared entrance now moves 8 px at the default text size over 400 ms, with text fully opaque throughout. Reduced motion disables the entrance. |
| Leaflet’s keyboard-focusable canvas has a name on a generic element | Shared map enhancement | Twig and Blade reproduced the unlabeled generic role. The native focusable canvas now sits inside its named map region as an explicitly named group. The keyboard path reaches the marker, zoom controls, attribution and directions. |
| Contact toast partially covers the focused Try demo button at 320 px | Shared implementation with separate templates | Reproduced on Twig and Blade. The initial 390 px check passed. The button remained partly visible at 320 px. Inline feedback at narrow widths protects the full focus outline. |
| Axe requests contrast review for mobile Menu and the OpenStreetMap fallback | Shared menu and visit block | The mobile selector is the decorative aria-hidden hamburger glyph. Twig’s computed ink and surface colors have 12.85:1 contrast. The other recorded targets are OpenStreetMap’s attribution and links inside its iframe. The enhanced map passed the keyboard traversal and has separate manual axe results for map labels and contrast over the tiles. |

[W3C status technique](https://www.w3.org/WAI/WCAG22/Techniques/aria/ARIA22.html) · [Glassmaking film and credits](https://commons.wikimedia.org/wiki/File:Kosta-Boda_vinglas%2C_2018.webm) · [WAI media planning](https://www.w3.org/WAI/media/av/) · [WAI image alternative decision tree](https://www.w3.org/WAI/tutorials/images/decision-tree/).

## Results

The sweep ran one renderer at a time in Chrome 158 with Playwright and axe. Each renderer included 100 page and viewport scans plus the open menu and contact confirmation. After finding the shared problems on Twig and Blade, the changes went into Inertia and TanStack Start before their full passes. Twig and Blade then repeated all flagged routes, the affected shared components, and the 404.

| Renderer | Full sweep | Follow-up |
| --- | --- | --- |
| Twig | 50 routes and states. 3 mobile contrast failures. | 22 routes and states. Zero axe violations. |
| Blade | 50 routes and states. 14 mobile contrast failures. | 22 routes and states. Zero axe violations. |
| Inertia | 50 routes and states on the updated build. Zero axe violations. | Map keyboard traversal, 320 px contact and reduced motion passed. |
| TanStack Start | 50 routes and states on the updated build. Zero axe violations. | Map keyboard traversal, 320 px contact and reduced motion passed. |
| Showcase landing | One page at desktop and mobile sizes. Zero axe violations. | All four reflow widths passed. |

All full passes and retests completed their planned route inventory without HTTP or browser errors. There was no horizontal overflow in 980 reflow checks across the original passes, retests and landing page. The keyboard journeys passed on all four renderers. In the separate narrow-screen checks, the corrected contact feedback left the focused button clear on all four, and keyboard navigation could leave the enhanced map for the directions link. The map’s generic-role warning cleared after naming the group.

All 16 desktop and mobile contact cases and 12 focused screenshot parity cases passed. The latter covered Home, Contact, Visit, Liquid Light, Search results and the Mara Ellison event. All 36 comparisons against Twig matched dimensions with zero differing pixels. The parity harness masks the third-party map canvas.

The earlier parallel attempt timed out. The serial results above were collected after restoring DDEV and pausing this project’s file sync during the local scans.

## Items left by the initial sweep

- Liquid Light needs timed captions for meaningful audio and synchronized spoken description for the glassmaking demonstrations. A text transcript would also make the material easier to review.
- Revise the flagged Craft image alternatives in context. Examples appear on Hammer & Hand, Ingrid Halvorsen’s profile, and the Common Thread journal entry.
- Confirm spoken page and status announcements with VoiceOver. The desktop check verified Chrome’s native accessibility tree and keyboard focus. It did not capture speech or rotor output.
- OpenStreetMap’s embedded attribution and the enhanced map still have contrast targets for manual review. The enhanced map’s zoom controls expose “Zoom in” and “Zoom out” alongside the visible plus and minus symbols.

## Content and map follow-up · 25 November 2026

- **Liquid Light.** The native player offers eight timed English captions for workshop sounds. The audio-described edition uses the same 3:38 visual track and mixes 22 authored narration cues with the original soundtrack. Both editions load on demand. A timestamped descriptive transcript and the original film credit appear next to the player. Caption cue timing was checked against the soundtrack and picture. A listening pass is still needed to confirm the sound cues and narration by ear. [Original film](https://commons.wikimedia.org/wiki/File:Kosta-Boda_vinglas%2C_2018.webm) · [WAI media guidance](https://www.w3.org/WAI/media/av/) · [LibriTTS-R narration voice](https://huggingface.co/rhasspy/piper-voices/blob/v1.0.0/en/en_US/libritts_r/medium/MODEL_CARD).
- **Craft image alternatives.** Reviewed all 63 seeded photos and wrote descriptions of the actual images. The seed data identifies the reviewed source by its Commons filename, and the local database update matches the saved source credit before editing an asset. Run `ddev artisan db:seed --class=ShowcaseImageAltSeeder` after restoring an older showcase database. The first local run updated 63 assets. A second run matched all 63 and made zero changes. [WAI image alternatives](https://www.w3.org/WAI/tutorials/images/decision-tree/).
- **Visit map.** Replaced the external iframe fallback with the address and a permanent directions link. The lazy map reserves its space before loading. Leaflet’s controls and attribution use opaque paper with ink text at 14.53:1 contrast. Both attribution links are visibly underlined. Keyboard traversal reaches the map controls and continues to the directions link. Axe’s remaining mounted-map review points to the decorative Leaflet mark and the plus and minus zoom symbols. The attribution text colors and the accessible control names “Zoom in” and “Zoom out” were checked. [WAI guidance on symbolic labels](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html).
- **VoiceOver.** Temporarily enabled VoiceOver in System Settings. In Chrome’s native accessibility tree, verified the updated photo descriptions, the film controls after playback started, and the disclosure that exposes the described edition. The system caption and rotor surfaces were unavailable in this session. Verification of spoken announcements remains open. Restored the original VoiceOver setting. [Apple VoiceOver rotor controls](https://support.apple.com/guide/voiceover/voiceover-rotor-mchlp2719/mac).

The follow-up ran Twig, Blade, Inertia and TanStack Start in sequence. Each covered 51 routes and states, including the new transcript, and passed its keyboard journey. Across the four full passes, one focused Twig retest, and the landing page, 430 axe scans reported zero violations and 840 reflow checks found zero horizontal overflow. The initial TanStack Start attempt hit local upstream timeouts. The replacement run completed after restarting Docker Desktop.

All 16 media and map browser cases passed. They verified both film editions could play with loaded caption tracks, the transcript had its 22 timestamps, the map reserved its space, and the directions remained available without JavaScript. All 16 contact cases and 12 focused screenshot parity cases passed as well. All 36 screenshot comparisons matched Twig pixel for pixel, with the external map canvas masked by the parity harness. Both frontend type checks and all 46 JavaScript tests passed. Pint and the targeted PHP Visit fixture passed. The full PHP suite was stopped after four minutes without reporting a result.

## Reproduce the scan

Build the frontend bundles and serve the built TanStack Start output for its pass. Substitute one renderer at a time below. Keep the JSON output for each renderer so the route inventory and targets needing review can be checked independently.

```sh
routes=$(node --input-type=module -e "import {publicRoutes} from './tests/browser/support/site.mjs'; console.log(publicRoutes().join(','))")
renderer=twig
AUDIT_RENDERERS="$renderer" AUDIT_ROUTES="$routes" AUDIT_NOT_FOUND_ROUTE=/missing-page \
  AUDIT_DESKTOP_AXE=1 AUDIT_BEST_PRACTICES=1 AUDIT_SECTIONS=accessibility,keyboard \
  AUDIT_OUTPUT="/tmp/kiln-a11y-$renderer.json" npm run audit:quality
```

Axe flags issues it can prove and returns other targets for human review. The reflow probe checks the page width at each viewport. The keyboard checks cover skip link, modal menu, search, native form validation, toast focus restoration, forced colors and reduced motion. Manual checks cover the meaning of content alternatives, focus order and visibility, assistive technology output, and states such as the open menu and the contact confirmation.

## Verification continuation · 25 November 2026

Chrome’s native accessibility tree exposed “1 result for ceramics” after an Inertia search and showed focus still on the search field. VoiceOver was enabled for the check and restored afterwards. The session did not expose the VoiceOver rotor or spoken output.

Audio extracted from the encoded Liquid Light film returned speech in all 22 narration windows in an offline recognition check. The recognition output had word substitutions. A listening pass is still needed to assess intelligibility, pronunciation and the original workshop captions.

The PHP rerun surfaced one footer parity failure. The React “Plan your visit” link still animated both its background and text colors. It now uses the shared inverse button. With reduced motion disabled, Chrome measured 5.11:1 at rest and 14.53:1 on hover, with an immediate color change, on Twig, Blade, Inertia and TanStack Start tested in sequence.

After the footer change, the targeted parity test and the complete PHP suite passed with 237 tests and 4,114 assertions. Both frontend production builds and both TypeScript checks passed.
