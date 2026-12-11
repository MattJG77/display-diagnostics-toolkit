# Changelog

## 1.2.0 - 2026-12-11

- Added a temporary visual highlight for the selected CSS-matched element, including an identity label and a clear-highlight control.
- Kept highlighting outside the page layout using a fixed, pointer-transparent overlay; it tracks scrolling and resizing and hides when the element is outside the viewport.
- Improved selector match labels to include element tag, ID and classes.

- Improved the CSS selector inspector to find all matching elements, report the match count, and let users inspect each match individually.
- Added clearer feedback for empty, unmatched and invalid selectors.
- Added the `inspectElements()` JavaScript API while preserving the existing `inspectElement()` API.
- Added a standalone dashboard footer displaying the active Toolkit version.
- Updated project documentation and version identifiers.

## 1.1.0 - 2026-12-11

- Added a shared home-server deployment model: one installation serves the standalone diagnostics page and embeddable JavaScript library to multiple applications.
- Updated the Apache installer to publish the library at `/diagnostics/embed/display-diagnostics.js` and record the installed version.
- Kept the source-tree standalone page usable directly while rewriting its library path in the deployed copy.
- Documented application integration without duplicated toolkit files.


## 1.0.0 - 2026-12-11

First stable public release. The toolkit provides standalone and embeddable browser diagnostics, local report generation, capability-aware reporting controls, configurable automatic refresh, and responsive dashboard/report layouts. No server-side runtime or external dependencies are required.

- Validated by the project owner on desktop Chrome, a mobile browser, and a Samsung Smart TV browser.
- Includes clipboard copy with a compatibility fallback where available, JSON download, browser file-save support where available, and an on-screen readable report.
- Includes responsive two-column dashboard and three-column large-screen report layouts, with narrower layouts for smaller displays.
- Supports configurable automatic refresh and manual refresh.
- MIT licensed.

## 0.1.0-dev.6
- Moved refresh interval controls to the start of each toolbar.
- Kept controls inline with buttons, allowing natural wrapping on narrow displays.

## 0.1.0-dev.5
- Made the automatic refresh interval control a dedicated, full-width settings row on both the dashboard and readable report, so it remains visible across desktop, mobile and TV layouts.
- Kept all other controls available across devices.
- Automatically hides Copy JSON controls only when neither the Clipboard API nor the legacy clipboard fallback is exposed.
- Automatically hides Download JSON controls when Blob-based downloads are unavailable.
- Applies the same capability-based visibility to the dashboard and readable report.


## 0.1.0-dev.4
- Added configurable automatic refresh intervals: 1, 2, 5, 10, 15, 30 or 60 seconds, or Off.
- Added a manual Refresh report button to the readable report.
- Kept the readable report live while open, updating measurements and its timestamp without leaving the report.
- Synchronised the selected refresh interval between the dashboard and report viewer.
- Refreshes the selected layout inspection measurements along with other diagnostic data.

## 0.1.0-dev.3
- Set the normal diagnostics dashboard to a two-column card layout on desktop/TV, collapsing to one column on smaller screens.
- Set the readable report to three columns on large displays, two on medium displays and one on small screens.
- Improved diagnostic label and value wrapping.

## 0.1.0-dev.2
- Improved label/value sizing and wrapping for TV and narrow displays.
- Added capability reporting, clipboard fallback, file-save support and readable report view.

## 0.1.0-dev.1
- Initial development build based on the internal baseline.
- Added browser capability reporting, clipboard fallback, browser file-save support and readable report view.

## 0.0.0 - Internal baseline
- Initial standalone responsive diagnostic dashboard.
- Viewport, visual viewport, screen, orientation, input, browser and media-query measurements.
- CSS layout inspector for selected DOM elements.
- JSON report copy and download.
- Embeddable JavaScript API with optional live updates.
- No external dependencies or network requests.
