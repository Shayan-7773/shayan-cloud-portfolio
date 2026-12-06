#!/usr/bin/env bash
set -euo pipefail

SOURCE_DIR="${1:-$(pwd)}"
WEB_ROOT="/var/www/html"

if [[ ! -f "$SOURCE_DIR/index.html" ]]; then
  echo "ERROR: index.html not found in: $SOURCE_DIR"
  echo "Usage: sudo $0 /path/to/shayan-cloud-portfolio"
  exit 1
fi

export DEBIAN_FRONTEND=noninteractive
apt-get update
apt-get install -y apache2
systemctl enable --now apache2

install -d -m 0755 "$WEB_ROOT"
find "$WEB_ROOT" -mindepth 1 -maxdepth 1 -exec rm -rf {} +
cp -a "$SOURCE_DIR"/. "$WEB_ROOT"/
chown -R www-data:www-data "$WEB_ROOT"
find "$WEB_ROOT" -type d -exec chmod 755 {} \;
find "$WEB_ROOT" -type f -exec chmod 644 {} \;
systemctl reload apache2

echo "Portfolio deployed."
echo "Check: systemctl status apache2 --no-pager"
echo "Open: http://YOUR_VM_PUBLIC_IP"
