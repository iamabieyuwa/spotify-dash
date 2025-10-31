"use client"
import React from 'react';
import { useState, useEffect } from 'react';
import api from '@/app/lib/spotify';
export default function TracksPage() {
  const [topTracks, setTopTracks] = useState(null);
  useEffect(() => {
    const fetchTopTracks = async() => {
      const response = await api.get('/me/top/tracks');
      setTopTracks(response.data.items)
    }

    fetchTopTracks();
  }, [])
  if(!topTracks){return <p>Loading ....</p>}
  return(
    <div>
      <h1 className="text-3xl font-bold mb-6">Your Top Tracks</h1>
      <div className="flex flex-col gap-4">
        {topTracks.map(track => (
          <div key={track.id} className="flex items-center gap-4 bg-gray-800 p-2 rounded-lg">
            <img src={track.album.images[2].url} alt={track.name} className="w-16 h-16 rounded-md" />

            <div>
              <h3 className="font-bold">{track.name}</h3>
              <p className="text-gray-400">{track.artists[0].name}</p>
          </div>
          </div>

          
        ))}
      </div>
    </div>
  )
}