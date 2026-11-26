<?php

namespace Tests\Feature;

use App\Support\Showcase;
use CraftCms\Cms\Cms;
use CraftCms\Cms\Config\GeneralConfig;
use Tests\TestCase;

class ShowcaseNavigationTest extends TestCase
{
    public function test_native_prefixes_and_renderer_routes_share_the_configured_boundaries(): void
    {
        $general = clone Cms::config();
        $general->cpTrigger = '/control/';
        $general->actionTrigger = '/commands/';
        $this->app->instance(GeneralConfig::class, $general);

        $this->assertSame(['control', 'commands', 'api', 'up', '.well-known', 'storage', 'build', 'vendor', 'cpresources'], Showcase::nativePathPrefixes());
        $constraint = '#^'.Showcase::reservedPaths().'$#';
        foreach (['control', 'control/entries', 'commands/graphql/api', 'storage/image.jpg', 'api'] as $path) {
            $this->assertSame(0, preg_match($constraint, $path), $path);
        }
        foreach (['control-room', 'storage-collection', 'admin', 'actions'] as $path) {
            $this->assertSame(1, preg_match($constraint, $path), $path);
        }
    }
}
