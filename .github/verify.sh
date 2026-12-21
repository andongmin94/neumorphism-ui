#!/usr/bin/env bash
# Run from the repository root. The workflow selects the stage and browser profile.
set -euo pipefail

case "$1" in
  registry)
    cd registry
    npm run lint
    npm run build
    npm run sync:docs
    npm test
    npm run check:generated
    ;;
  docs)
    cd docs
    node --test scripts/verify-deployment.test.mjs scripts/check-build-budget.test.mjs
    npm run lint
    npm run typecheck:site
    npm run build:site
    npm run check:budget
    ;;
  core)
    cd docs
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
  consumers)
    if [[ "${COMPREHENSIVE:-false}" == true ]]; then
      npm run consumer:verify --prefix registry
    else
      npm run consumer:verify --prefix registry -- --smoke
    fi
    ;;
  generated)
    npm run check:generated --prefix registry
    ;;
  browser)
    cd docs
    PLATFORM_FULL_CATALOG=true npx playwright test --config=playwright.platform.config.ts
    ;;
  independent)
    node registry/scripts/verify-independent-items.mjs --shard="$2"
    ;;
  *)
    echo "Unknown verification stage: $1" >&2
    exit 1
    ;;
esac
