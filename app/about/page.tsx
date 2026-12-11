import Link from "next/link";

export const metadata = {
    title: "About | The Internet Post",
    description: "What The Internet Post is and how it works",
};

export default function AboutPage() {
    return (
        <div>
            <div>
                <h1 className="text-6xl text-center m-auto font-serif font-bold py-6 bg-paper">The Internet Post</h1>
                <p className="text-xl text-center m-auto font-serif">All of the trends. None of the doomscrolling</p>
                <hr className="border-t-2 text-ink my-4" />
            </div>

            <div className="max-w-3xl mx-auto px-5">
                <Link href="/">&larr; Back to todays edition</Link>

                <h1 className="text-3xl font-bold font-serif py-2 mt-4">About Us</h1>
                <hr className="border-t my-2 w-1/2" />

                <h2 className="text-2xl font-bold mt-6">What is The Internet Post?</h2>
                <div className="mt-2 space-y-6 leading-relaxed">
                    <p>
                        Are you tired of endlessly scrolling and want to just put the phone down?
                        Do you also want to stay in the loop and stay hip? This is your place!
                    </p>

                    <p>
                        The Internet Post is a one stop shop for all your trending news and videos!
                        Users who do scroll can come here and contribute their best clips from
                        TikTok and Instagram into one front page!
                    </p>

                    <p>
                        Throughout the day and week everyone can vote on the videos they think are
                        the most trendy or funny and those get posted to the front, so YOU can stay
                        locked in instead of scrolling and frying your brain!
                    </p>
                </div>

                <h2 className="text-2xl font-bold mt-6">How an edition works</h2>
                <p className="mt-2 leading-relaxed">
                    Every edition has a Top Video, a couple of stories under In Other
                    News, and a top pick each for Sports, Tech, and Culture. Everyday theres a new Edition replacing
                    the previous ones, so come back to stay up to date!
                </p>

                <h2 className="text-2xl font-bold mt-6">Submit your own</h2>
                <p className="mt-2 leading-relaxed">
                    Found a video that belongs in the paper? Anyone can submit an
                    Instagram Reel or a TikTok and pick a category for it.
                </p>
                <p className="mt-2">
                    <Link href="/submission" className="text-blue-600">Submit one here!</Link>
                </p>

                <h2 className="text-2xl font-bold mt-6">Built with</h2>
                <p className="mt-2 leading-relaxed">
                    Next.js, TypeScript, Tailwind CSS, and Supabase.
                </p>

                <h2 className="text-2xl font-bold mt-6">Contributors</h2>
                <p className="mt-2 leading-relaxed">
                    Conner Reed, Matyi Kari, and Jared Deras
                </p>
            </div>

            <hr className="border-t my-6" />
        </div>
    );
}