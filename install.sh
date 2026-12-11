#!/usr/bin/env bash
set -Eeuo pipefail

# Display Diagnostics Toolkit v1.2.0 installer
# Publishes the standalone page and shared embeddable library to Apache.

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

if [[ ! -f "$SCRIPT_DIR/standalone/index.html" || ! -f "$SCRIPT_DIR/embed/display-diagnostics.js" ]]; then
  echo "Error: required standalone or embed files are missing." >&2
  exit 1
fi

if [[ "$INSTALL_DIR" != "$WEB_ROOT"/* ]]; then
  echo "Error: INSTALL_DIR must be inside WEB_ROOT." >&2
  exit 1
fi

install -d -o root -g root -m 0755 "$INSTALL_DIR" "$INSTALL_DIR/embed"

# The source page uses ../embed when opened from the repository.
# In the deployed folder, the shared library is under ./embed/.
sed 's#src="../embed/display-diagnostics.js"#src="embed/display-diagnostics.js"#' \
  "$SCRIPT_DIR/standalone/index.html" > "$INSTALL_DIR/index.html"

install -o root -g root -m 0644 \
  "$SCRIPT_DIR/embed/display-diagnostics.js" "$INSTALL_DIR/embed/display-diagnostics.js"
install -o root -g root -m 0644 "$SCRIPT_DIR/VERSION" "$INSTALL_DIR/VERSION"
chown root:root "$INSTALL_DIR/index.html"
chmod 0644 "$INSTALL_DIR/index.html"

RELATIVE_PATH="/${INSTALL_DIR#"${WEB_ROOT%/}"/}"
RELATIVE_PATH="${RELATIVE_PATH%/}/"

echo "Display Diagnostics Toolkit $(cat "$SCRIPT_DIR/VERSION" 2>/dev/null || echo 'version unknown') installed."
echo "Standalone URL: $RELATIVE_PATH"
echo "Shared JavaScript: ${RELATIVE_PATH}embed/display-diagnostics.js"
echo "Applications can load: <script src=\"/diagnostics/embed/display-diagnostics.js\"></script>"
echo "No Apache configuration or service changes were made."
