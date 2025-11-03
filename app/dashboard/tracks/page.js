"use client";
import React, { useState, useEffect } from 'react';
import api from '@/app/lib/spotify';
import Spinner from '../../components/Spinner'; 
import { HiOutlineClock } from 'react-icons/hi2';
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
const formatDuration = (ms) => {
  const minutes = Math.floor(ms / 60000);
  const seconds = ((ms % 60000) / 1000).toFixed(0);
  return `${minutes}:${(seconds < 10 ? '0' : '')}${seconds}`;
};

const TrackRow = ({ track, index }) => {
  const imageUrl = track.album.images[2]?.url || '/placeholder.png';
  const duration = formatDuration(track.duration_ms);

  return (
    <motion.a
      href={track.external_urls.spotify}
      target="_blank"
      rel="noopener noreferrer"
      className="block p-4 rounded-lg transition-colors duration-200 hover:bg-zinc-800"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.03, ease: 'easeOut' }}
    >
      <div className="flex items-center gap-4 md:grid md:grid-cols-[3rem_minmax(0,_2fr)_minmax(0,_1fr)_100px]">
        
        <span className="text-gray-400 text-base text-right">{index + 1}</span>
        <div className="flex items-center gap-4 overflow-hidden">
          <img 
            src={imageUrl}
            alt={track.name} 
            className="w-12 h-12 rounded flex-shrink-0" 
          />
          <div className="overflow-hidden">
            <h3 className="font-bold truncate text-white">{track.name}</h3>
            <p className="text-gray-400 text-sm truncate">{track.artists[0].name}</p>
          </div>
        </div>
        <span className="text-gray-400 text-sm truncate hidden md:block">
          {track.album.name}
        </span>
        <span className="text-gray-400 text-sm justify-self-end hidden md:block">
          {duration}
        </span>

        <span className="text-gray-400 text-sm ml-auto flex-shrink-0 md:hidden">
          {duration}
        </span>
      </div>
    </motion.a>
  );
};

export default function TracksPage() {
  const [topTracks, setTopTracks] = useState(null);
  const [timeRange, setTimeRange] = useState("medium_term");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchTopTracks = async () => {
      setIsLoading(true);
      try {
        const response = await api.get('/me/top/tracks', {
          params: { time_range: timeRange, limit: 50 }
        });
        setTopTracks(response.data.items);
      } catch (error) {
        toast.error("Failed to load tracks")
      }
      setIsLoading(false);
    };
    fetchTopTracks();
  }, [timeRange]);

  return (
    <motion.div
      key={timeRange}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-6 mb-8">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">Top Tracks</h1>
        <div className="flex-shrink-0 flex flex-wrap gap-2 bg-zinc-900 p-1 rounded-full">
          <TimeRangeButton label="Last 4 Weeks" onClick={() => setTimeRange("short_term")} isActive={timeRange === 'short_term'} />
          <TimeRangeButton label="Last 6 Months" onClick={() => setTimeRange("medium_term")} isActive={timeRange === 'medium_term'} />
          <TimeRangeButton label="All Time" onClick={() => setTimeRange("long_term")} isActive={timeRange === 'long_term'} />
        </div>
      </div>
      {isLoading ? (
        <Spinner text="Finding your favorite bangers..." />
      ) : (
        <div className="flex flex-col">
          <div className="hidden md:grid md:grid-cols-[3rem_minmax(0,_2fr)_minmax(0,_1fr)_100px] gap-4 p-4 text-gray-400 text-sm uppercase border-b border-zinc-800">
            <span className="text-right">#</span>
            <span>Title</span>
            <span>Album</span>
            <HiOutlineClock size={20} className="justify-self-end" />
          </div>

          {topTracks && topTracks.map((track, index) => (
            <TrackRow key={track.id} track={track} index={index} />
          ))}
        </div>
      )}
    </motion.div>
  );
}