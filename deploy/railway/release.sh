#!/usr/bin/env bash
set -euo pipefail
cd /app
# Database connectivity/migrations must succeed, even on the initial empty database.
php artisan migrate --force --no-interaction
# Pre-deploy containers have no volume. Initial CMS install/import is a separate step.
if php artisan craft:install:check --no-interaction; then
    php artisan craft:up --noBackup --no-interaction
fi
