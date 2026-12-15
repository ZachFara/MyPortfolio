# 0006. Page-view analytics with GoatCounter

- Status: accepted
- Date: 2026-12-15

## Context

The owner wants to know how many people view the site and which pages they read. The site is
static on GitHub Pages with no backend, and it is a professional portfolio, so the counter must not
need a cookie banner or slow the page down.

## Decision

Use hosted GoatCounter (site code `zachfara`). `index.html` loads `count.js` asynchronously, which
counts the first page load. `src/components/PageViews.jsx` calls `goatcounter.count()` on each
client-side route change, because React Router navigation does not reload the page. No npm
dependency is added.

## Consequences

- No cookies or personal data, so no consent banner.
- One third-party script (about 3.5 KB) and one request per page view to `goatcounter.com`.
- If GoatCounter is down or blocked, nothing breaks: `PageViews` does nothing when `count.js` has
  not loaded.
- Removing it means deleting the script tag and the component.
