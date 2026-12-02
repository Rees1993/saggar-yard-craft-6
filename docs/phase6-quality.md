# Phase 6 quality evidence

The showcase is measured locally using the same seeded home page on every renderer. These are synthetic browser observations, not real-user Core Web Vitals or a claim of WCAG conformance. No telemetry or external measurement service is installed.

## Reproduce

Use built root assets and the built headless Nitro server behind its normal `headless.*` proxy. Remove a stale `public/hot` only when the dev server is stopped. Built-mode checks inspect actual loaded resource URLs, including TanStack’s indirectly imported Vite client. The main audit, font proof and Lighthouse reject development assets or missing network evidence. Build/start commands and daemon management remain the application owner's responsibility; the audit never changes CMS data or starts servers.

```sh
node scripts/quality/audit.mjs
node scripts/quality/lighthouse.mjs
node scripts/quality/fonts.mjs
```

The script uses the installed Google Chrome through Playwright's `channel: 'chrome'`; no browser download or shared debugging session is required. On restricted macOS environments Chrome launch may require sandbox approval. It tolerates the local DDEV certificate. Dependencies are `@playwright/test` and `@axe-core/playwright`.

Optional focused recheck:

```sh
AUDIT_RENDERERS=twig AUDIT_ROUTES='/contact,/search?q=ceramics' AUDIT_SAMPLES=3 AUDIT_OUTPUT=/tmp/phase6-recheck.json node scripts/quality/audit.mjs
```

`AUDIT_TWIG_URL`, `AUDIT_BLADE_URL`, `AUDIT_INERTIA_URL`, `AUDIT_HEADLESS_URL` override origins. `AUDIT_MODE=dev` explicitly labels a diagnostic run; development results must not populate the comparison panel.

`AUDIT_SECTIONS=accessibility,keyboard` runs the browser checks without performance samples; `AUDIT_SECTIONS=performance` isolates the measurement series. Stop other browser/test/build workloads during final timing measurements. Lighthouse runs three home navigations per renderer with its own reported mobile simulated conditions and writes `docs/phase6-lighthouse.json`; full Lighthouse reports remain in the temporary directory printed by the script. Do not mix Lighthouse simulated timing with the observed Playwright series.

## Review hardening (2026-11-16)

An independent review found two reporting defects: development assets could evade the original DOM/HTML checks, and failed or focused benchmark reports could appear as a complete landing comparison. Shared loaded-resource validation now rejects Vite/React-refresh clients and missing network evidence in all three tools. Real development-server rejection and production acceptance were exercised without replacing the curated timing series. The landing accepts only successful built reports with all four renderers, complete runs, valid metadata and finite nonnegative measurements; malformed or incomplete reports hide the panel. Regression checks cover these cases.

## Conditions and interpretation

- Anonymous Chrome, 390 × 844 CSS pixels, 4× CPU slowdown, 150 ms network latency, 1.6 Mbit/s download and 0.75 Mbit/s upload.
- An unreported warm-up for each home page lets CMS transforms/application caches warm. Three subsequent runs each use a fresh browser context with browser cache disabled. OS, TLS and application caches are not flushed. Runs execute serially; local host load can affect them.
- Report median and observed min/max, never a field p75. `ttfbMs` measures request start to first response byte and excludes initial DNS/TLS. LCP and maximum session-window CLS are observed through three seconds after load; later shifts are outside the window.
- `longTaskBlockingMs` is summed long-task duration beyond 50 ms through that window. It is a local main-thread diagnostic, not Lighthouse TBT or field INP.
- HTML raw size is the decoded document body; gzip is a repeatable local gzip calculation, not proof that the server negotiated gzip. Resource Timing encoded/decoded body sizes exclude headers; cross-origin resources without Timing-Allow-Origin can report zero. They are not an on-wire page total.
- Menu open and listing navigation timings include browser automation and run without emulated network/CPU. They check usable interaction, rather than measuring INP or comparing navigation models under a real-user workload.

`docs/phase6-metrics.json` is the current reproducible report consumed by the landing comparison. All summary measurements have `{median,min,max}`. It includes individual home runs, axe violations/incomplete checks and focused keyboard/reflow outcomes so a passing headline cannot hide a failed route. The original Phase 6 results are recorded below and the latest results appear in the 20 November follow-up.

## Accessibility coverage

The default run applies axe WCAG 2 A/AA, 2.1 AA and 2.2 AA rules to home, exhibitions listing, exhibition detail, visit, populated search and contact on all four renderers, plus the completed contact demo state. Focused browser checks cover the first skip link, mobile menu activation, initial close-button focus, forward/backward Tab containment, Escape and focus restoration, keyboard search, listing navigation and reduced-motion poster behavior. Contact checks cover native invalid-field focus, keyboard completion, announcement presence, Dismiss tab order and returned focus. Native dialog boundary traversal may focus browser chrome; that is accepted when no background page control receives focus.

Each template is checked for horizontal page overflow at 390 px, 320 px and a 640 × 450 CSS-pixel viewport; the script also checks 1440 px desktop. The 640 px case models the layout viewport of a 1280 × 900 display at 200% browser zoom; it does not replace a human browser-zoom inspection. Axe `incomplete` results require human review. In this run they identify the aria-hidden menu glyph (non-text contrast cannot be evaluated by axe) and the external OpenStreetMap iframe's attribution links (map imagery prevents axe determining the background). Automated focus checks do not establish visual focus quality or screen-reader usability.

VoiceOver reading order/pronunciation, high-contrast behavior, all content alternatives, captions, and every keyboard journey remain human acceptance checks. The automated pass establishes tested conditions only.

## Measured results

Built-asset accessibility checks: 28 axe page/state scans, no violations, 72 viewport reflow checks with no overflow, and all four keyboard journeys pass, including native contact validation and demo success/dismiss. No concrete application accessibility defect was found in those checks. Independent initial Twig Lighthouse 13.6.0 mobile accessibility check scored 100; its manual checks remain open.

The root landing page is also checked separately in `docs/phase6-landing-quality.json`: mobile and desktop axe checks have no violations/incomplete results; 390/1440/640/320 px viewports have no horizontal overflow. Desktop/mobile screenshots were visually inspected for heading, card and measurement-table clipping or overlap; none was found. On the narrow table values and units wrap within their cells.

A focused manual browser check found one defect beyond axe: the global `currentColor` outline made a light-text button's keyboard focus ring exactly the same paper color as its surroundings (`rgb(246, 240, 230)`). The shared CSS now uses a dark outline with a light ring, plus the system Highlight outline in forced colors. The audit regression checks at least 3:1 contrast for the focused contact button's outline/ring against paper, and a visible outline under forced-colors emulation. Both checks pass on all four final renderer builds, along with all contact/menu/search/reduced-motion checks.

The mobile toast probe found no focus occlusion in the keyboard path on Twig/Inertia: the focused Try demo button ended at y622.875 and the toast began at y690 in a 390 × 844 viewport. The final keyboard regression also checks this separation, success announcement and Dismiss focus restoration. This probes the tested scroll state; it does not claim every possible scroll position is unobscured.

Final observed mobile-viewport home measurements below replace the initial series, which overlapped a screenshot workload. All screenshot, build and PHP test workloads had finished before the final series. Each timing is a median of three, with observed min–max in parentheses.

| Renderer | TTFB, ms | LCP, ms | CLS | HTML raw / local gzip, KiB | JS decoded body, KiB |
| --- | ---: | ---: | ---: | ---: | ---: |
| Twig | 302.6 (179.8–705.9) | 796 (660–1224) | 0.0062 | 42.1 / 10.0 | 3.8 |
| Blade | 209.5 (202.7–293.2) | 708 (688–808) | 0.0062 | 42.0 / 10.0 | 3.8 |
| Inertia | 217.6 (154.8–292.0) | 780 (712–852) | 0.0818 | 56.0 / 12.4 | 378.4 |
| Headless | 185.1 (150.1–198.9) | 728 (708–756) | 0.0818 | 48.5 / 10.6 | 378.8 |

The decoded JavaScript difference is expected between the small native interaction module and hydrated React routers; it is not a compressed transfer comparison. Initial-load observed blocking beyond 50 ms per long task has a median of 0 ms on each renderer. These TTFB values do not justify backend/framework changes: ranges overlap and localhost omits production geography, traffic and devices. This run does not establish a generally faster framework.

Original independent Lighthouse 13.6.0 mobile results, also three runs each. The current reports and historical font comparison are in `docs/phase6-lighthouse.json`:

| Renderer | Performance score, median (range) | Accessibility score, all runs | Simulated LCP median, ms | TBT median, ms | CLS median (range) |
| --- | ---: | ---: | ---: | ---: | ---: |
| Twig | 99 (99–99) | 100 | 1972.4 | 0 | 0 (0–0.0725) |
| Blade | 99 (99–99) | 100 | 1978.2 | 2 | 0 (0–0.0725) |
| Inertia | 96 (96–97) | 100 | 2602.4 | 0 | 0.0725 (0–0.0725) |
| Headless | 95 (95–97) | 100 | 2752.5 | 0 | 0.0725 (0.0725–0.0725) |

Lighthouse uses its own 412 × 823 emulated mobile viewport and simulated 4× CPU/150 ms RTT/1638.4 Kbit/s network model. Its metrics are a separate experiment from the observed 390 px series above. Scores are diagnostic summaries, not conformance or real-user pass/fail results.

The original Inertia Lighthouse series contained one CLS 0.1993 outlier. Its `layout-shifts`/`cls-culprits-insight` explicitly attributed the home H1 shift to Inter Tight loading. Following that evidence, all four heads received a native anonymous Inter Tight font preload, retaining the existing font pairing and `font-display: swap`. `docs/phase6-fonts.json` verifies one matching preload, one font request initiated by that link, a loaded/usable font face, and no preload/credentials warnings on each built renderer. The page responses are 200.

The same three-run observed and Lighthouse protocols were then repeated with all other workloads idle. Before/after summaries are retained inside both metrics JSON files:

| Renderer | Observed CLS median, before → after | Lighthouse CLS max, before → after | Lighthouse LCP median, before → after |
| --- | ---: | ---: | ---: |
| Twig | 0.0823 → 0.0062 | 0.0899 → 0.0725 | 1.981 → 1.972 s |
| Blade | 0.0823 → 0.0062 | 0.0772 → 0.0725 | 1.851 → 1.978 s |
| Inertia | 0.0818 → 0.0818 | 0.1993 → 0.0725 | 2.126 → 2.602 s |
| Headless | 0.0818 → 0.0818 | 0.0899 → 0.0725 | 2.213 → 2.753 s |

The large Inertia CLS outlier did not recur in this repeat. Layout-shift variability remains, and React simulated LCP increased; observed LCP also did not improve. This supports a partial local CLS benefit, not a universal performance improvement or a field Core Web Vitals claim. No further speculative font/design optimization was made. The remaining font/layout sensitivity and LCP tradeoff should be checked under production conditions before a broader performance conclusion.

Development diagnostics remain in `/tmp` and are excluded from the landing panel. Production user outcomes remain unmeasured; no telemetry was added.

## XIII Studios showcase quality targets

The Saggar Yard demonstrates how XIII Studios measures and improves performance and accessibility. The four Craft rendering approaches provide a consistent test case: the same content, design and journeys under each renderer.

- **Performance:** compare repeatable mobile and desktop lab runs, with individual results and their range. Prioritise slow responses and visible layout shifts. On a hosted build, measure warm requests and requests that wake the Railway service separately. For real-user data, Google's good thresholds at the 75th percentile are LCP ≤ 2.5 s, INP ≤ 200 ms and CLS ≤ 0.1. [Core Web Vitals](https://web.dev/articles/vitals).
- **Accessibility:** aim for WCAG 2.2 AA. Use automated scans alongside hands-on keyboard, screen-reader, zoom and contrast checks on the listings, search, navigation, media and contact journeys. Record unresolved manual checks with the results. [W3C evaluation guidance](https://www.w3.org/WAI/test-evaluate/).
- **Published evidence:** state the page, environment, viewport, throttle and cache conditions beside the numbers. Report score ranges and investigate recurring slow samples before attributing a difference to a renderer. Use the underlying timings and observed usability to decide what to fix.

## Follow-up audit (20 November 2026)

In a throttled 390 px Inertia trace, the main content moved up about 73 px as the full mobile links collapsed into the Menu button after hydration. That event contributed about 0.071 CLS. Inertia and TanStack Start now render a compact native disclosure before hydration. The disclosure keeps its links available without JavaScript, and remains usable if somebody focuses or opens it while hydration finishes. Its closed state and the enhanced dialog button occupy the same space in the measured viewport.

Three built-asset mobile home samples per renderer, with the protocol above, produced these observed results:

| Renderer | CLS before → after | LCP median after (range) |
| --- | ---: | ---: |
| Twig | 0.0062 → 0.0062 | 0.928 s (0.920–0.952) |
| Blade | 0.0062 → 0.0062 | 0.960 s (0.940–1.516) |
| Inertia | 0.0818 → 0.0119 | 0.912 s (0.908–1.108) |
| TanStack Start | 0.0818 → 0.0119 | 0.864 s (0.800–0.864) |

The CLS improvement repeated in all three samples of both changed renderers. Baseline and follow-up LCP ranges overlap for the changed renderers. Treat the LCP values as observations, without attributing a loading speed-up to the menu change.

Built-asset checks passed 28 axe scans, 96 reflow checks and all four keyboard journeys. The landing page with the refreshed comparison also passed mobile and desktop axe scans and four reflow checks. Two additional mobile browser checks confirmed equal header height before and after hydration and keyboard operation of the disclosure with JavaScript disabled. The audit now rejects Vite assets in accessibility-only and keyboard-only runs. A negative run on the headless development server confirmed both checks reject it.

Lighthouse mobile results after the change, three fresh navigations per renderer. All 12 accessibility scores were 100. The React renderers recorded zero simulated CLS in all six runs. Their simulated LCP still varies above 2.5 s, so the loading work remains open.

| Renderer | Performance median (range) | Simulated LCP median (range) |
| --- | ---: | ---: |
| Twig | 99 (99–99) | 2.006 s (1.973–2.079) |
| Blade | 99 (99–99) | 1.987 s (1.847–2.025) |
| Inertia | 97 (95–98) | 2.533 s (2.324–2.862) |
| TanStack Start | 97 (96–98) | 2.659 s (2.425–2.790) |

The slow initial Inertia diagnostic trace spent 2.395 s of an observed 2.621 s waiting for the first byte. In the later controlled Lighthouse series, observed first-byte times on the React traces were 216–391 ms, even when the simulated LCP exceeded 2.5 s. Preserve that distinction when investigating hosted latency, and measure a sleeping-service request separately. Screen-reader acceptance checks and real-user measurements remain open.

All 98 desktop and mobile parity cases passed across 49 routes. All 294 screenshot comparisons had matching dimensions, with zero changed pixels on desktop and at most one on mobile. Both frontend type checks and the 18 PHP report and landing tests passed. The local headless HMR daemon was restored after the production-asset runs.

## Mobile loading and motion follow-up

The hero heading settles over 400 ms with 8 px of movement. The photograph and heading stay visible as soon as they can paint. Photo links keep their 3% hover zoom only when the visitor allows motion. Reduced-motion browser checks cover both the entrance and the hover state. The shorter entrance improved the visual sequence on its own, while the first pair of Lighthouse series still exceeded the LCP target.

The hero now advertises its gutter-adjusted mobile slot width and the shared Craft image contract includes a 720 px WebP option. At the Lighthouse viewport, Chrome selects the 720 px candidate, transferring about 34 KB instead of about 51 KB for the 960 px candidate. In the first image rerun, Inertia and TanStack Start both reached medians near 2.28 s, with one sample each above 2.5 s. The next TanStack Start series varied again, including a 5.3 s observed first-byte outlier. TanStack Start now reads content and site settings in one GraphQL operation on CMS pages, saving a separate request while keeping Craft's native preview flow. Its focused rerun recorded a 2.33 s median (1.91–2.59 s).

Hands-on Chrome checks with macOS VoiceOver enabled covered the Inertia skip link and search field, preserved search focus and result text, and the TanStack Start contact demo's field labels, validation focus, confirmation text and dismiss focus. The desktop interface exposed the native accessibility tree but no verifiable VoiceOver speech or rotor output. Speech, pronunciation and announcement timing still need a listening pass. The VoiceOver setting was restored after the checks.

For the listening pass, use the rotor to locate the main landmark and homepage heading. On Inertia Search, submit `ceramics` and listen for the result count while focus stays in the search field. On the TanStack Start contact page, activate Try demo with the fields empty, then repeat with fictional details. Listen for the required field and confirmation, then use Dismiss and check that focus returns to Try demo. [VoiceOver rotor controls](https://support.apple.com/guide/voiceover/voiceover-rotor-mchlp2719/mac).

The final production-asset rerun passed 28 axe scans, 96 reflow checks and all four keyboard journeys, including reduced motion. It also passed all 10 applicable navigation browser checks. The two desktop cases for the narrow-screen disclosure were skipped by design. All 12 mobile Lighthouse accessibility scores were 100 and simulated CLS was zero in each run.

| Renderer | Observed mobile median LCP | Mobile Lighthouse simulated LCP median (range) | Lighthouse performance median |
| --- | ---: | ---: | ---: |
| Twig | 1.208 s | 1.838 s (1.704–1.887) | 100 |
| Blade | 1.220 s | 1.823 s (1.699–1.873) | 100 |
| Inertia | 1.252 s | 2.295 s (2.292–2.356) | 98 |
| TanStack Start | 0.912 s | 2.525 s (1.716–2.670) | 97 |

Inertia stayed below 2.5 s across all three Lighthouse runs. TanStack Start's final three-run median exceeded the target by 25 ms. Its median across both complete series on the same final build was 2.428 s (1.716–2.670 s, six runs). Both series are retained in `docs/phase6-lighthouse.json`. The result remains sensitive to run conditions. Hosted cold starts and real-user LCP are still unmeasured.

The final screenshot suite passed all 98 cases. Across 294 comparisons, all dimensions matched Twig, with zero changed pixels on desktop and at most one on mobile. A PHP check originally compared the text of the entire header, including the closed React disclosure. The revised check verifies that the desktop, dialog and fallback links match Twig and that the footer retains its markup. It passed on rerun. The other 89 targeted PHP checks, including native Live Preview, passed. Both frontend type checks, 54 JavaScript tests, Pint, the credential boundary and the refreshed landing page's mobile and desktop axe scans passed. The local headless HMR daemon was restored.

## Serial launch check (30 November 2026)

Rebuilt both frontends at Kiln House checkpoint `449ac2e`. Checked Twig, Blade, Inertia and TanStack Start in that order, completing each renderer's mobile measurements, media/map checks and visual pass before moving to the next. Each homepage has three samples per timing method, using the documented observed-browser throttling and Lighthouse 13.6.0 mobile simulation in Chrome 158.

| Renderer | Observed mobile LCP median (range) | Simulated mobile LCP median (range) | Lighthouse performance median |
| --- | ---: | ---: | ---: |
| Twig | 1.088 s (1.056–1.808) | 1.844 s (1.749–1.949) | 99 |
| Blade | 0.780 s (0.752–0.812) | 1.845 s (1.837–1.872) | 100 |
| Inertia | 0.920 s (0.816–0.980) | 2.268 s (2.211–2.364) | 99 |
| TanStack Start | 0.780 s (0.764–0.800) | 2.636 s (2.597–2.802) | 97 |

Simulated CLS was zero in all 12 Lighthouse runs. Observed CLS stayed under 0.1 in every run. All three TanStack Start Lighthouse samples exceeded the 2.5 s target. Its traces identify the hero image as LCP and confirm discovery in the initial HTML and high fetch priority. The document latency insight reported 184–294 ms backend response times. Hosted cold starts and real-user performance still need separate measurement.

Captured the 98 Twig reference screenshots first, then compared each other renderer across the same 49 routes and both viewports. All 294 comparisons passed with matching dimensions. Maximum changed pixels were zero on desktop and one on mobile under the existing capture rules. All 16 Liquid Light and map checks passed, including playback, caption loading and the descriptive transcript. The playback assertions were muted. VoiceOver was enabled temporarily to inspect the native Chrome path and then restored. The session exposed neither audible output nor the system caption panel, so spoken announcements, caption accuracy by ear and audio-description intelligibility remain open.

## TanStack Start LCP investigation (30 November 2026)

Reproduced the slow simulated mobile result on the built homepage. The five-sample baseline median was 2.765 s. In those traces the 720 px hero transferred about 34 KB, appeared in the initial HTML and had high fetch priority. The observed server response median was 196 ms. The mobile Lighthouse simulation reported a median 1.333 s LCP resource load delay. Its timing model estimates from an unthrottled trace. The observed browser lab uses live throttling, so the two series are reported separately. [Lighthouse throttling methodology](https://github.com/GoogleChrome/lighthouse/blob/main/docs/throttling.md).

| Local experiment | Simulated mobile LCP median (range) |
| --- | ---: |
| Production baseline, five runs | 2.765 s (1.861–2.802) |
| Warm in-process cache for the published homepage GraphQL result, five runs | 2.736 s (2.563–2.788) |
| Image origin preconnect, five runs | 2.753 s (2.559–2.815) |
| Identical hero served from the page origin, five runs | 2.652 s (2.169–2.747) |
| Module preload hints omitted, client entry retained, three runs | 2.664 s (2.411–2.714) |
| Module preload hints and client entry omitted for diagnosis, five runs | 1.842 s (1.823–1.871) |
| Homepage imports only the components it renders, five runs | 2.542 s (2.498–2.694) |

The temporary cache bypassed the Craft request on all five measured hits and reduced observed median server response from 196 ms to 34 ms. The simulated LCP median moved by 29 ms. The additional cache was removed. Craft 6's native GraphQL cache still handles eligible results and bypasses caching when draft placeholders are active. Removing the client entry isolated the startup JavaScript cost in the simulation and disabled hydration for that experiment.

The retained change lets TanStack's route splitting load the homepage component without the generic page dispatcher and unrelated entry, search, listing and credits components. The route chunk went from about 7.0 KB to 4.4 KB transferred. The shared hydration entry still transfers about 118 KB. The homepage retains server rendering, client navigation and the existing Craft loader and preview token flow. The five-sample median remains 42 ms above the original target. [TanStack automatic code splitting](https://tanstack.com/router/latest/docs/guide/automatic-code-splitting).

Timing the exact generated homepage operation from the DDEV web container confirmed that Craft already provides a useful server cache. Nine normal warmed requests alternated with nine requests that bypassed only Craft's GraphQL cache. Median time to receive and parse the 17,437-byte JSON response was **40 ms (33–52)** with the native cache and **169 ms (153–223)** with it bypassed. A full HTML response also includes Node rendering and delivery.

The final serial rerun used built Laravel frontend assets, built Inertia SSR and the built TanStack Nitro server with the seeded local Craft backend in DDEV. All 294 desktop and mobile screenshot comparisons passed. Maximum changed pixels were zero on desktop and one on mobile. Live Preview passed three cases and 102 assertions, including a saved homepage draft refreshed on every renderer and verified absent from ordinary responses. The 41 headless PHP checks, three applicable browser navigation checks, type check, eight Node tests and the built-client credential boundary passed.

| Renderer | Observed mobile LCP median | Final simulated mobile LCP median (range) |
| --- | ---: | ---: |
| Twig | 0.788 s | 1.835 s (1.826–1.835) |
| Blade | 0.700 s | 1.829 s (1.827–1.913) |
| Inertia | 0.944 s | 2.231 s (2.199–2.289) |
| TanStack Start | 0.732 s | 2.696 s (2.680–2.730) |

TanStack Start also recorded **1.805 s (1.795–1.812)** over three Lighthouse runs with live DevTools throttling at Lighthouse's 412 × 823 viewport and 1.75 device pixel ratio. The final simulated rerun still misses the target. The route split reduces JavaScript transfer consistently, while its simulated timing gain varied. The production-build runs used local DDEV networking and did not exercise Railway's production image or hosted sleep and wake behaviour.

## Railway production image on localhost (30 November 2026)

Rebuilt the repository's Railway Dockerfile for Linux ARM64 and ran its release and start commands against an isolated copy of the seeded PostgreSQL database and public media. Browser requests used the local Compose HTTP origins on port 8090. The stack served through Caddy and FrankenPHP with built Inertia SSR, built TanStack Nitro and the production loopback Craft GraphQL route. The browser and application caches followed the lab methodology above. This run did not include hosted TLS, edge routing or service wake.

| Renderer | Observed mobile LCP median | Simulated mobile LCP median (range) |
| --- | ---: | ---: |
| Twig | 0.752 s | 1.827 s (1.821–1.977) |
| Blade | 0.744 s | 2.067 s (1.839–2.211) |
| Inertia | 0.828 s | 2.517 s (2.457–2.597) |
| TanStack Start | 0.776 s | 2.879 s (2.575–3.573) |

Ran Twig, Blade, Inertia and TanStack Start in order, with three samples per method on the first three and five on TanStack. Lighthouse 13.6.0 reported zero simulated CLS throughout. All five TanStack simulated runs exceeded 2.5 s. Its measured document response time in those Lighthouse traces was 111–143 ms. Three additional TanStack runs using Lighthouse's live DevTools throttling at 412 × 823 and 1.75 DPR measured **1.818 s median (1.810–1.820)**. [Lighthouse throttling methodology](https://github.com/GoogleChrome/lighthouse/blob/main/docs/throttling.md).

All 294 desktop and mobile comparisons matched Twig within existing tolerances across 49 routes. The maximum pixel difference was zero on desktop and one on mobile. One desktop TanStack navigation was interrupted by Chrome's network suspension and passed on a focused rerun. The serial browser suite passed 42 navigation, contact, media and map cases with two planned desktop skips. Aggregate readiness and the 16 SSR smoke checks passed.

Native Live Preview worked on all four renderers for saved and updated Home and About drafts, a new draft and an unpublished entry. Public requests excluded draft content. The first CLI preview probe ran as root and recreated the file-cache lock directory with ownership the web worker could not write to. Recreating the local web container restored ownership. The rerun used the production PHP user (`www-data`) with the same preview fixtures and image.
