'use client';

import React, { useState, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Droplets, Home } from 'lucide-react';
import { cn } from '@/lib/utils';
import Header from './header';

// Represents the phone's home screen
const PhoneHomeScreen = ({ onOpenApp }: { onOpenApp: () => void }) => (
  <div className="w-full h-full bg-slate-800 flex flex-col p-8 items-start justify-between bg-cover bg-center" style={{backgroundImage: "url('https://picsum.photos/seed/wallpaper/500/900')"}}>
    {/* App Grid */}
    <div className="grid grid-cols-4 gap-4">
      <button onClick={onOpenApp} className="flex flex-col items-center gap-2 text-white">
        <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center shadow-lg">
          <Droplets className="w-10 h-10 text-white" />
        </div>
        <span className="text-xs font-medium text-shadow">Aqua Pulse</span>
      </button>
    </div>
    {/* Phone Dock */}
    <div className="w-full bg-gray-500/30 backdrop-blur-md rounded-2xl p-2 flex justify-center items-center">
      {/* Back to Home Screen button */}
       <button onClick={onOpenApp} className="w-12 h-12 flex items-center justify-center text-white" title="Go to app">
          <Home className="w-6 h-6" />
      </button>
    </div>
  </div>
);

export default function MobileFrame({ children }: { children: React.ReactNode }) {
  const [appOpen, setAppOpen] = useState(true); // Default to app being open

  const handleOpenApp = () => {
    setAppOpen(true);
  };
  
  const handleCloseApp = () => {
     setAppOpen(false);
  };

  return (
    <div className="bg-gray-200 dark:bg-gray-800 flex items-center justify-center p-4 min-h-screen">
      <style jsx global>{`
        .text-shadow {
          text-shadow: 1px 1px 3px rgba(0,0,0,0.5);
        }
      `}</style>
      <div className="relative mx-auto border-gray-800 dark:border-gray-900 bg-gray-800 dark:bg-gray-900 border-[14px] rounded-[2.5rem] h-[80vh] max-h-[900px] min-h-[600px] w-full max-w-[450px] shadow-xl">
        <div className="w-[148px] h-[18px] bg-gray-800 dark:bg-gray-900 top-0 rounded-b-[1rem] left-1/2 -translate-x-1/2 absolute"></div>
        <div className="h-[46px] w-[3px] bg-gray-800 dark:bg-gray-900 absolute -left-[17px] top-[124px] rounded-l-lg"></div>
        <div className="h-[46px] w-[3px] bg-gray-800 dark:bg-gray-900 absolute -left-[17px] top-[178px] rounded-l-lg"></div>
        <div className="h-[64px] w-[3px] bg-gray-800 dark:bg-gray-900 absolute -right-[17px] top-[142px] rounded-r-lg"></div>
        <div className="rounded-[2rem] overflow-hidden w-full h-full bg-background">
          <div className="w-full h-full overflow-y-auto relative">
            {appOpen ? (
                <div className="relative flex min-h-full flex-col">
                  <Header />
                  <main className="flex-1 flex flex-col">{children}</main>
                  {/* Fake phone home button overlay */}
                  <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex justify-center items-center w-full">
                    <button onClick={handleCloseApp} className="w-24 h-1.5 bg-gray-400 rounded-full hover:bg-gray-200 transition-colors" title="Go to phone home screen"></button>
                  </div>
                </div>
            ) : (
                <PhoneHomeScreen onOpenApp={handleOpenApp} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
