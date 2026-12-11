# Testing and release checklist

## Automated/static checks to perform for v1.2.0

- [x] `VERSION`, README and JavaScript engine version identifiers all read `1.2.0`.
- [x] Source standalone page references `../embed/display-diagnostics.js`, allowing direct use from the repository tree.
- [x] Installer rewrites the deployed page reference to `embed/display-diagnostics.js`.
- [x] Installer publishes `VERSION` with the shared library.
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

## Shared-server installation checks

1. Run `sudo ./install.sh` on a test Apache host.
2. Confirm `/diagnostics/` loads and `/diagnostics/embed/display-diagnostics.js` returns HTTP 200.
3. Confirm `/diagnostics/VERSION` contains the release version.
4. From an application page at a different URL depth (for example `/bingo/display.html`), load `/diagnostics/embed/display-diagnostics.js` and verify `DisplayDiagnostics.mount()` and `inspectElement()` work.
5. Re-run the installer and confirm it updates only files under the diagnostics installation directory.

## Suggested checks when making future changes

1. Open `standalone/index.html` directly and from a static HTTP/HTTPS host.
2. Confirm all measurement cards populate and update after resize, orientation change and fullscreen change.
3. Test clipboard copy on a secure context and test the compatibility fallback where available. Confirm status feedback accurately reports success or failure.
4. Download JSON and validate that it parses as JSON.
5. Test **Save report as…** in a browser supporting `showSaveFilePicker`; cancel the picker and confirm cancellation is reported. In unsupported browsers, confirm download fallback.
6. Open the readable report; verify all sections, layout inspection and raw JSON; return to the dashboard.
7. Test valid, invalid, empty and unmatched CSS selectors; confirm the match count and inspect each match using the element picker.
8. Test the `inspectElements()` API with selectors that match zero, one and multiple elements; confirm `inspectElement()` remains compatible.
9. Confirm the standalone footer displays the version reported by the JavaScript engine.
10. Change refresh interval, use manual refresh, and set automatic refresh to Off.
11. Repeat on desktop, mobile and Smart TV browsers. Record unsupported capabilities rather than treating browser restrictions as toolkit failures.

## Release checklist

- [ ] Update `VERSION`, README and JavaScript version constant together.
- [ ] Add a dated entry to `CHANGELOG.md`.
- [ ] Run the static checks above.
- [ ] Complete relevant manual browser checks.
- [ ] Create a versioned ZIP archive from the project root.
- [ ] Tag the Git commit with the matching version (for example, `v1.0.0`).


## v1.2.0 visual element highlighting

- [ ] Inspect a selector with one match; confirm the selected element receives a visible outline and identity label.
- [ ] Inspect a selector with multiple matches; change the match picker and confirm the outline moves to the chosen element.
- [ ] Confirm the highlight does not change page layout, intercept clicks, or alter the selected element's computed styles.
- [ ] Scroll and resize the page; confirm the outline tracks the selected element.
- [ ] Scroll the selected element out of view; confirm the overlay hides, then returns when it is visible again.
- [ ] Use **Clear page highlight**; confirm the outline disappears and the control becomes disabled.
- [ ] Enter an invalid selector or a selector with no matches; confirm any existing highlight is cleared.
- [ ] Check the feature on desktop, mobile and smart-TV browsers.
