interface TikTokProps {
    videoURL: string;
    autoplay?: boolean;
    loop?: boolean;
    aspectRatio?: string;
    tagline?: string
}

export default function TikTokCard({
    videoURL,
    autoplay = false,
    loop = false,
    aspectRatio = "9 / 16",
    tagline = ""
}: TikTokProps) {

    const videoId = videoURL.match(/\/video\/(\d+)/)?.[1];
    const username = videoURL.match(/@([\w.]+)/)?.[1];

    if (!videoId) {
        return <p className="text-red-500">Invalid TikTok URL</p>;
    }

    const params = new URLSearchParams({
        autoplay: autoplay ? "1" : "0",
        loop: loop ? "1" : "0",
        rel: "0",
    });

    return (
        <div className="block justify-left my-4 rounded-md w-full">
            <iframe
                src={`https://www.tiktok.com/player/v1/${videoId}?${params.toString()}`}
                className="relative z-10 border-0 rounded-3xl w-full"
                style={{aspectRatio}}
                allow="autoplay; fullscreen; encrypted-media"
                allowFullScreen
                loading="lazy"
                title="TikTok Video"
            />
            <h2 className="font-bold text-center text-x">{tagline}</h2>
            <a className="block text-center font-bold font-serif text-sm" href={`https://www.tiktok.com/@${username}`}>Creator: @{username}</a>
        </div>
    );
}