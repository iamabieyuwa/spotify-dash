import { NextResponse } from "next/server";

export async function POST(request) {

  const payload = await request.json();
  const { code } = payload; // We only need the code

  if (!code) {
    return NextResponse.json(
      { error: "Missing authorization code" },
      { status: 400 }
    );
  }

  // --- FIX #1: Use the correct variable name ---
  // It must match what's in your .env.local file
  const CLIENT_ID = process.env.NEXT_PUBLIC_SPOTIFY_CLIENT_ID;
  const CLIENT_SECRET = process.env.SPOTIFY_CLIENT_SECRET;

  // --- FIX #2: Use the exact Redirect URI ---
  // Hard-code this to be sure it matches your Spotify Dashboard
  const REDIRECT_URI = "http://127.0.0.1:3000/callback";

  // This 'if' check will now pass!
  if (!CLIENT_ID || !CLIENT_SECRET) {
    console.error("Spotify client credentials missing in env");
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

  // --- FIX #3: Send the token data back as JSON ---
  // This is what your callback/page.js is waiting for.
  return NextResponse.json(spotifyData);
}