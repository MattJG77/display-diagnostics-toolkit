/* Display Diagnostics Toolkit v1.2.0
 * Local-only browser diagnostics. No network requests, analytics, or dependencies.
 */
(function (root) {
  'use strict';
  const VERSION = '1.2.0';
  const safe = (fn, fallback = 'unavailable') => { try { const v = fn(); return v == null ? fallback : v; } catch (_) { return fallback; } };
  const px = n => Number.isFinite(n) ? `${Math.round(n * 100) / 100} px` : 'unavailable';

  function getCapabilities() {
    const secure = !!window.isSecureContext;
    const clipboard = !!(navigator.clipboard && typeof navigator.clipboard.writeText === 'function');
    const filePicker = typeof window.showSaveFilePicker === 'function';
    const downloadAnchor = document.createElement('a');
    const blobDownload = !!(window.Blob && window.URL && typeof URL.createObjectURL === 'function' && ('download' in downloadAnchor));
    const fullscreen = !!(document.documentElement && (document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen));
    return {
      secureContext: secure,
      clipboardWrite: clipboard,
      clipboardFallback: typeof document.execCommand === 'function',
      fileSavePicker: filePicker,
      blobDownload: blobDownload,
      fullscreen: !!fullscreen,
      visualViewport: !!window.visualViewport,
      touchPoints: Number(navigator.maxTouchPoints || 0),
      userAgent: navigator.userAgent
    };
  }

  function collect() {
    const vv = window.visualViewport;
    const so = screen.orientation;
    const nav = navigator;
    const de = document.documentElement;
    const orientationType = safe(() => so.type, safe(() => matchMedia('(orientation: landscape)').matches ? 'landscape (media query)' : 'portrait (media query)'));
    const media = {
      orientationLandscape: matchMedia('(orientation: landscape)').matches,
      orientationPortrait: matchMedia('(orientation: portrait)').matches,
      hover: matchMedia('(hover: hover)').matches,
      anyHover: matchMedia('(any-hover: hover)').matches,
      pointerFine: matchMedia('(pointer: fine)').matches,
      pointerCoarse: matchMedia('(pointer: coarse)').matches,
      reducedMotion: matchMedia('(prefers-reduced-motion: reduce)').matches,
      fullscreen: !!document.fullscreenElement
    };
    return {
      toolkitVersion: VERSION, timestamp: new Date().toISOString(),
      capabilities: getCapabilities(),
      viewport: {
        innerWidth: window.innerWidth, innerHeight: window.innerHeight,
        outerWidth: window.outerWidth, outerHeight: window.outerHeight,
        documentClientWidth: de.clientWidth, documentClientHeight: de.clientHeight,
        documentScrollWidth: de.scrollWidth, documentScrollHeight: de.scrollHeight,
        visualViewportWidth: vv ? vv.width : 'unsupported', visualViewportHeight: vv ? vv.height : 'unsupported',
        visualViewportScale: vv ? vv.scale : 'unsupported', visualViewportOffsetLeft: vv ? vv.offsetLeft : 'unsupported', visualViewportOffsetTop: vv ? vv.offsetTop : 'unsupported',
        devicePixelRatio: window.devicePixelRatio || 1
      },
      screen: {
        width: screen.width, height: screen.height, availWidth: screen.availWidth, availHeight: screen.availHeight,
        orientationType, orientationAngle: safe(() => so.angle, safe(() => window.orientation)),
        colorDepth: screen.colorDepth, pixelDepth: screen.pixelDepth
      },
      input: {
        maxTouchPoints: nav.maxTouchPoints || 0,
        touchEventSupport: 'ontouchstart' in window,
        pointerType: media.pointerCoarse ? 'coarse' : media.pointerFine ? 'fine' : 'unknown',
        hoverAvailable: media.anyHover,
        userAgent: nav.userAgent, platform: nav.platform || 'unavailable', vendor: nav.vendor || 'unavailable'
      },
      browser: {
        language: nav.language, online: nav.onLine, cookieEnabled: nav.cookieEnabled,
        visibilityState: document.visibilityState, fullscreenElement: document.fullscreenElement ? document.fullscreenElement.tagName : 'none',
        pageUrl: location.href, documentReadyState: document.readyState,
        serviceWorkerController: !!(nav.serviceWorker && nav.serviceWorker.controller)
      },
      mediaQueries: media
    };
  }

  function inspectElement(element) {
    if (typeof element === 'string') {
      const selector = element.trim();
      if (!selector) throw new Error('Enter a CSS selector, such as .card or #main.');
      element = document.querySelector(selector);
    }
    if (!element || !element.getBoundingClientRect) throw new Error('No matching element was found. Check the selector and try again.');
    const rect = element.getBoundingClientRect();
    const css = getComputedStyle(element);
    return {
      tag: element.tagName.toLowerCase(), id: element.id || '(none)', classes: element.className && String(element.className) || '(none)',
      boundingBox: { x: px(rect.x), y: px(rect.y), width: px(rect.width), height: px(rect.height), top: px(rect.top), right: px(rect.right), bottom: px(rect.bottom), left: px(rect.left) },
      display: css.display, position: css.position, boxSizing: css.boxSizing, overflow: css.overflow, overflowX: css.overflowX, overflowY: css.overflowY,
      gridTemplateColumns: css.gridTemplateColumns, gridTemplateRows: css.gridTemplateRows, gridAutoFlow: css.gridAutoFlow,
      flexDirection: css.flexDirection, flexWrap: css.flexWrap, gap: css.gap, aspectRatio: css.aspectRatio,
      minWidth: css.minWidth, maxWidth: css.maxWidth, minHeight: css.minHeight, maxHeight: css.maxHeight,
      margin: css.margin, padding: css.padding, transform: css.transform, visibility: css.visibility, zIndex: css.zIndex,
      inViewport: rect.bottom > 0 && rect.right > 0 && rect.top < window.innerHeight && rect.left < window.innerWidth
    };
  }

  function inspectElements(selector) {
    if (typeof selector !== 'string' || !selector.trim()) throw new Error('Enter a CSS selector, such as .card or #main.');
    const matches = document.querySelectorAll(selector.trim());
    return Array.from(matches, (element, index) => ({ index: index + 1, total: matches.length, ...inspectElement(element) }));
  }

  function mount(options = {}) {
    const api = { version: VERSION, collect, inspectElement, inspectElements, getCapabilities, refresh: collect };
    if (options.autoStart !== false) {
      const interval = Math.max(500, Number(options.interval) || 2000);
      api.stop = () => {
        if (api.timer) clearInterval(api.timer);
        window.removeEventListener('resize', api.listener);
        window.removeEventListener('orientationchange', api.listener);
        document.removeEventListener('fullscreenchange', api.listener);
      };
      api.listener = () => { api.latest = collect(); if (typeof options.onUpdate === 'function') options.onUpdate(api.latest); };
      api.listener(); api.timer = setInterval(api.listener, interval);
      window.addEventListener('resize', api.listener, { passive: true });
      window.addEventListener('orientationchange', api.listener, { passive: true });
      document.addEventListener('fullscreenchange', api.listener);
    }
    return api;
  }
  root.DisplayDiagnostics = { version: VERSION, collect, inspectElement, inspectElements, getCapabilities, mount };
})(typeof window !== 'undefined' ? window : globalThis);
