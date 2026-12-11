import assert from 'node:assert/strict';
import { test } from 'node:test';
import { parseVideoUrl } from '../lib/video-url';
import { resolveVideoUrl } from '../lib/resolve-video-url';

const full = 'https://www.tiktok.com/@creator/video/1234567890';

test('accepts supported share links and canonicalizes full links', () => {
    for (const url of ['https://www.tiktok.com/t/ABC123/', 'https://vm.tiktok.com/ABC123/', 'https://vt.tiktok.com/ABC123/']) {
        assert.equal(parseVideoUrl(url)?.shortened, true);
    }
    assert.equal(parseVideoUrl(` ${full}?tracking=1 `)?.url, full);
    assert.equal(parseVideoUrl('https://www.instagram.com/reel/ABC_123/?tracking=1')?.platform, 'instagram');
    for (const url of ['https://tiktok.com.evil.test/t/abc/', 'https://evil.test/?tiktok.com', 'https://user:pass@www.tiktok.com/t/abc/', 'https://www.tiktok.com:8443/t/abc/', 'https://www.tiktok.com/@creator', 'file:///t/abc']) {
        assert.equal(parseVideoUrl(url), null);
    }
});

test('resolves redirects, limits loops, and rejects unsafe destinations', async (t) => {
    const calls: string[] = [];
    let redirect = full + '?tracking=1';
    t.mock.method(globalThis, 'fetch', async (url: string, options: RequestInit) => {
        calls.push(url);
        assert.equal(options.redirect, 'manual');
        return new Response(null, { status: 302, headers: { location: redirect } });
    });
    assert.equal(await resolveVideoUrl('https://vm.tiktok.com/ABC123/'), full);
    assert.equal(calls.length, 1);
    calls.length = 0;
    assert.equal(await resolveVideoUrl(full), full);
    assert.equal(calls.length, 0);
    redirect = 'http://127.0.0.1/private';
    await assert.rejects(resolveVideoUrl('https://vt.tiktok.com/ABC123/'), /Could not expand/);
    assert.equal(calls.length, 1);
    calls.length = 0;
    redirect = '/t/ABC123/';
    await assert.rejects(resolveVideoUrl('https://www.tiktok.com/t/ABC123/'), /Could not expand/);
    assert.equal(calls.length, 5);
});

test('reports unavailable or blocked TikTok without claiming the URL is invalid', async (t) => {
    t.mock.method(globalThis, 'fetch', async () => { throw new Error('network unavailable'); });
    await assert.rejects(resolveVideoUrl('https://www.tiktok.com/t/ABC123/'), /unavailable or blocked/);
});
