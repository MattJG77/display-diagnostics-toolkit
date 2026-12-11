# Testing and release checklist

## Automated/static checks performed for v1.0.0

- [x] `VERSION`, README and JavaScript engine version identifiers all read `1.0.0`.
- [x] Standalone page references the bundled JavaScript module using a relative path (`../embed/display-diagnostics.js`).
- [x] No external script, stylesheet, library, analytics, or server-side endpoint is referenced.
- [x] JavaScript syntax checked with Node.js.
- [x] ZIP archive integrity checked.
- [x] Required project files and MIT licence included.

## Manual browser validation reported by the project owner

The project owner tested the development release on: desktop Chrome, a mobile browser, and a Samsung Smart TV browser. The owner confirmed that the dashboard and readable report layouts work across all three device categories. The following were tested where the device/browser exposed the feature:

- [x] Measurements populate and refresh.
- [x] Orientation/fullscreen changes update measurements.
- [x] Layout inspection works for valid selectors.
- [x] Invalid selectors produce a useful message.
- [x] Readable report displays diagnostic sections.
- [x] Configurable refresh interval and manual refresh work.
- [x] JSON download works where supported; unsupported TV download capability is handled by the browser capability-aware interface.
- [x] Copy controls are shown or hidden according to detected clipboard/fallback capability.

Clipboard and file-saving behaviour remain browser- and security-context-dependent. The toolkit cannot override browser permission or device policy restrictions.

## Suggested checks when making future changes

1. Open `standalone/index.html` directly and from a static HTTP/HTTPS host.
2. Confirm all measurement cards populate and update after resize, orientation change and fullscreen change.
3. Test clipboard copy on a secure context and test the compatibility fallback where available. Confirm status feedback accurately reports success or failure.
4. Download JSON and validate that it parses as JSON.
5. Test **Save report as…** in a browser supporting `showSaveFilePicker`; cancel the picker and confirm cancellation is reported. In unsupported browsers, confirm download fallback.
6. Open the readable report; verify all sections, layout inspection and raw JSON; return to the dashboard.
7. Test valid and invalid CSS selectors.
8. Change refresh interval, use manual refresh, and set automatic refresh to Off.
9. Repeat on desktop, mobile and Smart TV browsers. Record unsupported capabilities rather than treating browser restrictions as toolkit failures.

## Release checklist

- [ ] Update `VERSION`, README and JavaScript version constant together.
- [ ] Add a dated entry to `CHANGELOG.md`.
- [ ] Run the static checks above.
- [ ] Complete relevant manual browser checks.
- [ ] Create a versioned ZIP archive from the project root.
- [ ] Tag the Git commit with the matching version (for example, `v1.0.0`).
