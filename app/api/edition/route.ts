// import { generateDailyEdition } from "@/lib/edition";

// export async function POST(request: Request) {
//     const secret = process.env.CRON_SECRET;

//     if (
//         !secret ||
//         request.headers.get("authorization") !== `Bearer ${secret}`
//     ) {
//         return new Response("Unauthorized", { status: 401 });
//     }

//     await generateDailyEdition();

//     return Response.json({
//         success: true,
//         message: "Daily edition generated"
//     });
// }

import { generateDailyEdition } from "@/lib/edition";

export async function POST(request: Request) {
    const secret = process.env.CRON_SECRET;
    const authorization = request.headers.get("authorization");

    if (!secret) {
        console.error("CRON_SECRET is missing");
        return new Response("Server configuration error", { status: 500 });
    }

    if (!authorization) {
        console.error("Authorization header is missing");
        return new Response("Missing authorization header", { status: 401 });
    }

    if (authorization !== `Bearer ${secret}`) {
        console.error("CRON_SECRET does not match");
        return new Response("Invalid authorization", { status: 401 });
    }

    await generateDailyEdition();

    return Response.json({
        success: true,
        message: "Daily edition generated"
    });
}