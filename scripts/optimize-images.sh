#!/bin/sh
# Creates the WebP files used by the app from the provided PNGs. The PNGs are not changed.
# Requires cwebp (macOS: brew install webp).
set -eu
cd "$(dirname "$0")/../assets"
mkdir -p optimized

for name in card-pisa card-sagrada-familia card-fallingwater card-saint-basils; do
  for width in 480 900; do
    cwebp -quiet -q 80 -m 6 -resize "$width" 0 "$name.png" -o "optimized/$name-$width.webp"
  done
done

for name in profile-1 profile-2 profile-3; do
  cwebp -quiet -q 85 -m 6 "$name.png" -o "optimized/$name.webp"
done
