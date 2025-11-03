import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const { code } = await request.json();

    const CLIENT_ID = process.env.NEXT_PUBLIC_SPOTIFY_CLIENT_ID;
    const CLIENT_SECRET = process.env.SPOTIFY_CLIENT_SECRET;
    const REDIRECT_URI = "https://stats-dashh.vercel.app/callback";

    if (!CLIENT_ID || !CLIENT_SECRET) {
      return NextResponse.json(
        { error: "Server configuration error" },
        { status: 500 }
      );
    }

    const auth = Buffer.from(`${CLIENT_ID}:${CLIENT_SECRET}`).toString("base64");
    const authHeader = `Basic ${auth}`;

    const bodyParams = new URLSearchParams();
    bodyParams.append("grant_type", "authorization_code");
    bodyParams.append("code", code);
    bodyParams.append("redirect_uri", REDIRECT_URI);

    const spotifyRes = await fetch("https://accounts.spotify.com/api/token", {
      method: "POST",
      headers: {
        Authorization: authHeader,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: bodyParams,
    });

    const spotifyData = await spotifyRes.json();

    if (!spotifyRes.ok) {
      return NextResponse.json(
        { error: spotifyData.error_description || "Token exchange failed" },
        { status: spotifyRes.status }
      );
    }

    return NextResponse.json(spotifyData);
    
  } catch (error) {
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}