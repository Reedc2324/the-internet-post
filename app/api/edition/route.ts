import { generateDailyEdition } from "@/lib/edition";

export async function POST(request: Request) {
    const secret = process.env.CRON_SECRET;

    if (
        !secret ||
        request.headers.get("authorization") !== `Bearer ${secret}`
    ) {
        return new Response("Unauthorized", { status: 401 });
    }

    await generateDailyEdition();

    return Response.json({
        success: true,
        message: "Daily edition generated"
    });
}