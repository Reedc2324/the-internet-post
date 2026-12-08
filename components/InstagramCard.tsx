import React from 'react'

interface InstagramReelProps{
  reelURL: string,
  showCaptions: boolean,
  tagline?: string,
  aspectRatio?: string
}

async function resolveReelURL(url: string): Promise<string | null>{
  try{
    let finalURL = url;

    if(url.includes("/share/")){
      const response = await fetch(url, {
        method: "GET",
        redirect: "follow",
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        },
        cache: "force-cache",
      });
      finalURL = response.url;
    }
    const match = finalURL.match(/\/(?:reel|reels|p)\/([a-zA-Z0-9_-]+)/);
    return match ? match[1] : null;
  } catch{
    return null;
  }
}

export default async function InstagramCard({
  reelURL,
  showCaptions = false,
  tagline = "",
  aspectRatio = "9/16"
}: InstagramReelProps) {
  const reelId = await resolveReelURL(reelURL);

  if(!reelId){
    return(
      <div className='rounded-xl border p-4 text-sm text-gray-500'>
        Could Not Load Instagram Reel
      </div>
    );
  }

  const embedURL = `https://instagram.com/reel/${reelId}/embed/`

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
