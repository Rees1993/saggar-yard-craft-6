# One sleeping web service: Craft/Twig/Blade, Inertia SSR and TanStack Start.
FROM node:24-bookworm-slim AS node
FROM dunglas/frankenphp:1-php8.5-bookworm AS php
RUN install-php-extensions bcmath exif gd intl mbstring opcache pcntl pdo_pgsql zip \
    && apt-get update && apt-get install -y --no-install-recommends supervisor unzip git \
    && rm -rf /var/lib/apt/lists/* \
    && cp "$PHP_INI_DIR/php.ini-production" "$PHP_INI_DIR/php.ini"
COPY --from=node /usr/local/bin/node /usr/local/bin/node
COPY --from=node /usr/local/lib/node_modules /usr/local/lib/node_modules
RUN ln -s /usr/local/lib/node_modules/npm/bin/npm-cli.js /usr/local/bin/npm
COPY --from=composer:2 /usr/bin/composer /usr/local/bin/composer
WORKDIR /app

FROM php AS build
COPY composer.json composer.lock ./
RUN composer install --no-dev --no-scripts --prefer-dist --no-interaction --no-progress
COPY package.json package-lock.json ./
COPY headless/package.json headless/package-lock.json ./headless/
RUN npm ci --no-audit --no-fund && npm ci --prefix headless --no-audit --no-fund
COPY . .
# Only public configuration is available while building; secrets are runtime-only.
ARG APP_URL=https://showcase.example.com
ARG PRIMARY_SITE_URL=https://twig.showcase.example.com
ARG BLADE_URL=https://blade.showcase.example.com
ARG INERTIA_URL=https://inertia.showcase.example.com
ARG HEADLESS_URL=https://headless.showcase.example.com
ARG SHOWCASE_NAME="The Saggar Yard"
ENV APP_URL=$APP_URL PRIMARY_SITE_URL=$PRIMARY_SITE_URL BLADE_URL=$BLADE_URL \
    INERTIA_URL=$INERTIA_URL HEADLESS_URL=$HEADLESS_URL SHOWCASE_NAME=$SHOWCASE_NAME \
    VITE_TWIG_URL=$PRIMARY_SITE_URL VITE_BLADE_URL=$BLADE_URL VITE_INERTIA_URL=$INERTIA_URL \
    VITE_HEADLESS_URL=$HEADLESS_URL VITE_SHOWCASE_NAME=$SHOWCASE_NAME
RUN mkdir -p storage/framework/cache/data storage/framework/sessions storage/framework/views storage/logs \
    && composer dump-autoload --no-dev --classmap-authoritative --no-interaction \
    && npm run build && npm run build --prefix headless \
    && npm prune --omit=dev --ignore-scripts --no-audit --no-fund && rm -rf headless/node_modules \
    && rm -f bootstrap/cache/config.php bootstrap/cache/routes-*.php

FROM php AS runtime
ENV APP_ENV=production APP_DEBUG=false LOG_CHANNEL=stderr \
    PORT=8080 NODE_ENV=production XDG_CONFIG_HOME=/tmp/caddy-config XDG_DATA_HOME=/tmp/caddy-data
COPY --from=build /app /app
COPY deploy/railway/Caddyfile /etc/frankenphp/Caddyfile
COPY deploy/railway/supervisord.conf /etc/supervisor/showcase.conf
COPY deploy/railway/php.ini /usr/local/etc/php/conf.d/showcase.ini
RUN mkdir -p storage/app/public storage/app/private storage/framework/cache/data \
    storage/framework/sessions storage/framework/views storage/logs bootstrap/cache \
    /tmp/caddy-config /tmp/caddy-data \
    && chmod -R u=rwX,go=rX /app \
    && chown -R www-data:www-data storage bootstrap/cache /tmp/caddy-config /tmp/caddy-data
# Railway checks /up at deployment; do not inherit a periodic admin-port probe.
HEALTHCHECK NONE
EXPOSE 8080
ENTRYPOINT ["docker-php-entrypoint"]
CMD ["bash", "deploy/railway/start.sh"]
