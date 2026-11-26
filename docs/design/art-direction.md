# Kiln House — BYQ Culture Exchange

> **Status (2026-11-13):** BYQ is inspiration and foundation only; the identity is being made original before launch. Done so far: the full palette is replaced with our own "slip and fire" (bisque `#f6f0e6`, surface `#ece2d3`, iron-oxide ink `#2a1c15`, muted `#6a5447`, terracotta `#ad4420`, pale slip `#f0d9c0`). The hero is light, and BYQ's teal `#014140`, lilac `#eabfff` and mint `#ccf7e3` are gone. The motion library and BYQ-specific checker exceptions were removed. The BYQ palette notes below are historical.

The user rejected both earlier designs as too AI-made and selected **“Culture Exchange — bold cultural poster”** from BYQ Supply (2026-11-12). Use this reference system when designing the showcase; the numeric creativity preset is superseded.

## Sources retrieved through the BYQ Supply connector

- [Culture Exchange poster hero](https://app.byq.supply/sections/cultureexchange-hero-3) informed the large uppercase sans headline, inset photograph and serif supporting text. The current Kiln House entrance uses an 8 px settling movement over 400 ms while the heading and photo stay visible. Linked photos respond to hover with a small zoom. With reduced motion, the poster and linked photos stay still, and links retain their underline and focus cues.
- [Culture Exchange programme list](https://app.byq.supply/sections/cultureexchange-structured-data-2): date/title/action rows, 300ms action hover and 500ms divider expansion. Use real entry links in place of the reference’s event preview modals.
- [Culture Exchange footer](https://app.byq.supply/sections/cultureexchange-footer-1): three information columns and a large uppercase closing wordmark. Keep the museum’s visit/email actions; no newsletter form without a real submission flow.
- BYQ’s **Culture Exchange** design system: bone white `#fffff8`, deep teal `#014140`, lilac `#eabfff`, mint `#ccf7e3`, linen `#f6f3f0`; Inter Tight for operational and poster typography, Playfair Display for editorial text; 24px pill CTAs, 20px photographic corners, generous 64–120px section spacing.

## Implementation

Translate the supplied React/Tailwind references into Twig, Tailwind utilities and native browser APIs. Keep the existing renderer architecture. Fonts are self-hosted Latin variable WOFF2 through Fontsource (OFL). Styling is Tailwind utilities with tokens in `resources/css/app.css`; poster entrance and existing menu/map behavior are in `resources/js/museum.js`.

The selected BYQ direction takes precedence over the shared taste skill’s mandatory place hero, uniform screen heights, square controls, obligatory dealt moments and lilac restriction. Keep the shared skill/checker files unchanged. Record checker exceptions honestly.

Keep all CMS headings, block types, block order, routes and image attribution. Event-only related blocks use programme rows; mixed relations retain cards. Put the renderer switcher in the footer on every page, retaining the same URI and query behavior. Never introduce placeholder actions or borrowed Culture Exchange names, films or event copy.

Completion requires a successful build, existing integration checks, real browser reviews at desktop and phone sizes, no horizontal overflow at 320/390/768/820/1024/1440, a working mobile dialog with keyboard dismissal, visible reduced-motion content, and a new local performance measurement. Use concrete screenshots and the source links when presenting the result; do not describe a failed or inactive strict gate as a pass.
