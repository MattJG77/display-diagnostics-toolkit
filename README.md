# Display Diagnostics Toolkit

**Version:** 1.2.0  
**Purpose:** A reusable, standalone and embeddable browser diagnostic tool for investigating display/layout problems across PCs, phones, tablets, smart-TV browsers and kiosk displays.

## What it measures

- Browser viewport, outer window, document client and scroll dimensions.
- Visual viewport dimensions, offsets and scale.
- Screen dimensions, available dimensions, orientation and angle.
- Device pixel ratio, touch points and pointer/hover media queries.
- Browser language, platform, vendor, online state, visibility and page URL.
- Fullscreen and service-worker controller state.
- Browser capabilities relevant to secure contexts, clipboard, file saving, downloads and fullscreen.
- Computed CSS and bounding-box details for selected elements.
- CSS selector matching with a count of all matching elements and a selector-driven picker to inspect each match individually.
- Temporary visual highlighting of the selected element, with a clear control and automatic repositioning during scrolling and resizing.

## Standalone use

1. Extract the ZIP anywhere, or publish the folder on a static web server.
2. Open `standalone/index.html`. No server-side runtime is required.
3. Refresh measurements, rotate or resize the device, and inspect elements using CSS selectors.
4. Select a matching element to highlight it temporarily on the page; use **Clear page highlight** to remove the outline.
5. Use **Copy diagnostic report**, **Download JSON report**, **Save report as…**, or **View readable report**.

The toolkit is static client-side HTML and JavaScript. It requires no PHP, Java, Node.js, database, external library, account, subscription or internet connection.

## Reporting and browser limitations

- Clipboard writing uses the Clipboard API when available, then attempts a legacy browser copy fallback. Clipboard access is restricted by some browsers, permissions and insecure HTTP origins.
- JSON downloads use a generated Blob and a browser download link. The browser or device may restrict downloads.
- **Save report as…** uses the File System Access API when the browser supports it and otherwise falls back to a normal download.
- **View readable report** works locally in the page and is the fallback for devices where copying or downloading is unavailable. It includes a raw JSON view.
- The toolkit never uploads or transmits reports. There is no server-side report storage in this release.

## Install on an Apache web server

The included `install.sh` script publishes the standalone application and shared embeddable JavaScript library under `/var/www/html/diagnostics/` by default. It requires an existing Apache document root and root privileges; it does not install Apache or any other software.

From the extracted project directory, run:

```bash
sudo ./install.sh
```

Then open `http://your-server/diagnostics/`. To use a different Apache document root or installation directory, set `WEB_ROOT` and/or `INSTALL_DIR`, for example:

```bash
sudo WEB_ROOT=/var/www/html INSTALL_DIR=/var/www/html/tools/display-diagnostics ./install.sh
```

The installer publishes the standalone page, the shared JavaScript module at `/diagnostics/embed/display-diagnostics.js`, and a `VERSION` file. It does not change Apache configuration, restart services, modify other websites, or install dependencies. Re-running it updates the toolkit files in the diagnostics directory only.

## Use the shared server installation

After installing the toolkit on the home server, applications hosted on that server can load the shared library directly. They do not need to bundle or install another copy:

```html
<script src="/diagnostics/embed/display-diagnostics.js"></script>
<script>
  const diagnostics = DisplayDiagnostics.mount({ autoStart: false });
  console.log(diagnostics.collect());
  console.log(diagnostics.inspectElement('.display-board-panel'));
</script>
```

The root-relative URL works from application pages at different path depths, such as `/bingo/display.html`. Keep this shared installation separate from application deployments. Updating the toolkit updates the library used by every application that references it, so test updates before deploying them.

Applications that need a diagnostics overlay or application-specific element measurements should keep that small integration code in their own files and use the shared library as the common measurement engine.

## Embed in another web page

Copy `embed/display-diagnostics.js` into the target application's static assets and include it:

```html
<script src="/path/to/display-diagnostics.js"></script>
<script>
  const diagnostics = DisplayDiagnostics.mount();
  console.log(diagnostics.collect());
  console.log(diagnostics.inspectElement('.display-board-panel'));
  console.log(diagnostics.getCapabilities());
</script>
```

For live updates:

```js
const diagnostics = DisplayDiagnostics.mount({
  interval: 2000,
  onUpdate(report) {
    console.log('Display diagnostics', report);
  }
});
// Later:
diagnostics.stop();
```

`inspectElement()` accepts a DOM element or CSS selector and throws a clear error if no valid element is supplied. `inspectElements()` accepts a CSS selector and returns details for every matching element, including its position in the match set. `getCapabilities()` reports browser feature availability.

## Privacy

The toolkit is local-only. It makes no network requests, uses no analytics and sends no diagnostic data anywhere. Reports include the current page URL and browser user-agent string; review the report before sharing if those details are sensitive.

## Versioning

The toolkit follows Semantic Versioning (SemVer) 2.0.0. The authoritative release version is recorded in `VERSION` and is kept in sync with the JavaScript diagnostics engine. Development builds may use SemVer prerelease identifiers.

## Acknowledgements

Display Diagnostics Toolkit was developed collaboratively with the assistance of OpenAI's ChatGPT. ChatGPT supported the project's planning, architecture, JavaScript development, troubleshooting, testing and documentation throughout its development. The project was shaped through an iterative collaboration, with design decisions, requirements and final acceptance remaining under the direction of the project owner.
