import { getEditionVideos } from "@/lib/videos";
import TikTokCard from "./TikTokCard";
import InstagramCard from "./InstagramCard";
import { connection } from "next/server";

interface CategoryProps{
    table: string;
    tagline?: string;
    aspectRatio?: string;
    rank?: number;
}


export default async function CategoryVideo({
    table,
    tagline,
    aspectRatio = "9/16",
    rank = 1,
}: CategoryProps) {
    await connection();

    const videos = await getEditionVideos(table)
    
    const index = rank-1;

    if (videos.length === 0) {
        return <p>No videos available!</p>
    }else if (rank < 1 || videos.length < rank) {
        return <p>No videos left!</p>;
    }

    const videoURLString = videos[index].url

    if(videoURLString.includes("tiktok")){
        return(
            <TikTokCard videoURL={videos[index].url} tagline={tagline} aspectRatio={aspectRatio} />
        )
    }else if(videoURLString.includes("instagram")){
        return(
            <InstagramCard reelURL={videos[index].url} tagline={tagline} aspectRatio={aspectRatio} showCaptions={false}/>
        )
    }
}
