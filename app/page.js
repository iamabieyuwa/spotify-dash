"use client";
import React, { useState } from 'react';
import { BsSpotify, BsArrowRight } from 'react-icons/bs';
import { motion, useScroll } from 'framer-motion';
import { HiOutlineArrowPath } from 'react-icons/hi2';

export default function Home() {
  const [isLoading, setIsLoading] = useState(false)

  const handleLogin = () => {
    setIsLoading(true)
    const client_id = process.env.NEXT_PUBLIC_SPOTIFY_CLIENT_ID;
    const redirect_uri = 'https://stats-dashh.vercel.app/callback';
    const scope = 'user-read-private user-top-read user-read-recently-played';

    const authUrl = new URL("https://accounts.spotify.com/authorize");
    
    authUrl.searchParams.append("client_id", client_id);
    authUrl.searchParams.append("response_type", "code");
    authUrl.searchParams.append("redirect_uri", redirect_uri);
    authUrl.searchParams.append("scope", scope);

    window.location.href = authUrl.toString();
  };

  return (
    // Use a very dark gray background, not pure black
    <main className="flex min-h-screen flex-col items-center justify-center bg-zinc-900 text-white p-8">
      
      {/* --- The Content Box --- */}
      {/* We add a subtle fade-in animation */}
      <motion.div 
        className="flex flex-col items-center text-center max-w-md w-full"
        initial={{ opacity: 0, y: 10 }} // Start invisible and slightly down
        animate={{ opacity: 1, y: 0 }} // Fade in and move up
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        
        {/* The Icon */}
        <BsSpotify className="text-green-500 text-6xl mb-8" />
        
        {/* The Heading */}
        <h1 className="text-5xl font-extrabold text-white mb-4">
          Spotify Stats
        </h1>
        
        {/* The Subheading */}
        <p className="text-lg text-gray-400 mb-10">
          See your top artists, tracks, and listening habits. 
          All in one place.
        </p>

        {/* --- The Button --- */}
        {/* Clean, simple, and professional */}
        <motion.button
          onClick={handleLogin}
          className="flex items-center justify-center gap-3 w-full max-w-xs text-base font-bold py-4 px-10 rounded-full 
                     bg-green-500 text-black 
                     transition-all duration-300"
          
          // Simple, clean hover/tap animations
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
        >
          {isLoading ? (
            <>
              <HiOutlineArrowPath className="w-5 h-5 animate-spin" />
              <span>Redirecting...</span>
            </>
          ) : (
            <>
              <span>Login with Spotify</span>
              <BsArrowRight className="font-bold" />
            </>
          )}
        </motion.button>

      </motion.div>

      {/* The Footer */}
      <footer className="absolute bottom-8 text-gray-700 text-sm">
        Not affiliated with Spotify AB.
      </footer>
    </main>
  );
}