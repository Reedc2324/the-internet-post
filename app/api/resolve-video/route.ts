import { resolveVideoUrl } from '@/lib/resolve-video-url';

export async function POST(request: Request) {
    try {
        const { url } = await request.json();
        if (typeof url !== 'string' || url.length > 2048) {
            return Response.json({ error: 'Enter a valid video link.' }, { status: 400 });
        }
        return Response.json({ url: await resolveVideoUrl(url) });
    } catch (error) {
        return Response.json({ error: error instanceof Error ? error.message : 'Could not resolve this link.' }, { status: 400 });
    }
}
