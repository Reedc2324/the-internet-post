import React from 'react'

interface InstagramReelProps{
  reelURL: string,
  showCaptions: boolean,
  tagline?: string,
  aspectRatio?: string
}

export default function InstagramCard({
    reelURL,
    showCaptions = false,
    tagline = "",
    aspectRatio = "9/16"
}: InstagramReelProps) {

    const reelId = reelURL.match(/\/reel\/([\w-]+)/)?.[1];

    if (!reelId) {
        return (
            <div className="rounded-xl border p-4 text-sm text-gray-500">
                Could Not Load Instagram Reel
            </div>
        );
    }

    const embedURL = `https://www.instagram.com/reel/${reelId}/embed/`;

  return(
    <div className="flex flex-col items-center w-full my-4">
    <iframe
        src={embedURL}
        style={{
            width: "100%",
            minWidth: "326px",
            height: "500px",
        }}
        scrolling="no"
        allowFullScreen
        allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
        className="relative z-10 border-0 rounded-2xl"
    />

    <h2 className="font-bold font-serif text-center text-xl mt-2">
        {tagline}
    </h2>
</div>
  )
}
