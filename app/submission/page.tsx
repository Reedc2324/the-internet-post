'use client'

import InstagramCard from '@/components/InstagramCard';
import TikTokCard from '@/components/TikTokCard';
import React from 'react'
import { useState } from 'react';
import { submitVideo } from './actions';

export default function Page() {

  const [url, setUrl] = useState('')
  const instagramRegex = /^https?:\/\/(?:www\.)?instagram\.com\/reel\/[A-Za-z0-9_-]+\/?(?:\?[^\s]*)?$/;


  async function handleSubmit(formData : FormData) {
    if (await submitVideo(formData) == false){
        setUrl("");
    }else{
        setUrl("")
    }
  }
  return (
    <div>
      <div>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl text-center m-auto font-serif font-bold py-4 sm:py-6 bg-paper">The Internet Post</h1>
        <p className="text-base sm:text-xl text-center m-auto font-serif">All of the trends. None of the doomscrolling</p>
        <hr className="border-t-2 text-ink my-4" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 w-full gap-8 lg:gap-10 items-start">

    <div className="w-full min-w-0">
        <a className="inline-flex min-h-11 items-center underline" href='../'>&larr; Back to todays edition</a>
        <h1 className="text-3xl">Submit your video!</h1>
        <p>Enter your video&apos;s URL</p>

        <form action={handleSubmit} className="py-10">
            <div>
                <h2 className="text-3xl font-bold">URL:</h2>
                {!url.includes("instagram.com") && !url.includes("tiktok.com") && url != "" &&
                    <p className='text-red-500'>Enter an Instagram Reel or a Tiktok</p>
                }
                {!instagramRegex.test(url) && url != "" &&
                    <p className='text-red-500'>Invalid Link</p>
                }
                <input
                    type="text"
                    name="url"
                    placeholder="Enter URL!"
                    className="w-full min-w-0 border rounded-lg p-3 text-base"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                />
            </div>

            <div className="my-10">
                <h2 className="text-3xl font-bold">Category</h2>
                <select
                    id="category-selection"
                    name="category"
                    className="block w-full sm:w-auto max-w-full border rounded-lg p-3 text-base"
                >
                    <option value="featured">None</option>
                    <option value="sports">Sports</option>
                    <option value="tech">Tech</option>
                    <option value="culture">Culture</option>
                </select>
            </div>
            <button className='w-full sm:w-auto bg-blue-600 p-5 border-2 border-blue-900 rounded-xl font-bold text-xl hover:bg-blue-400 hover:scale-105 cursor-pointer'>Submit Your Video!</button>
        </form>
    </div>

    <div className="w-full min-w-0 max-w-[400px] mx-auto text-center">
        {url !== "" && (
            <h2 className="text-3xl">Preview:</h2>
        )}

        {url.includes("tiktok.com") && (
            <TikTokCard videoURL={url} />
        )}

        {url.includes("instagram.com") && (
            <InstagramCard reelURL={url} showCaptions={false} />
        )}
    </div>

</div>
        </div>
  )
}
