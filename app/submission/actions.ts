'use server'

import { resolveVideoUrl } from '@/lib/resolve-video-url';
import { supabase } from '@/lib/supabase';
  
export async function submitVideo(formData: FormData) {
    const inputUrl = formData.get("url");
    const category = formData.get("category");

    if (typeof inputUrl !== "string" || typeof category !== "string") {
        throw new Error("Invalid form data");
    }

    if (!['featured', 'sports', 'tech', 'culture'].includes(category)) {
        return { error: 'Choose a valid category.' };
    }
    let url: string;
    try {
        url = await resolveVideoUrl(inputUrl);
    } catch (error) {
        return { error: error instanceof Error ? error.message : 'Could not resolve this link.' };
    }

    // Database insertion will go here
    const {data, error} = await supabase
        .from(category)
        .select("url, votes_for")
        .eq("url", url)
        .maybeSingle()

    if (error) {
        return { error: 'Could not submit your video. Please try again.' };
    }

    if(data){
        const {error} = await supabase
        .from(category)
        .update({
            votes_for: data.votes_for + 1
        })
        .eq("url", url)

        if(error){
            return { error: 'Could not submit your video. Please try again.' };
        }


    } else{
        const submit_date = new Date().toISOString().split("T")[0];
        const {error} = await supabase
        .from(category)
        .insert({
            url: url,
            votes_for: 1,
            used: false,
            date_submitted: submit_date
        })

        if(error){
            return { error: 'Could not submit your video. Please try again.' };
        }
    }

    

    return { success: true };
}
