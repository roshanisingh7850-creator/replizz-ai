import { NextResponse } from "next/server";
import axios from "axios";

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const url = searchParams.get("url");

        if (!url) {
            return NextResponse.json({ error: "URL parameter is required" }, { status: 400 });
        }

        // Use a rendering API service
        const renderApiUrl = `https://render.ostensible.io/?url=${encodeURIComponent(url)}`;
        
        const { data } = await axios.get(renderApiUrl, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
            },
            timeout: 30000 // 30 seconds timeout
        });

        return NextResponse.json({ content: data });
    } catch (error) {
        console.error("Scrape error:", error);
        return NextResponse.json(
            { error: "Failed to scrape the website", details: error instanceof Error ? error.message : String(error) },
            { status: 500 }
        );
    }
}