#!/usr/bin/env bash
set -euo pipefail
cd /app
: "${APP_KEY:?Set a stable APP_KEY before starting the showcase.}"
: "${APP_URL:?Set APP_URL.}"
: "${HEADLESS_URL:?Set HEADLESS_URL.}"
export CRAFT_LICENSE_KEY_PATH="${CRAFT_LICENSE_KEY_PATH:-/app/storage/license.key}"
export APP_HOST HEADLESS_HOST HEADLESS_SCHEME INERTIA_HOST SHOWCASE_PHP_HTTPS
APP_HOST=$(php -r 'echo parse_url(getenv("APP_URL"), PHP_URL_HOST);')
HEADLESS_HOST=$(php -r 'echo parse_url(getenv("HEADLESS_URL"), PHP_URL_HOST);')
HEADLESS_SCHEME=$(php -r 'echo parse_url(getenv("HEADLESS_URL"), PHP_URL_SCHEME);')
INERTIA_HOST=$(php -r 'echo parse_url(getenv("INERTIA_URL") ?: "", PHP_URL_HOST);')
SHOWCASE_PHP_HTTPS=off
if [[ $APP_URL == https://* ]]; then
    SHOWCASE_PHP_HTTPS=on
fi
# Railway mounts an empty persistent volume over storage on the first boot.
mkdir -p storage/app/public storage/app/private storage/framework/cache/data \
    storage/framework/sessions storage/framework/views storage/logs bootstrap/cache \
    /tmp/caddy-config /tmp/caddy-data
chown -R www-data:www-data storage bootstrap/cache /tmp/caddy-config /tmp/caddy-data
php artisan storage:link --force --no-interaction
# OAuth keys belong on the volume, never in the image or a pre-deploy container.
if [[ ! -s storage/oauth-private.key || ! -s storage/oauth-public.key ]]; then
    if [[ -e storage/oauth-private.key || -e storage/oauth-public.key ]]; then
        echo 'Incomplete OAuth key pair; restore both keys instead of rotating them on boot.' >&2
        exit 1
    fi
    php artisan passport:keys --no-interaction
fi
chown www-data:www-data storage/oauth-*.key
chmod 600 storage/oauth-private.key
php artisan optimize --no-interaction
chown -R www-data:www-data storage bootstrap/cache
exec supervisord -c /etc/supervisor/showcase.conf
