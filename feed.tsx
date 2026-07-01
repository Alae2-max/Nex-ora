import { AppLayout } from "@/components/layout/AppLayout";
import { posts, users } from "@/data/mockData";
import { Heart, MessageCircle, Send, Bookmark } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

export default function Feed() {
  const [likedPosts, setLikedPosts] = useState<Record<string, boolean>>({});

  const toggleLike = (id: string) => {
    setLikedPosts(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto py-8 px-4">
        {/* Stories Bar */}
        <div className="flex gap-4 overflow-x-auto pb-6 mb-6 scrollbar-hide">
          {users.slice(0, 8).map((user, i) => (
            <div key={user.id} className="flex flex-col items-center gap-2 flex-shrink-0 cursor-pointer">
              <div className={`w-16 h-16 rounded-full p-[2px] ${i === 0 ? 'bg-border' : 'bg-gradient-to-tr from-primary to-purple-500'}`}>
                <img src={user.avatar} alt={user.name} className="w-full h-full rounded-full border-2 border-background object-cover" />
              </div>
              <span className="text-xs text-muted-foreground max-w-[64px] truncate">{user.username}</span>
            </div>
          ))}
        </div>

        {/* Feed Posts */}
        <div className="space-y-8">
          {posts.map((post) => {
            const user = users.find(u => u.id === post.userId)!;
            const isLiked = likedPosts[post.id];
            
            return (
              <motion.article 
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-card/40 backdrop-blur-sm border border-border/50 rounded-3xl overflow-hidden"
              >
                <div className="p-4 flex items-center gap-3">
                  <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <h3 className="font-semibold text-sm">{user.username}</h3>
                    <p className="text-xs text-muted-foreground">2 hours ago</p>
                  </div>
                </div>
                
                <div className="aspect-square bg-muted relative">
                  <img src={post.image} alt="Post content" className="w-full h-full object-cover" />
                </div>
                
                <div className="p-4">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-4">
                      <button onClick={() => toggleLike(post.id)} className="transition-transform active:scale-90">
                        <Heart className={`w-7 h-7 ${isLiked ? 'fill-destructive text-destructive' : 'text-foreground'}`} />
                      </button>
                      <button><MessageCircle className="w-7 h-7 text-foreground" /></button>
                      <button><Send className="w-7 h-7 text-foreground" /></button>
                    </div>
                    <button><Bookmark className="w-7 h-7 text-foreground" /></button>
                  </div>
                  
                  <div className="font-semibold text-sm mb-2">
                    {post.likes + (isLiked ? 1 : 0)} likes
                  </div>
                  
                  <p className="text-sm">
                    <span className="font-semibold mr-2">{user.username}</span>
                    <span className="text-muted-foreground">{post.caption}</span>
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </AppLayout>
  );
}
