#!/usr/bin/env bash
set -euo pipefail

# A fresh checkout has no generated bundle. Stay alive until the first build.
until [[ -f bootstrap/ssr/app.js ]]; do
    sleep 2
done

exec php artisan inertia:start-ssr --no-interaction
