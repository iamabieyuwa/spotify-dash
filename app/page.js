"use client";

import React from "react";

export default function Home() {
  const handleLogin = () => {
    const client_id = process.env.NEXT_PUBLIC_SPOTIFY_CLIENT_ID;
    const redirect_uri = encodeURIComponent("http://127.0.0.1:3000/callback");
    const scope = "user-read-private user-top-read";

    const state = Math.random().toString(36).substring(2, 15);

    if (!client_id) {
      alert("Spotify Client ID is missing. Check your .env.local file.");
      return;
    }

    const authUrl = new URL("https://accounts.spotify.com/authorize");
    authUrl.searchParams.append("client_id", client_id);
    authUrl.searchParams.append("response_type", "code");
    authUrl.searchParams.append("redirect_uri", decodeURIComponent(redirect_uri)); 
    authUrl.searchParams.append("scope", scope);
    authUrl.searchParams.append("state", state);

    sessionStorage.setItem("spotify_auth_state", state);

    window.location.href = authUrl.toString();
  };

  return (
    <main>
      <button onClick={handleLogin}>Login with Spotify</button>
    </main>
  );
}