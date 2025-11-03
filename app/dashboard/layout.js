"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

import { BsSpotify } from 'react-icons/bs';
import { HiOutlineHome } from 'react-icons/hi2';
import { HiOutlineMusicalNote } from 'react-icons/hi2';
import { HiOutlineUser } from 'react-icons/hi2';
import { HiOutlineClock } from 'react-icons/hi2';
import { HiOutlineArrowLeftOnRectangle } from 'react-icons/hi2';
import { HiOutlineBars3 } from 'react-icons/hi2';
import { HiOutlineXMark } from 'react-icons/hi2';
import toast from 'react-hot-toast';

const NavLink = ({ href, icon: Icon, label, onClick }) => {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link 
      href={href} 
      onClick={onClick}
      className={`
        flex items-center gap-4 p-3 rounded-lg text-lg
        transition-colors duration-200
        ${isActive 
          ? 'bg-zinc-800 text-white font-bold' 
          : 'text-gray-400 hover:bg-zinc-900 hover:text-white'
        }
      `}
    >
      <Icon size={24} />
      <span>{label}</span>
    </Link>
  );
};

export default function DashboardLayout({ children }) {
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('spotify_access_token');
    localStorage.removeItem('spotify_refresh_token');
    router.push('/');
    toast.success("logged out successfully")
  };

  return (
    <div className="flex min-h-screen bg-zinc-900 text-white font-sans">

      <button
        onClick={() => setIsMobileMenuOpen(true)}
        className="fixed top-4 left-4 z-20 p-2 bg-zinc-800 rounded-md
                   md:hidden" 
      >
        <HiOutlineBars3 size={24} />
      </button>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="fixed inset-0 bg-black/50 z-30 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMobileMenuOpen(false)}
          />
        )}
      </AnimatePresence>
      <aside 
        className={`
          fixed top-0 left-0 h-full w-64 bg-black p-6 
          flex flex-col shadow-2xl z-40
          transition-transform duration-300 ease-in-out
          ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
          md:translate-x-0 
        `}
      >

        <div className="flex justify-between items-center mb-10">
          <div className="text-2xl font-bold text-white flex items-center gap-2">
            <BsSpotify className="text-green-500" />
            Stats
          </div>
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="p-1 md:hidden"
          >
            <HiOutlineXMark size={24} />
          </button>
        </div>
        
        <nav className="flex flex-col gap-3">
          <NavLink href="/dashboard" icon={HiOutlineHome} onClick={() => setIsMobileMenuOpen(false)} label="Profile" />
          <NavLink href="/dashboard/artists" icon={HiOutlineUser} onClick={() => setIsMobileMenuOpen(false)} label="Top Artists" />
          <NavLink href="/dashboard/tracks" icon={HiOutlineMusicalNote} onClick={() => setIsMobileMenuOpen(false)} label="Top Tracks" />
          <NavLink href="/dashboard/recent" icon={HiOutlineClock} onClick={() => setIsMobileMenuOpen(false)} label="Recent" />
        </nav>

        <button 
          onClick={handleLogout} 
          className="mt-auto flex items-center gap-4 p-3 rounded-lg text-lg text-gray-500 
                     hover:bg-zinc-800 hover:text-red-500 
                     transition-colors duration-200"
        >
          <HiOutlineArrowLeftOnRectangle size={24} />
          <span>Logout</span>
        </button>
      </aside>

      <main className="flex-1 p-8 md:p-12 overflow-y-auto 
                       md:ml-64"> 
        <div className="pt-12 md:pt-0">
          {children}
        </div>
      </main>
    </div>
  );
}