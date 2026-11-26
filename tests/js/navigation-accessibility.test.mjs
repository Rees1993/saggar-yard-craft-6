import assert from 'node:assert/strict';
import test from 'node:test';
import { setupNavigationAccessibility } from '../../resources/js/inertia/navigation-accessibility.ts';

function browser(t) {
    const listeners = new Map();
    const frames = new Map();
    const elements = new Map();
    let nextFrame = 0;
    class Element {
        constructor(id = '', editable = false) { this.id = id; this.editable = editable; }
        matches() { return this.editable; }
        setAttribute(name, value) { this[name] = value; }
        append(child) { this.child = child; }
        focus(options) { document.activeElement = this; this.focusOptions = options; }
        remove() { this.removed = true; }
    }
    const body = new Element();
    const heading = { textContent: 'Exhibitions' };
    const document = {
        body, activeElement: body, title: 'Previous title',
        createElement: () => new Element(),
        getElementById: id => elements.get(id),
        querySelector: selector => selector === 'main h1' ? heading : null,
    };
    const globals = { document, HTMLElement: Element, window: { location: new URL('https://museum.example/search') },
        requestAnimationFrame: callback => { frames.set(++nextFrame, callback); return nextFrame; },
        cancelAnimationFrame: id => frames.delete(id) };
    for (const [key, value] of Object.entries(globals)) {
        const original = Object.getOwnPropertyDescriptor(globalThis, key);
        Object.defineProperty(globalThis, key, { configurable: true, writable: true, value });
        t.after(() => original ? Object.defineProperty(globalThis, key, original) : delete globalThis[key]);
    }
    const cleanup = setupNavigationAccessibility({ on: (name, callback) => { listeners.set(name, callback); return () => listeners.delete(name); } });
    const main = new Element('main'); elements.set('main', main);
    return { document, body, heading, main, elements, Element, listeners, cleanup,
        before: () => listeners.get('before')(),
        navigate: (url, type = 'visit', errors = {}) => {
            listeners.get('navigate')({ detail: { type, page: { url, props: { errors } } } });
            for (const [id, callback] of frames) { frames.delete(id); callback(); }
        } };
}

test('page visits focus main without scrolling and announce the rendered heading', t => {
    const b = browser(t);
    b.navigate('/exhibitions');
    assert.equal(b.document.activeElement, b.main);
    assert.deepEqual(b.main.focusOptions, { preventScroll: true });
    assert.equal(b.body.child.textContent, 'Exhibitions');
    assert.equal(b.body.child.role, 'status');
});

test('search updates restore a replaced input and announce the result count', t => {
    const b = browser(t);
    b.document.activeElement = new b.Element('search-query', true);
    b.before();
    const replacement = new b.Element('search-query', true);
    b.elements.set('search-query', replacement);
    b.document.querySelector = selector => selector.includes('Search results') ? { textContent: '5 results for “clay”' } : b.heading;
    b.navigate('/search?q=clay');
    assert.equal(b.document.activeElement, replacement);
    assert.equal(b.body.child.textContent, '5 results for “clay”');
});

for (const [label, url, type, errors] of [
    ['initial loading', '/search', 'initial', {}],
    ['validation errors', '/search', 'visit', { q: 'Please check your search.' }],
    ['fragment navigation', '/exhibitions#collection', 'visit', {}],
    ['history with retained focus', '/exhibitions', 'history', {}],
]) {
    test(`${label} does not steal focus`, t => {
        const b = browser(t);
        const focused = new b.Element('search-query', true);
        b.document.activeElement = focused;
        b.navigate(url, type, errors);
        assert.equal(b.document.activeElement, focused);
    });
}

test('history without retained focus returns focus to main without scrolling', t => {
    const b = browser(t);
    b.navigate('/exhibitions', 'history');
    assert.equal(b.document.activeElement, b.main);
    assert.deepEqual(b.main.focusOptions, { preventScroll: true });
});

test('cleanup removes navigation listeners and the announcement region', t => {
    const b = browser(t);
    b.cleanup();
    assert.equal(b.listeners.size, 0);
    assert.equal(b.body.child.removed, true);
});
