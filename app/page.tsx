import "./globals.css";
import { Suspense } from "react";
import PaperDate from "@/components/PaperDate";
import CategoryVideo from "@/components/CategoryVideo";
import Link from "next/link";

export default function Home() {

  return (
    <div>
      <h1 className="text-4xl sm:text-5xl lg:text-6xl text-center m-auto font-serif font-bold py-4 sm:py-6 bg-paper">The Internet Post</h1>
      <p className="text-base sm:text-xl text-center m-auto font-serif">All of the trends. None of the doomscrolling</p>

      <hr className="border-t-2 text-ink my-4" />

      <div className="flex">
        <Suspense fallback={<p className="text-left m-auto">Loading Todays Date...</p>}>
          <PaperDate />
        </Suspense>
        <Link href="/about" className="text-right m-auto text-blue-500">About</Link>
      </div>
      

      <hr className="border-t-2 text-ink my-4" />

      <div className="w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-start w-full gap-8 lg:gap-12">
            <div className="w-full min-w-0 max-w-[400px] mx-auto h-fit">
              <h2 className="text-3xl font-serif font-bold py-2 text-left">Todays Edition</h2>
              <hr className="border-t my-2" />
              <Suspense fallback={<p>Loading Video</p>}>
                <CategoryVideo table={"featured"} tagline="Todays Top Video" rank={1} />
              </Suspense>
            </div>

            <div className="w-full min-w-0 max-w-[400px] mx-auto text-left">
              <h2 className="text-3xl font-serif font-bold py-2 text-left">In Other News</h2>
              <hr className="border-t my-2" />
              <div className="w-full min-w-0 text-left">
                <Suspense fallback={<p>Loading Video</p>}>
                  <CategoryVideo table={"featured"} tagline="Making Headlines" rank={2}/>
                </Suspense>
              </div>
              <hr className="border-t my-2" />
              <div className="w-full min-w-0 text-left">
                <Suspense fallback={<p>Loading Video</p>}>
                  <CategoryVideo table={"featured"} tagline="Worth the Watch" rank={3}/>
                </Suspense>
              </div>
            </div>
        </div>
      </div>
      <hr className="border-t-2 my-4" />
      <div className="grid grid-cols-1 xl:grid-cols-3 w-full m-auto justify-items-center gap-8">
        <div className="text-left w-full min-w-0 max-w-[400px]">
          <h1 className="text-2xl text-center">Sports</h1>
          <div className="w-full text-center">
            <Suspense fallback={<p>Loading Video</p>}>
              <CategoryVideo table={"sports"} tagline="Top Sports Video"/>
            </Suspense>
          </div>
        </div>
        <div className="text-center w-full min-w-0 max-w-[400px]">
          <h1 className="text-2xl text-center">Tech</h1>
          <div className="w-full text-center">
            <Suspense fallback={<p>Loading Video</p>}>
              <CategoryVideo table={"tech"} tagline="Top Tech Video"/>
            </Suspense>        
          </div>
        </div>
        <div className="text-right w-full min-w-0 max-w-[400px]">
          <h1 className="text-2xl text-center">Culture</h1>
          <div className="w-full text-center">
            <Suspense fallback={<p>Loading Video</p>}>
              <CategoryVideo table={"culture"} tagline="Top Culture Video"/>
            </Suspense>
          </div>
        </div>
      </div>
      <hr className="border-t my-2" />
      <div className="text-center">
        <h3>Want to submit your own video?</h3>
        <a href="/submission" className="inline-flex min-h-11 items-center text-blue-600 text-center underline">Submit one here!</a>
      </div>
    </div>
  );
}
