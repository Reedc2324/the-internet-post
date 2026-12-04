import { connection } from "next/server";
import "../app/globals.css"

import React from 'react'


export default async function PaperDate() {
    await connection();

    const today_date = new Date().toLocaleDateString("en-US", {
        weekday:"long",
        month: "long",
        day: "numeric",
        year: "numeric",
        timeZone: "America/New_York"
    });

  return <p className="text-center m-auto text-ink font-serif">{today_date}</p>
}

