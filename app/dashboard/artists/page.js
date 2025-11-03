"use client";
import React, { useState, useEffect } from 'react';
import api from '@/app/lib/spotify';
import Spinner from '../../components/Spinner'; 
import { HiOutlineExternalLink } from 'react-icons/hi';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

const TimeRangeButton = ({ label, onClick, isActive }) => (
  <button
    onClick={onClick}
    className={`
      py-2 px-4 rounded-full text-xs sm:text-sm 
      transition-all duration-200
      ${isActive 
        ? 'bg-green-500 text-black font-bold' 
        : 'bg-zinc-800 text-gray-300 hover:bg-zinc-700'
      }
    `}
  >
    {label}
  </button>
);

const ArtistCard = ({ artist, index }) => {
  const imageUrl = artist.images[1]?.url || artist.images[0]?.url || '/placeholder.png';

  return (
    <motion.a
      href={artist.external_urls.spotify} 
      target="_blank"
      rel="noopener noreferrer"
      className="bg-zinc-800 p-4 rounded-xl shadow-lg transition-all duration-300
                 hover:bg-zinc-700 hover:-translate-y-1 group relative overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.03, ease: 'easeOut' }}
    >
      <div className="absolute top-4 right-4 z-10 p-2 bg-green-500 rounded-full 
                      opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0
                      transition-all duration-300 ease-in-out">
        <HiOutlineExternalLink size={16} className="text-black" />
      </div>

      <img 
        src={imageUrl}
        alt={artist.name} 
        className="rounded-full w-full aspect-square object-cover shadow-md" 
      />
      
      <div className="mt-4 text-center">
        <h3 className="font-bold text-white truncate" title={artist.name}>
          {artist.name}
        </h3>
        <p className="text-gray-400 text-sm capitalize truncate">
          {artist.genres[0] || 'Artist'}
        </p>
      </div>
    </motion.a>
  );
};

export default function ArtistsPage() {
  const [topArtists, setTopArtists] = useState(null);
  const [timeRange, setTimeRange] = useState("medium_term");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchTopArtists = async () => {
      setIsLoading(true); 
      try {
        const response = await api.get('/me/top/artists', {
          params: { time_range: timeRange, limit: 50 }
        });
        setTopArtists(response.data.items);
      } catch (error) {
        toast.error("Failed to load your artists")
      }
      setIsLoading(false);
    };
    fetchTopArtists();
  }, [timeRange]);

  return (
    <motion.div
      key={timeRange} 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >

      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-6 mb-8">

        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">Top Artists</h1>
        
        <div className="flex-shrink-0 flex flex-wrap gap-2 bg-zinc-900 p-1 rounded-full">
          <TimeRangeButton label="Last 4 Weeks" onClick={() => setTimeRange("short_term")} isActive={timeRange === 'short_term'} />
          <TimeRangeButton label="Last 6 Months" onClick={() => setTimeRange("medium_term")} isActive={timeRange === 'medium_term'} />
          <TimeRangeButton label="All Time" onClick={() => setTimeRange("long_term")} isActive={timeRange === 'long_term'} />
        </div>
      </div>

      {isLoading ? (
        <Spinner text="Loading your hall of fame..." />
      ) : (
        <div className="grid grid-cols-2 gap-4 
                        sm:grid-cols-3 
                        md:grid-cols-4 
                        lg:grid-cols-5 
                        xl:grid-cols-7 gap-y-6">
          {topArtists && topArtists.map((artist, index) => (
            <ArtistCard key={artist.id} artist={artist} index={index} />
          ))}
        </div>
      )}
    </motion.div>
  );
}