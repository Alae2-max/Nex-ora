import { AppLayout } from "@/components/layout/AppLayout";
import { users } from "@/data/mockData";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Link } from "wouter";

export default function Stories() {
  const [activeUserIndex, setActiveUserIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          if (activeUserIndex < users.length - 1) {
            setActiveUserIndex(i => i + 1);
            return 0;
          }
          return 100; // end of stories
        }
        return p + 2; // update every 100ms, total 5s per story
      });
    }, 100);
    return () => clearInterval(timer);
  }, [activeUserIndex]);

  const handleNext = () => {
    if (activeUserIndex < users.length - 1) {
      setActiveUserIndex(i => i + 1);
      setProgress(0);
    }
  };

  const handlePrev = () => {
    if (activeUserIndex > 0) {
      setActiveUserIndex(i => i - 1);
      setProgress(0);
    }
  };

  const activeUser = users[activeUserIndex];

  return (
    <div className="fixed inset-0 bg-black z-50 flex flex-col justify-center items-center">
      <Link href="/feed" className="absolute top-6 right-6 z-50 text-white/50 hover:text-white transition cursor-pointer">
        <X className="w-8 h-8" />
      </Link>

      <div className="relative w-full max-w-[400px] aspect-[9/16] bg-zinc-900 md:rounded-[2rem] overflow-hidden flex items-center justify-center">
        <img 
          key={activeUser.id}
          src={`https://picsum.photos/seed/story${activeUserIndex}/400/700`} 
          alt="Story" 
          className="absolute inset-0 w-full h-full object-cover" 
        />
        
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/60 pointer-events-none"></div>

        {/* Progress Bar */}
        <div className="absolute top-4 left-4 right-4 flex gap-1 z-20">
          {/* For simplicity, 1 story per user right now */}
          <div className="h-1 flex-1 bg-white/20 rounded-full overflow-hidden">
            <div className="h-full bg-white transition-all duration-100 ease-linear" style={{ width: `${progress}%` }}></div>
          </div>
        </div>

        {/* User Info */}
        <div className="absolute top-8 left-4 right-4 flex items-center gap-3 z-20">
          <img src={activeUser.avatar} className="w-10 h-10 rounded-full border-2 border-primary" alt="" />
          <span className="font-bold text-white text-sm shadow-black drop-shadow-md">{activeUser.username}</span>
          <span className="text-white/70 text-xs ml-auto">2h</span>
        </div>

        {/* Navigation Areas */}
        <div className="absolute inset-y-0 left-0 w-1/3 z-10 cursor-pointer" onClick={handlePrev}></div>
        <div className="absolute inset-y-0 right-0 w-2/3 z-10 cursor-pointer" onClick={handleNext}></div>

        <div className="absolute bottom-4 left-4 right-4 z-20">
          <input 
            type="text" 
            placeholder="Reply to story..." 
            className="w-full bg-black/40 border border-white/20 text-white rounded-full px-4 py-3 text-sm backdrop-blur-md focus:outline-none focus:border-white/50"
          />
        </div>
      </div>
    </div>
  );
}
