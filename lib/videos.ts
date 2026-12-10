import { supabase } from "@/lib/supabase";

// Get today's date in Eastern Time
export function getEditionDate() {
    return new Date().toLocaleDateString("en-CA", {
        timeZone: "America/New_York",
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    });
}

// Get the highest voted unused videos
export async function getTopVideos(table: string, limit: number = 1) {
    const { data, error } = await supabase
        .from(table)
        .select("url, votes_for")
        .eq("used", false)
        .order("votes_for", { ascending: false })
        .limit(limit);

    if (error) {
        throw new Error(error.message);
    }

    return data;
}

// Select and assign videos to a new edition
export async function generateEdition(
    table: string,
    limit: number = 1,
    date: string = getEditionDate()
) {
    // Check if an edition already exists
    const existingVideos = await getEditionVideos(table, date);

    if (existingVideos.length > 0) {
        return existingVideos;
    }

    // Get the highest voted unused videos
    const videos = await getTopVideos(table, limit);

    if (videos.length === 0) {
        return [];
    }

    // Mark selected videos as used and assign edition date
    const { error } = await supabase
        .from(table)
        .update({
            used: true,
            edition_date: date
        })
        .in("url", videos.map(video => video.url));

    if (error) {
        throw new Error(error.message);
    }

    return videos;
}

export async function getEditionVideos(
    table: string,
    date: string = getEditionDate()
) {

    const { data, error } = await supabase
        .from(table)
        .select("url, votes_for, edition_date, used")
        .eq("edition_date", date)
        .order("votes_for", { ascending: false });

    if (error) {
        throw new Error(error.message);
    }

    return data;
}