#!/usr/bin/env bash
set -Eeuo pipefail

# Display Diagnostics Toolkit v1.0.0 installer
# Publishes the static standalone application; no server-side runtime required.

SCRIPT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
WEB_ROOT="${WEB_ROOT:-/var/www/html}"
INSTALL_DIR="${INSTALL_DIR:-${WEB_ROOT%/}/diagnostics}"

if [[ "${EUID}" -ne 0 ]]; then
  echo "Error: run this installer with sudo: sudo $0" >&2
  exit 1
fi

if [[ ! -d "$WEB_ROOT" ]]; then
  echo "Error: Apache document root does not exist: $WEB_ROOT" >&2
  echo "This installer does not install or configure Apache." >&2
  exit 1
fi

if [[ ! -f "$SCRIPT_DIR/standalone/index.html" ]]; then
  echo "Error: missing standalone/index.html in the project directory." >&2
  exit 1
fi

if [[ ! -f "$SCRIPT_DIR/embed/display-diagnostics.js" ]]; then
  echo "Error: missing embed/display-diagnostics.js in the project directory." >&2
  exit 1
fi

if [[ "$INSTALL_DIR" != "$WEB_ROOT"/* ]]; then
  echo "Error: INSTALL_DIR must be inside WEB_ROOT." >&2
  exit 1
fi

install -d -o root -g root -m 0755 "$INSTALL_DIR" "$INSTALL_DIR/embed"
install -o root -g root -m 0644 \
  "$SCRIPT_DIR/standalone/index.html" "$INSTALL_DIR/index.html"
install -o root -g root -m 0644 \
  "$SCRIPT_DIR/embed/display-diagnostics.js" "$INSTALL_DIR/embed/display-diagnostics.js"

RELATIVE_PATH="/${INSTALL_DIR#"${WEB_ROOT%/}"/}"
RELATIVE_PATH="${RELATIVE_PATH%/}/"

echo "Display Diagnostics Toolkit $(cat "$SCRIPT_DIR/VERSION" 2>/dev/null || echo 'version unknown') installed."
echo "Location: $INSTALL_DIR"
echo "URL path: $RELATIVE_PATH"
echo "No Apache configuration or service changes were made."
