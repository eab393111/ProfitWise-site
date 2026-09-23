# ProfitWise premium homepage redesign

## Starting audit

- Repository: `/Users/isabubshait/Documents/Apps/ProfitWise-site`.
- Starting branch: `main`; starting HEAD: `bca505dff2992ac6d450cb3b1fa663a15c094151`; clean working tree.
- Work branch: `design/premium-site-redesign`. No repository AGENTS.md.
- Static site, no packages or build step. Homepage: `index.html`; previously loaded `styles.css`, `redesign.css?v=9`, and `script.js?v=6`.
- Legal/support pages load the shared legacy styles. Their content, styles, routes, and behavior remain preserved; only their header/footer placeholder logo markup is replaced with the same official icon.
- `script.js` owns the workflow selection, keyboard/hover/click/scroll behavior, and the complete calculator. It remains byte-for-byte unchanged.
- Existing interactions: four workflow states; selling price, unit cost, quantity range, expenses, VAT switch/rate; App Store and demo actions; header/footer/legal links.
- App Store: `https://apps.apple.com/us/app/profitwise/id6801985187`; demo: `/demo/`; legal/support: `privacy.html`, `support.html`, `terms.html`; homepage: `index.html`.
- Existing five images in `assets/screens/` are real app captures used on production and visible in the owner references. Retained without image edits.
- Owner-supplied `IMG_9573.png` is the official icon. Imported as `assets/brand/profitwise-icon.png`, resized to 256×256 for web use, with no redraw or reconstruction. The monitor photos document the old site; they are not used as app images.
- Invented visuals removed from homepage: green P lettermark, HTML profit metric/bar illustration. Device surrounds remain neutral CSS presentation of unaltered app screenshots.
- Protected: `/demo/`, calculator/business logic, existing shared styles, hosting/CNAME, legal content, destinations, tracking behavior; all other repositories.

## Visual system

- Near-black `#101312`, charcoal `#191d1b`, raised `#222724`; white `#f3f4ef` and muted `#b0b7b1` text.
- Restrained green `#83dbaa` for accents; soft green `#a3e8bf` for primary actions; a light `#e7eee5` calculator result surface with dark `#213b2b` figures.
- Native system fonts; monospaced section indices and numeric labels. No remote fonts.
- Spacing built around 8px increments; section intervals 106–124px desktop / 66px mobile; 1200px content maximum.
- Quiet 1px neutral dividers, 4px editorial panels, 8px controls, one 16px calculator container. No glow or floating animation.
- Breakpoints: 1500, 1100, 800, 620, 360px. Mobile uses a two-row navigation, two-column workflow controls, full-width real preview, and stacked calculator.
- Hover/focus and screenshot/result transitions only, with all transitions disabled for reduced motion.

## Implementation boundaries

The homepage now loads a dedicated `premium.css`. The old shared styles remain intact for legal/support pages. Existing calculator IDs and script are preserved. `[hidden]` is explicitly honored so the VAT rate and VAT metric stay hidden when disabled (the old grid styles could override this native visibility).

The calculation convention is intentionally unchanged, including how VAT is shown separately from the existing profit figures. No financial calculation model has been revised by this visual project.

## Verification

Browser verification completed on September 23, 2026 using the Codex in-app browser and the local static server on port 8000.

### Responsive and visual

- 1920, 1440, 1280, 1024, 768, 390, and 320 CSS-pixel widths: document scroll width equals client width at every size.
- All four workflow selections tested at 768, 390, and 320px: active state changes correctly; device center difference is zero; frame stays within its container; image and bezel dimensions match; images load and use `object-fit: contain`.
- Hero, workflow, calculator, features, and closing composition reviewed in-browser; desktop/mobile viewport screenshots saved in `previews/desktop-1440.png` and `previews/mobile-390.png`.
- VAT-enabled layout checked at 390 and 320px: no page overflow; rate input remains visible and usable.
- Screenshots reserve intrinsic dimensions or an aspect-ratio frame. No layout-shift performance metric was collected.

### Behavior and destinations

- Default calculator: revenue 1,200; COGS 500; gross 700; net 500; margin 41.7%; break-even 29.
- Price 20, unit cost 8, quantity 50, expenses 100: revenue 1,000; COGS 400; gross 600; net 500; margin 50%; break-even 9.
- Enabling VAT at 10% shows 90.909 and displays the rate/metric; toggling off hides them.
- Zero selling price in the custom case: revenue 0; net −500; margin 0%; break-even dash; loss insight displayed. No NaN or Infinity output.
- All four App Store anchors retain the exact existing destination. Both Try Demo anchors and the calculator's Try Full Demo anchor point to `/demo/`.
- Clicked Privacy, Support, Terms, and demo links successfully; correct destination headings rendered. Opened the demo's Profit Calculator successfully.
- No browser console errors during tested homepage and route interactions; no broken loaded images.

### Accessibility

- Navigation links have 44px-high targets. Main CTAs are 50px high; calculator inputs 50px; range interaction area 44px; VAT switch interaction area at least 48px high.
- Workflow Enter/Space selection and Tab between calculator inputs exercised. Visible 2px focus outlines verified. Skip-to-content destination added with programmatic focus support.
- Explicit input labels, useful image descriptions, one h1, ordered section headings, decorative empty-alt brand icons beside the wordmark, and the labeled privacy diagram checked.
- Text contrast calculations: body 16.90:1; muted 9.12:1; quiet text on charcoal 6.37:1; calculator secondary text 6.20:1; primary button 10.99:1. Input boundaries strengthened to 3.78:1.
- Browser CSSOM confirms the `prefers-reduced-motion: reduce` rule disables transitions/animations and smooth scrolling. The browser tool does not expose OS preference emulation; reduced-motion mode was inspected in the loaded stylesheet, not separately emulated. There is no continuous animation in either mode.

### Performance and scope

- No dependencies, external fonts, trackers, cookies, analytics, backend work, or additional JavaScript.
- Homepage CSS decreases from 58,858 bytes (two shared files) to about 23KB (one dedicated stylesheet). Official icon adds 73,102 bytes, reused from browser cache throughout the site.
- Below-fold app screenshots use lazy loading and async decoding; hero screenshot retains high fetch priority. Original app captures are unchanged.
- `script.js`, `demo/index.html`, `styles.css`, `redesign.css`, and `CNAME` have no changes against starting HEAD. Legal pages differ only in header/footer logo image markup.
- All work is confined to this repository. No production push or merge is part of this task.

## Targeted refinement — 2026-09-23

- Kept the approved composition, headline, typography, screenshot assets, section spacing and content.
- Replaced the two-row mobile navigation with a 65px single-row header: official logo, Get ProfitWise, and a 44px native disclosure toggle. The four original secondary destinations are unchanged. The menu works without JavaScript; `navigation.js` adds Escape dismissal with focus return, outside-click dismissal and close-on-focus-exit. Focus outlines are explicit.
- Changed the primary green from #a3e8bf to #59c88d, with #14281d text (7.45:1 contrast). Header CTA uses the same filled treatment; Try Demo stays outlined. Calculator button styling and calculation implementation remain unchanged.
- Calmed the hero panel with a charcoal-green three-stop gradient and quieter border, retaining its geometry and the real app screenshot. No separate decorative plus/sparkle exists in this branch's hero markup, pseudo-elements or rendered page, so no screenshot content was removed.
- Rechecked horizontal overflow at 1920, 1440, 1280, 1024, 768, 390 and 320px: none. Mobile header stays single-row at 390 and 320px.
- Retested all four workflow previews at 768, 390 and 320px: loaded, object-fit contain, centered (zero center offset), frame contained.
- Verified keyboard menu opening, Tab into links, 2px focus outlines, Escape focus return and automatic close when tabbing out.
- Calculator regression: defaults net 500.000; selling price 20 with other defaults gives revenue 2,000, gross 1,500, net 1,300, margin 65%, break-even 14. VAT toggle reveals rate and VAT collected 181.818 at 10%, preserving existing behavior.
- All four App Store links keep https://apps.apple.com/us/app/profitwise/id6801985187 exactly; both Try Demo links and Try Full Demo remain /demo/. Privacy, Support, Terms and demo load; no browser console errors observed.
- Full homepage review images: `previews/refined-full-desktop-1440.png` (1440×5636) and `previews/refined-full-mobile-390.png` (390×7182). These include navigation through footer, assembled from overlapping native viewport captures because the browser's automatic full-page stitching produced artifacts. Desktop workflow was captured in one consistent state. Earlier previews and verification above are retained; reduced-motion emulation limitation remains.
- No backend, calculator logic, app code, routes, hosting, analytics, demo files, official logo or screenshot assets changed. `main` remains bca505dff2992ac6d450cb3b1fa663a15c094151. Revision is a separate local commit on design/premium-site-redesign, with no merge or push. Existing untracked .DS_Store and docs/.DS_Store are excluded.
