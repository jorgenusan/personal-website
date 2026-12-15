#!/usr/bin/env bash
# Renders the ATS-friendly CVs (cv/cv-*.html) to PDF in public/ with headless Chrome.
set -euo pipefail

cd "$(dirname "$0")"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"

for lang in en es; do
  "$CHROME" --headless --disable-gpu --no-pdf-header-footer \
    --print-to-pdf="../public/jorge_nunez_santiago_cv_${lang}.pdf" \
    "file://$PWD/cv-${lang}.html" 2>/dev/null
  echo "public/jorge_nunez_santiago_cv_${lang}.pdf"
done

# Keep the old URL working (it may be linked from elsewhere): it serves the English CV.
cp ../public/jorge_nunez_santiago_cv_en.pdf ../public/jorge_nunez_santiago_cv.pdf
