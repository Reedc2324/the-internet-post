import { parseVideoUrl } from './video-url';

const resolutionError = 'Could not expand this TikTok share link. TikTok may be unavailable or blocked.';

export async function resolveVideoUrl(input: string): Promise<string> {
    let link = parseVideoUrl(input);
    if (!link) throw new Error('Enter an Instagram Reel or TikTok video link.');
    if (!link.shortened) return link.url;

    const signal = AbortSignal.timeout(8000);
    try {
        for (let hop = 0; hop < 5; hop++) {
            // Validate every destination before fetching; never follow arbitrary redirects.
            const response = await fetch(link.url, { redirect: 'manual', cache: 'no-store', signal });
            await response.body?.cancel();
            if (![301, 302, 303, 307, 308].includes(response.status)) break;
            const location = response.headers.get('location');
            if (!location) break;
            const next = parseVideoUrl(new URL(location, link.url).href);
            if (!next || next.platform !== 'tiktok') break;
            if (!next.shortened) return next.url;
            link = next;
        }
    } catch { /* Return a useful error for blocked networks and timeouts. */ }
    throw new Error(resolutionError);
}
