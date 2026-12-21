#!/usr/bin/env bash
# Additional regression suites for neumorphism-ui. Called from docs/.
set -euo pipefail

case "$1" in
  core)
    npx playwright test --config=playwright.material.config.ts composition.spec.ts cms-ref-regressions.spec.ts sidebar-regressions.spec.ts link-hub.spec.ts audit-polish.spec.ts radio-form.spec.ts --grep="runtime regressions"
    if [[ "${COMPREHENSIVE:-false}" == "true" ]]; then
      npx playwright install --with-deps firefox webkit
      # Preserve Chromium evidence before the material reporter is reused.
      if test -f test-results/material-report.json; then
        mv test-results/material-report.json test-results/runtime-regressions-report.json
      fi
      result=0
      for browser in firefox webkit; do
        MATERIAL_PHASE="sidebar-$browser" npx playwright test --config=playwright.material.config.ts sidebar-regressions.spec.ts --browser="$browser" --grep="runtime regressions" || result=1
        if test -f test-results/material-report.json; then
          mv test-results/material-report.json "test-results/sidebar-$browser-report.json"
        fi
      done
      test "$result" -eq 0
    fi
    WRANGLER_SEND_METRICS=false npm run test:cloudflare
    npm run test:browser
    ;;
  browser)
    PLATFORM_FULL_CATALOG=true npx playwright test --config=playwright.platform.config.ts
    ;;
esac
