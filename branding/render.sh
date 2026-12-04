#!/bin/sh
# Renders share image and PNG icons from branding/*.html with headless Chrome.
set -e
cd "$(dirname "$0")/.."
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
shot() { "$CHROME" --headless=new --disable-gpu --hide-scrollbars --allow-file-access-from-files \
  --default-background-color=00000000 --force-device-scale-factor=1 \
  --window-size="$2,$3" --screenshot="$PWD/public/$1" "file://$PWD/branding/$4" >/dev/null 2>&1; }
shot og-image.png 1200 630 og-image.html
shot icon-512.png 512 512 icon.html
# Chrome can't open windows this small, so downscale the 512px render.
for s in 180:apple-touch-icon 192:icon-192 32:favicon-32; do
  sips -z "${s%%:*}" "${s%%:*}" public/icon-512.png --out "public/${s#*:}.png" >/dev/null
done
