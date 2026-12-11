import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Internet Post",
  description:"All the trends. None of the doomscrolling"
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="bg-black min-h-screen px-20 py-6">
        <div className="newspaper font-serif color-ink max-w-7xl mx-auto min-h-screen p-8 shadow-2xl">
          <nav className="relative z-10 flex justify-center gap-8 border-b-2 pb-3 mb-4 font-serif text-lg">
            <Link href="/" className="hover:underline">Home</Link>
            <Link href="/about" className="hover:underline">About</Link>
            <Link href="/submission" className="hover:underline">Submit</Link>
          </nav>
          {children}
        </div>
      </body>
    </html>
  );
}