import assert from 'node:assert/strict';
import test from 'node:test';
import { isSitePageLink } from '../../resources/js/ui/site-navigation.ts';

const home = 'https://inertia.example/';
const nativePaths = ['admin', 'actions', 'api', 'up', '.well-known', 'storage', 'build', 'vendor', 'cpresources'];

for (const [label, href, expected] of [
    ['home', '/', true],
    ['CMS page', '/about/history', true],
    ['same-origin page', 'https://inertia.example/events/kiln-side-tour', true],
    ['search pagination', '/search?q=clay&page=2', true],
    ['prefix boundary', '/storage-collection', true],
    ['file-like query', '/search?q=guide.pdf', true],
    ['dotted editorial slug', '/news/kiln.house', true],
    ['numbered edition', '/exhibitions/making.2026', true],
    ['storage media', '/storage/images/pottery.jpg', false],
    ['storage without a file extension', '/storage/download/123', false],
    ['root media', '/museum-guide.pdf', false],
    ['media suffix', '/museum-guide.PDF?download=1#page=2', false],
    ['encoded reserved prefix', '/%73torage/images/pottery.jpg', false],
    ['control panel', '/admin', false],
    ['control panel child', '/admin/entries', false],
    ['action', '/actions/graphql/api', false],
    ['API', '/api', false],
    ['health check', '/up', false],
    ['build', '/build/assets/app.js', false],
    ['vendor', '/vendor/craft/app', false],
    ['well-known', '/.well-known/example', false],
    ['external', 'https://outside.example/about', false],
    ['different port', 'https://inertia.example:8443/about', false],
    ['mail', 'mailto:museum@example.com', false],
    ['telephone', 'tel:0123456789', false],
    ['local fragment', '#exhibitions', false],
    ['malformed URL', 'https://[', false],
    ['malformed path escape', '/bad%path', false],
]) {
    test(label, () => assert.equal(isSitePageLink(href, home, nativePaths), expected));
}

test('configured CP/action prefixes replace the defaults', () => {
    const paths = ['control', 'commands'];
    assert.equal(isSitePageLink('/control/entries', home, paths), false);
    assert.equal(isSitePageLink('/commands/graphql/api', home, paths), false);
    assert.equal(isSitePageLink('/admin', home, paths), true);
    assert.equal(isSitePageLink('/actions', home, paths), true);
    assert.equal(isSitePageLink('/control-room', home, paths), true);
});
