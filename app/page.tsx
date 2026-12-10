import "./globals.css";
import { Suspense } from "react";
import PaperDate from "@/components/PaperDate";
import CategoryVideo from "@/components/CategoryVideo";

export default function Home() {

  return (
    <div>
      <h1 className="text-6xl text-center m-auto font-serif font-bold py-6 bg-paper">The Internet Post</h1>
      <p className="text-xl text-center m-auto font-serif">All of the trends. None of the doomscrolling</p>

      <hr className="border-t-2 text-ink my-4" />

      <Suspense fallback={<p>Loading Todays Date...</p>}>
        <PaperDate />
      </Suspense>

      <hr className="border-t-2 text-ink my-4" />

      <div className="w-full">
        <h1 className="text-3xl font-serif font-bold py-2">Todays Edition</h1>
        <hr className="border-t my-2 w-1/2" />


        <div className="flex justify-between items-start w-full gap-8">
            <div className="w-[400px] mx-auto h-fit">
              <Suspense fallback={<p>Loading Video</p>}>
                <CategoryVideo table={"featured"} tagline="Todays Top Video" rank={1} />
              </Suspense>
            </div>

            <div className="block text-right mx-auto pl-20">
              <h1 className="text-2xl font-bold">In Other News</h1>
              <hr className="border-t my-2" />
              <div className="w-[150px] text-left">
                <Suspense fallback={<p>Loading Video</p>}>
                  <CategoryVideo table={"featured"} tagline="Making Headlines" rank={2}/>
                </Suspense>
              </div>
              <hr className="border-t my-2" />
              <div className="w-[150px] text-left">
                <Suspense fallback={<p>Loading Video</p>}>
                  <CategoryVideo table={"featured"} tagline="Worth the Watch" rank={3}/>
                </Suspense>
              </div>
            </div>
        </div>
      </div>
      <hr className="border-t-2 my-4" />
      <div className="grid grid-cols-3 w-fit m-auto justify-items-center gap-40">
        <div className="text-left w-fit">
          <h1 className="text-2xl text-center">Sports</h1>
          <div className="w-[200px] text-center">
            <Suspense fallback={<p>Loading Video</p>}>
              <CategoryVideo table={"sports"} tagline="Top Sports Video"/>
            </Suspense>
          </div>
        </div>
        <div className="text-center w-fit">
          <h1 className="text-2xl text-center">Tech</h1>
          <div className="w-[200px] text-center">
            <Suspense fallback={<p>Loading Video</p>}>
              <CategoryVideo table={"tech"} tagline="Top Tech Video"/>
            </Suspense>        
          </div>
        </div>
        <div className="text-right w-fit">
          <h1 className="text-2xl text-center">Culture</h1>
          <div className="w-[200px] text-center">
            <Suspense fallback={<p>Loading Video</p>}>
              <CategoryVideo table={"culture"} tagline="Top Culture Video"/>
            </Suspense>
          </div>
        </div>
      </div>
      <hr className="border-t my-2" />
      <div className="text-center">
        <h3>Want to submit your own video?</h3>
        <a href="/submission" className="text-blue-600 text-center">Submit one here!</a>
      </div>
    </div>
  );
}
