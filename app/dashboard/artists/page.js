"use client"
import React from "react";
import { useState, useEffect } from "react";
import api from "@/app/lib/spotify";
export default function ArtistsPage(){
    const [topArtists, setTopArtists] = useState(null);

    useEffect(() => {
      const fetchTopArtists = async() => {
        const response = await api.get('/me/top/artists')
        setTopArtists(response.data.items)
      }

      fetchTopArtists();
    }, [])
        if(!topArtists){return <p>Loading top artists</p>}
    return(
        <div>
            <h1 className="text-3xl font-bold mb-6">Your Top Artists</h1>

            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
                {topArtists.map(artist => (
                    <div key={artist.id}>
                        <img src={artist.images[0].url} alt={artist.name} className="rounded-full w-full h-auto aspect-square" />
                        <h3 className="font-bold text-center mt-2">{artist.name}</h3>
                    </div>
                ))}
            </div>
        </div>
    )

}