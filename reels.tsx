import { AppLayout } from "@/components/layout/AppLayout";
import { reels, users } from "@/data/mockData";
import { Heart, MessageCircle, Share2, Music } from "lucide-react";
import { useState } from "react";

export default function Reels() {
  const [activeReel, setActiveReel] = useState(0);

  return (
    <AppLayout>
      <div className="h-[calc(100vh-4rem)] md:h-screen w-full flex items-center justify-center bg-black/90">
        <div className="w-full max-w-[400px] h-full md:h-[800px] md:max-h-[90vh] bg-zinc-900 md:rounded-3xl relative overflow-hidden flex flex-col scroll-snap-y-mandatory overflow-y-scroll snap-y snap-mandatory scrollbar-hide">
          {reels.map((reel, index) => {
            const user = users.find(u => u.id === reel.userId)!;
            return (
              <div key={reel.id} className="w-full h-full shrink-0 snap-start relative">
                {/* Fallback image as video placeholder */}
                <img src={reel.videoUrl} alt="Reel" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/80"></div>
                
                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-4 pb-20 md:pb-6 text-white z-10">
                  <div className="flex items-center gap-2 mb-3">
                    <img src={user.avatar} className="w-10 h-10 rounded-full border-2 border-white" alt="" />
                    <span className="font-bold">{user.username}</span>
                    <button className="px-3 py-1 text-xs font-semibold border border-white/40 rounded-full ml-2 backdrop-blur-sm">Follow</button>
                  </div>
                  <p className="text-sm mb-3">{reel.description}</p>
                  <div className="flex items-center gap-2 text-xs bg-black/20 backdrop-blur-md w-max px-3 py-1.5 rounded-full">
                    <Music className="w-3 h-3" />
                    <span className="animate-marquee">{reel.music}</span>
                  </div>
                </div>

                {/* Actions sidebar */}
                <div className="absolute right-4 bottom-24 md:bottom-12 flex flex-col gap-6 items-center z-10">
                  <button className="flex flex-col items-center gap-1 group">
                    <div className="w-12 h-12 rounded-full bg-black/20 backdrop-blur-md flex items-center justify-center group-hover:bg-black/40 transition">
                      <Heart className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-white text-xs font-medium">{reel.likes}</span>
                  </button>
                  <button className="flex flex-col items-center gap-1 group">
                    <div className="w-12 h-12 rounded-full bg-black/20 backdrop-blur-md flex items-center justify-center group-hover:bg-black/40 transition">
                      <MessageCircle className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-white text-xs font-medium">{reel.comments}</span>
                  </button>
                  <button className="flex flex-col items-center gap-1 group">
                    <div className="w-12 h-12 rounded-full bg-black/20 backdrop-blur-md flex items-center justify-center group-hover:bg-black/40 transition">
                      <Share2 className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-white text-xs font-medium">Share</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AppLayout>
  );
}
