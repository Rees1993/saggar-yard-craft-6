<?php

/**
 * General Configuration
 *
 * All of your system's general configuration settings go in here. You can see a
 * list of the available settings in vendor/craftcms/cms/src/Config/GeneralConfig.php.
 *
 * @see GeneralConfig
 * @link https://craftcms.com/docs/6.x/
 */

use CraftCms\Cms\Config\GeneralConfig;

return GeneralConfig::create()
    // Set the default week start day for date pickers (0 = Sunday, 1 = Monday, etc.)
    ->defaultWeekStartDay(1)
    // Preload Single entries as Twig variables
    ->preloadSingles()
    // Prevent user enumeration attacks
    ->preventUserEnumeration()
    // Prevent the front-end Login page
    ->loginPath(false)
    // Pin control panel URLs (incl. emails/queue jobs) to the landing host instead of the
    // request host — the CP answers on every renderer host, links shouldn't vary.
    ->baseCpUrl(env('APP_URL'))
    // @webroot alias (unused by Craft 6 itself; handy for filesystem config)
    ->aliases([
        '@webroot' => public_path(),
    ]);
