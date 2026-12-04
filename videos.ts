import { supabase } from "./supabase"

import React from 'react'

export async function getTopVideos(table: string, limit: number = 1) {
  const { data, error} = await supabase
    .from(table)
    .select("url, votes_for")
    .order("votes_for", {ascending: false})
    .limit(limit)

  if(error){
    throw new Error(error.message);
  }

  return data;
}
