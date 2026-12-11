'use client'

import InstagramCard from '@/components/InstagramCard';
import TikTokCard from '@/components/TikTokCard';
import React from 'react'
import { useEffect, useState } from 'react';
import { parseVideoUrl } from '@/lib/video-url';
import { submitVideo } from './actions';

export default function Page() {

  const [url, setUrl] = useState('')
  const [resolution, setResolution] = useState<{ input: string; url?: string; error?: string } | null>(null);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const link = parseVideoUrl(url);
  const resolved = resolution?.input === url ? resolution : null;
  const previewUrl = link?.shortened ? resolved?.url : link?.url;
  const resolving = !!link?.shortened && !resolved;

  useEffect(() => {
    if (!parseVideoUrl(url)?.shortened) return;
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const response = await fetch('/api/resolve-video', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ url }),
          signal: controller.signal,
        });
        const result = await response.json();
        if (!controller.signal.aborted) {
          setResolution({ input: url, ...(response.ok ? { url: result.url } : { error: result.error }) });
        }
      } catch {
        if (!controller.signal.aborted) setResolution({ input: url, error: 'Could not resolve this link. Check your connection or try the full video link.' });
      }
    }, 400);
    return () => { clearTimeout(timer); controller.abort(); };
  }, [url]);

  async function handleSubmit(formData: FormData) {
    setSubmitting(true);
    setMessage('');
    // Save the expanded URL so edition cards and duplicate checks use the same URL.
    if (previewUrl) formData.set('url', previewUrl);
    try {
      const result = await submitVideo(formData);
      if (result.error) setMessage(result.error);
      else {
        setUrl('');
        setResolution(null);
        setMessage('Video submitted!');
      }
    } catch {
      setMessage('Could not submit your video. Please try again.');
    } finally { setSubmitting(false); }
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
                {url.trim() && !link && <p className="text-red-500">Enter an Instagram Reel or TikTok video link.</p>}
                <input
                    type="text"
                    name="url"
                    placeholder="Enter URL!"
                    className="w-full min-w-0 border rounded-lg p-3 text-base"
                    value={url}
                    onChange={(e) => { setUrl(e.target.value); setResolution(null); setMessage(''); }}
                    disabled={submitting}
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
            <button disabled={!previewUrl || resolving || submitting} className='w-full sm:w-auto bg-blue-600 p-5 border-2 border-blue-900 rounded-xl font-bold text-xl hover:bg-blue-400 hover:scale-105 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed'>{submitting ? 'Submitting…' : 'Submit Your Video!'}</button>
            <p role="status" className="mt-3">{message}</p>
        </form>
    </div>

    <div className="w-full min-w-0 max-w-[400px] mx-auto text-center">
        {url !== "" && (
            <h2 className="text-3xl">Preview:</h2>
        )}

        {resolving && <p role="status">Resolving TikTok share link…</p>}
        {resolved?.error && <p role="alert" className="text-red-500">{resolved.error}</p>}

        {previewUrl && link?.platform === "tiktok" && (
            <TikTokCard videoURL={previewUrl} />
        )}

        {previewUrl && link?.platform === "instagram" && (
            <InstagramCard reelURL={previewUrl} showCaptions={false} />
        )}
    </div>

</div>
        </div>
  )
}
