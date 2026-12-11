import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Internet Post",
  description:"All the trends. None of the doomscrolling"
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="bg-black min-h-screen px-2 py-2 sm:px-6 sm:py-6 lg:px-12 xl:px-20">
        <div className="newspaper font-serif text-ink max-w-7xl mx-auto min-h-screen p-3 sm:p-6 lg:p-8 shadow-2xl">
          {children}
        </div>
    </body>
      </html>
  );
}
