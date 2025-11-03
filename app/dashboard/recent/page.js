"use client";
import React, { useState, useEffect } from 'react';
import api from '@/app/lib/spotify';
import Spinner from '../../components/Spinner'; 
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
const timeAgo = (dateString) => {
  const date = new Date(dateString);
  const seconds = Math.floor((new Date() - date) / 1000);
  let interval = seconds / 31536000;
  if (interval > 1) return Math.floor(interval) + "y ago";
  interval = seconds / 2592000;
  if (interval > 1) return Math.floor(interval) + "mo ago";
  interval = seconds / 86400;
  if (interval > 1) return Math.floor(interval) + "d ago";
  interval = seconds / 3600;
  if (interval > 1) return Math.floor(interval) + "h ago";
  interval = seconds / 60;
  if (interval > 1) return Math.floor(interval) + "m ago";
  return Math.floor(seconds) + "s ago";
};

const TrackItem = ({ item, index }) => {
  const { track, played_at } = item;
  const imageUrl = track.album.images[2]?.url || '/placeholder.png';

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

      <div className="flex items-center gap-4 md:grid md:grid-cols-[minmax(0,_2fr)_minmax(0,_1fr)_100px]">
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
          {timeAgo(played_at)}
        </span>
        <span className="text-gray-500 text-sm ml-auto flex-shrink-0 md:hidden">
          {timeAgo(played_at)}
        </span>
      </div>
    </motion.a>
  );
};

export default function RecentPage() {
  const [tracks, setTracks] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchRecentTracks = async () => {
      setIsLoading(true);
      try {
        const response = await api.get('/me/player/recently-played', {
          params: { limit: 50 }
        });
        setTracks(response.data.items);
      } catch (error) {
        toast.error("Failed to load data")
      }
      setIsLoading(false);
    };
    fetchRecentTracks();
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <h1 className="text-3xl sm:text-4xl font-extrabold mb-8">Recently Played</h1>

      {isLoading ? (
        <Spinner text="Checking your listening history..." />
      ) : (
        <div className="flex flex-col">
          <div className="hidden md:grid md:grid-cols-[minmax(0,_2fr)_minmax(0,_1fr)_100px] gap-4 p-4 text-gray-400 text-sm uppercase border-b border-zinc-800">
            <span>Title</span>
            <span>Album</span>
            <span className="justify-self-end">Played</span>
          </div>

          {tracks && tracks.map((item, index) => (
            <TrackItem key={item.played_at} item={item} index={index} />
          ))}
        </div>
      )}
    </motion.div>
  );
}