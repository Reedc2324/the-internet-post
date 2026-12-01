import "./globals.css";
import { Suspense } from "react";
import PaperDate from "@/components/PaperDate";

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
            <div className="w-[400px] m-auto">
              {/*Video card component here  */}
            </div>

            <div className="block text-right mx-auto pl-20">
              <h1 className="text-2xl font-bold">In Other News</h1>
              <hr className="border-t my-2" />
              <div className="w-[150px] text-left">
                {/*Video card component here  */}
              </div>
              <hr className="border-t my-2" />
              <div className="w-[150px] text-left">
                {/*Video card component here  */}
              </div>
            </div>
        </div>
      </div>
      <hr className="border-t-2 my-4" />
      <div className="grid grid-cols-3 w-fit m-auto justify-items-center gap-40">
        <div className="text-left w-fit">
          <h1 className="text-2xl text-center">Sports</h1>
          <div className="w-[200px] text-center">
            {/*Video card component here  */}
          </div>
        </div>
        <div className="text-center w-fit">
          <h1 className="text-2xl text-center">Tech</h1>
          <div className="w-[200px] text-center">
            {/*Video card component here  */}        
          </div>
        </div>
        <div className="text-right w-fit">
          <h1 className="text-2xl text-center">Culture</h1>
          <div className="w-[200px] text-center">
            {/*Video card component here  */}
          </div>
        </div>
      </div>
    </div>
  );
}
