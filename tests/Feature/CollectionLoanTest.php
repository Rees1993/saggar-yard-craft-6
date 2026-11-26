<?php

namespace Tests\Feature;

use PHPUnit\Framework\Attributes\Group;
use Symfony\Component\Process\Process;
use Tests\TestCase;

#[Group('showcase-live')]
class CollectionLoanTest extends TestCase
{
    public function test_native_eloquent_element_bridge_and_control_panel_registration(): void
    {
        if (getenv('IS_DDEV_PROJECT') !== 'true') {
            $this->markTestSkipped('Run inside DDEV with the collection_loans migration applied.');
        }
        $process = new Process([PHP_BINARY, base_path('tests/Fixtures/eloquent-collection-loan.php')], base_path(), ['APP_ENV' => 'local', 'DB_CONNECTION' => false, 'DB_DATABASE' => false, 'DB_URL' => false]);
        $process->setTimeout(60)->mustRun();
        $result = json_decode($process->getOutput(), true, flags: JSON_THROW_ON_ERROR);
        $this->assertTrue($result['rowCountRestored']);
        $this->assertTrue($result['registered']);
        $this->assertTrue($result['modelCreatesElement']);
        $this->assertSame(['Fictional stoneware bowl', 'Imaginary Museum', '2027-03-01'], $result['modelAttributes']);
        $this->assertSame('Fictional stoneware bowl', $result['label']);
        $this->assertStringContainsString('/admin/collection-loans/', $result['cpUrl']);
        $this->assertNull($result['publicUrl']);
        $this->assertSame([true, true, true], $result['nativeRoutes']);
        $this->assertSame('Another Imaginary Museum', $result['modelUpdate']);
        $this->assertTrue($result['elementSaved']);
        $this->assertSame(['Updated fictional bowl', '2027-04-12'], $result['elementUpdatesModel']);
        $this->assertTrue($result['elementCreated']);
        $this->assertTrue($result['createdModel']);
        $this->assertFalse($result['invalidSaved']);
        $this->assertContains('object_title', $result['invalidErrors']);
        $this->assertFalse($result['invalidDateSaved']);
        $this->assertContains('due_date', $result['invalidDateErrors']);
    }
}
