import { AppLayout } from "@/components/layout/AppLayout";
import { currentUser, posts } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { Settings, MapPin, Link as LinkIcon, Calendar } from "lucide-react";
import { motion } from "framer-motion";

export default function Profile() {
  const userPosts = posts.filter(p => p.userId === currentUser.id);

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto py-8 px-4">
        {/* Profile Header */}
        <div className="flex flex-col md:flex-row gap-8 items-start md:items-center mb-12">
          <div className="w-24 h-24 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-background ring-4 ring-primary/20 shrink-0">
            <img src={currentUser.avatar} alt={currentUser.name} className="w-full h-full object-cover" />
          </div>
          
          <div className="flex-1">
            <div className="flex flex-col md:flex-row md:items-center gap-4 mb-4">
              <h1 className="font-display text-2xl md:text-3xl font-bold">{currentUser.username}</h1>
              <div className="flex gap-2">
                <Button className="rounded-full px-6 bg-primary hover:bg-primary/90 text-primary-foreground">Edit Profile</Button>
                <Button variant="outline" size="icon" className="rounded-full bg-transparent border-border/50">
                  <Settings className="w-5 h-5" />
                </Button>
              </div>
            </div>
            
            <div className="flex gap-6 mb-4 text-sm md:text-base">
              <div className="flex flex-col md:flex-row md:gap-1"><span className="font-bold">{userPosts.length}</span> <span className="text-muted-foreground">posts</span></div>
              <div className="flex flex-col md:flex-row md:gap-1"><span className="font-bold">{currentUser.followers.toLocaleString()}</span> <span className="text-muted-foreground">followers</span></div>
              <div className="flex flex-col md:flex-row md:gap-1"><span className="font-bold">{currentUser.following.toLocaleString()}</span> <span className="text-muted-foreground">following</span></div>
            </div>

            <div>
              <p className="font-bold mb-1">{currentUser.name}</p>
              <p className="text-muted-foreground mb-3">{currentUser.bio}</p>
              <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
                <div className="flex items-center gap-1"><MapPin className="w-3 h-3" /> Neo-Tokyo</div>
                <div className="flex items-center gap-1"><LinkIcon className="w-3 h-3" /> <a href="#" className="text-primary hover:underline">aura.co/{currentUser.username}</a></div>
                <div className="flex items-center gap-1"><Calendar className="w-3 h-3" /> Joined 2024</div>
              </div>
            </div>
          </div>
        </div>

        {/* Profile Tabs */}
        <div className="border-t border-border/40 flex justify-center mb-6">
          <div className="flex gap-12">
            {["Posts", "Reels", "Saved", "Tagged"].map((tab, i) => (
              <button 
                key={tab} 
                className={`py-4 text-sm font-bold tracking-widest uppercase transition-colors ${i === 0 ? 'text-foreground border-t-2 border-foreground -mt-[1px]' : 'text-muted-foreground hover:text-foreground'}`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-3 gap-1 md:gap-4">
          {userPosts.length > 0 ? userPosts.map((post) => (
            <motion.div whileHover={{ scale: 0.98 }} key={post.id} className="aspect-square bg-muted rounded-md md:rounded-xl overflow-hidden cursor-pointer">
              <img src={post.image} alt="Post" className="w-full h-full object-cover" />
            </motion.div>
          )) : posts.slice(0, 6).map((post) => (
             <motion.div whileHover={{ scale: 0.98 }} key={post.id} className="aspect-square bg-muted rounded-md md:rounded-xl overflow-hidden cursor-pointer">
               <img src={post.image} alt="Post" className="w-full h-full object-cover" />
             </motion.div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
