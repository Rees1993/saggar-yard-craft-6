import assert from 'node:assert/strict';
import test from 'node:test';
import { assertBuiltAssets, hasDevelopmentAssets } from '../../scripts/quality/runtime.mjs';

test('built renderer resources are accepted, including ordinary query text', () => {
    const resources = [
        'https://inertia.example/build/assets/app-a1b2.js',
        'https://headless.example/assets/inter-tight-latin.woff2',
        'https://headless.example/search?q=/@vite/client',
    ];
    assert.equal(hasDevelopmentAssets(resources), false);
    assert.doesNotThrow(() => assertBuiltAssets(resources));
});

for (const resource of [
    'https://headless.example/@vite/client',
    'https://headless.example/@react-refresh',
    '/@vite/client?version=8',
    'https://root.example:5173/resources/js/museum.js',
]) {
    test(`rejects loaded development resources: ${resource}`, () => {
        // TanStack imports the client indirectly: it need not appear in a script src.
        const resources = ['https://headless.example/assets/app.css', resource];
        assert.equal(hasDevelopmentAssets(resources), true);
        assert.throws(() => assertBuiltAssets(resources), /Development assets detected/);
    });
}

for (const resources of [undefined, [], [undefined], ['']]) {
    test(`missing resource evidence is rejected: ${JSON.stringify(resources)}`, () => {
        assert.throws(() => assertBuiltAssets(resources), /Missing network resource evidence/);
    });
}
