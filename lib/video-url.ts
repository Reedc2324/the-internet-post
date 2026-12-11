export type VideoLink = { platform: 'tiktok' | 'instagram'; url: string; shortened: boolean };

export function parseVideoUrl(value: string): VideoLink | null {
    try {
        const url = new URL(value.trim());
        if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password || url.port) return null;
        const host = url.hostname.toLowerCase();
        if (['instagram.com', 'www.instagram.com'].includes(host) && /^\/reel\/[\w-]+\/?$/.test(url.pathname)) {
            return { platform: 'instagram', url: `https://www.instagram.com${url.pathname.replace(/\/$/, '')}/`, shortened: false };
        }
        if (!['tiktok.com', 'www.tiktok.com', 'm.tiktok.com', 'vm.tiktok.com', 'vt.tiktok.com'].includes(host)) return null;
        if (/^\/@[\w.-]+\/video\/\d+\/?$/.test(url.pathname)) {
            return { platform: 'tiktok', url: `https://www.tiktok.com${url.pathname.replace(/\/$/, '')}`, shortened: false };
        }
        const shortened = ['vm.tiktok.com', 'vt.tiktok.com'].includes(host)
            ? /^\/[a-zA-Z0-9]+\/?$/.test(url.pathname)
            : /^\/t\/[a-zA-Z0-9]+\/?$/.test(url.pathname);
        if (shortened) {
            url.protocol = 'https:';
            url.hash = '';
            return { platform: 'tiktok', url: url.href, shortened: true };
        }
    } catch { /* Not a URL. */ }
    return null;
}
