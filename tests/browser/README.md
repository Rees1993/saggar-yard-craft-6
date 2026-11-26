# Browser parity

Run these on **host Node**, with the seeded DDEV site and its managed Inertia/headless workers running and production assets built. The tests neither start services nor download browsers. They use the installed Google Chrome through Playwright’s native `chrome` channel on macOS, Linux or Windows; set `CHROME_EXECUTABLE_PATH` only for a non-standard binary. Local DDEV HTTPS certificates are accepted.

```sh
npx playwright test
npx playwright test tests/browser/parity.spec.mjs
npx playwright test tests/browser/navigation.spec.mjs
SHOWCASE_ROUTES=/,/visit npx playwright test tests/browser/parity.spec.mjs
npx playwright show-report
```

`TWIG_URL`, `BLADE_URL`, `INERTIA_URL` and `HEADLESS_URL` override the default DDEV origins. The full run discovers the live seeded public route inventory with `ddev exec php tests/Fixtures/render-twig-content.php routes`, rather than maintaining a stale route list. It adds nonempty/no-result search and the second search page (`q=the`). `SHOWCASE_ROUTES` is a comma-separated **smoke-test override**, not the complete parity proof. Route discovery failure fails the run.

Each route is visited at desktop 1440×1000 and mobile 390×844, DPR 1, light mode, en-GB, Europe/London. A fresh Twig screenshot is the expected image for Blade, Inertia and headless in the same test. No committed binary baseline or update-snapshots approval is needed. Keep the CMS content unchanged during the run, and avoid crossing an event cutoff/midnight. A single worker avoids competing screenshot load and CMS mutation is never used.

The exact full-page width and height must match. Pixelmatch uses perceptual threshold **0.1**, its standard antialias detection (`includeAA: false`), and permits at most **32 changed pixels per full image**, independent of image area. This small allowance covers the previously measured 24 rounded-image-corner pixels across template/React renderers. It does not permit text shifts or a percentage of a long page. Run every renderer with the same installed Chrome version and operating system.

All captures request reduced motion, disable animation/transitions and hide the caret, await `document.fonts.ready`, eagerly load/decode content images and return the scroll position to the top. Content image failures, missing local fonts, non-200 responses, unexpected origin redirects, missing main/menu hydration and horizontal overflow fail the test before comparison. Video remains paused with its real poster compared; no video region is masked.

There are precisely three screenshot exclusions:

- `nav[aria-label="Renderer"]` is invisible during capture because active renderer/stack text intentionally differs. Its space remains in layout, so an unexpected height difference still fails.
- `[data-museum-map]` is filled with the surface colour because OpenStreetMap tiles are external and nondeterministic. The map container's position/dimensions, surrounding heading/address and directions link remain compared. Only map-tile images are excluded from the broken-image check.
- Native video controls are disabled only during capture, then restored. Chrome's animated external-media loading spinner otherwise differs despite identical posters (measured 522–752 changed pixels within a 72px central overlay on Liquid Light). The real poster, video dimensions, captions and surrounding content remain compared.

No editorial copy, content photograph, form, menu, header or footer is masked. The navigation tests exercise mobile dialog/Escape/focus, same-host links, browser history and search submissions on every renderer. Inertia and headless additionally assert that internal link navigation retains the browser document. Contact tests cover required/email validation, the announced success toast, dismiss/focus, Enter without submission, absence of submission/navigation requests and disabled SSR controls without JavaScript.

The HTML report and `test-results/` contain route/viewport-specific artifacts. Every comparison captures `twig.png`, `blade.png`, `inertia.png` and `headless.png`; a mismatch additionally attaches expected/actual/diff images. A JSON attachment records dimensions and changed-pixel counts for each renderer; a failed test retains a Playwright trace. Screenshot failure names include route, renderer and viewport. Generated artifacts/report must stay gitignored. There is no automatic baseline acceptance.
