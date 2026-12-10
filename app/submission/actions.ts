import React from 'react'
import { supabase } from '@/lib/supabase';
  
export async function submitVideo(formData: FormData) {
    const url = formData.get("url");
    const category = formData.get("category");

    if (typeof url !== "string" || typeof category !== "string") {
        throw new Error("Invalid form data");
    }

    const instagramRegex = /^https?:\/\/(?:www\.)?instagram\.com\/reel\/[A-Za-z0-9_-]+\/?(?:\?[^\s]*)?$/;

    if(!instagramRegex.test(url)){
        alert("Invalid Instagram Reel URL");
        return false;
    }

    console.log("URL:", url);
    console.log("Category:", category);

    // Database insertion will go here
    const {data, error} = await supabase
        .from(category)
        .select("url, votes_for")
        .eq("url", url)
        .maybeSingle()

    if (error) {
        throw new Error(error.message);
        return;
    }

    if(data){
        const {error} = await supabase
        .from(category)
        .update({
            votes_for: data.votes_for + 1
        })
        .eq("url", url)

        if(error){
            throw new Error(error.message)
        }

        console.log("Voted Added")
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
            throw new Error(error.message)
        }
    }

    

}
