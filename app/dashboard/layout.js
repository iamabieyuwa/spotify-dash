"use client"
import Link from "next/link";
import React from "react";

export default function DashboardLayout({children}){
    return(
<div className="flex min-h-screen bg-gray-950 text-white">
  <aside className="w-64 bg-black p-6">
    <div className="text-2xl font-bold mb-8">
      Spotify Stats
    </div>
    <nav className="flex flex-col gap-2">
      {/* Add your three links here.
        1. Link href "/dashboard" (your profile page)
        2. Link href "/dashboard/artists"
        3. Link href "/dashboard/tracks"
      */}

      <Link href='/dashboard'>Dashboard</Link>
      <Link href='/dashboard/artists'>Artists</Link>
      <Link href='/dashboard/tracks'>Tracks</Link>
    </nav>
  </aside>

  <main className="flex-1 p-8">
    {children}
  </main>
</div>
    )
}