"use client";
import React, { useState, useEffect } from 'react';
import api from '../lib/spotify';
import { HiOutlineUsers, HiOutlineExternalLink } from 'react-icons/hi';
import Spinner from '../components/Spinner'; 
import { motion } from 'framer-motion'; 
import toast from 'react-hot-toast';
const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 5) return "You're up late...";
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
};

const ProfileHeader = ({ profile }) => (
  <motion.div 
    className="flex flex-col items-center text-center 
               sm:flex-row sm:items-start sm:text-left gap-8 mb-12"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, ease: 'easeOut' }}
  >
    <div className="w-32 h-32 md:w-48 md:h-48 flex-shrink-0">
      <img
        src={profile.images[1]?.url || profile.images[0]?.url || '/placeholder.png'}
        alt="Profile picture"
        className="rounded-full w-full h-full object-cover shadow-2xl"
      />
    </div>

    <div className="flex flex-col gap-2 min-w-0">
      <h2 className="text-sm text-green-400 font-bold uppercase tracking-widest">
        Profile
      </h2>
      <h1 className="text-5xl md:text-6xl font-extrabold text-white truncate" title={profile.display_name}>
        {profile.display_name}
      </h1>
      <div className="flex items-center justify-center sm:justify-start flex-wrap gap-x-6 gap-y-2 mt-4">
        <div className="flex items-center gap-2 text-gray-300">
          <HiOutlineUsers size={20} />
          <span className="font-bold text-white">{profile.followers.total}</span>
          <span className="text-gray-400">Followers</span>
        </div>
        <a 
          href={profile.external_urls.spotify}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-gray-300 hover:text-green-400 transition-colors"
        >
          <HiOutlineExternalLink size={20} />
          <span className="text-sm font-medium">Open in Spotify</span>
        </a>
      </div>
    </div>
  </motion.div>
);
const TopItemCard = ({ item, type }) => {
  const isArtist = type === 'artist';
  
  const imageUrl = isArtist 
    ? item.images[1]?.url 
    : item.album.images[1]?.url;
    
  const title = item.name;
  
  const subtitle = isArtist
    ? item.genres[0] || 'Artist'
    : item.artists[0].name;

  return (
    <motion.a 
      href={item.external_urls.spotify} 
      target="_blank"
      rel="noopener noreferrer"
      className="bg-zinc-800 p-6 rounded-2xl shadow-lg flex items-center gap-5
                 transition-all duration-300 hover:bg-zinc-700 hover:-translate-y-1" 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2, ease: 'easeOut' }} 
    >
      <img
        src={imageUrl || '/placeholder.png'}
        alt={title}
        className={`w-24 h-24 object-cover flex-shrink-0
                   ${isArtist ? 'rounded-full' : 'rounded-lg'}`}
      />
      <div className="overflow-hidden">
        <h3 className="text-sm text-gray-400 uppercase tracking-wide">
          Your #1 {type}
        </h3>
        <h4 className="text-2xl font-bold text-white truncate" title={title}>
          {title}
        </h4>
        <p className="text-md text-gray-400 capitalize truncate" title={subtitle}>
          {subtitle}
        </p>
      </div>
    </motion.a>
  );
};

export default function DashboardHome() {
  const [profile, setProfile] = useState(null);
  const [topArtist, setTopArtist] = useState(null);
  const [topTrack, setTopTrack] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [greeting] = useState(getGreeting());

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const [profileRes, topArtistRes, topTrackRes] = await Promise.all([
          api.get('/me'),
          api.get('/me/top/artists', { params: { limit: 1, time_range: 'long_term' } }),
          api.get('/me/top/tracks', { params: { limit: 1, time_range: 'long_term' } })
        ]);
        
        setProfile(profileRes.data);
        setTopArtist(topArtistRes.data.items[0]);
        setTopTrack(topTrackRes.data.items[0]);
        
      } catch (error) {
        toast.error("Error fetching your data.");
      }
      setIsLoading(false);
    };
    fetchData();
  }, []);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-[calc(100vh-10rem)]">
        <Spinner text="Loading your profile..." />
      </div>
    );
  }

  if (!profile || !topArtist || !topTrack) {
    return <p className="text-red-500">Could not load your profile data.</p>;
  }

  return (
    <div>
      <motion.h1 
        className="text-3xl font-bold text-white mb-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
      >
        {greeting}!
      </motion.h1>
      
      <ProfileHeader profile={profile} />

      <motion.div 
        className="mt-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
      >
        <h2 className="text-2xl font-bold mb-6">Your All-Time Favourites</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <TopItemCard item={topArtist} type="artist" />
          <TopItemCard item={topTrack} type="track" />
        </div>
      </motion.div>
    </div>
  );
}