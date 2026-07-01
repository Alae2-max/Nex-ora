import { AppLayout } from "@/components/layout/AppLayout";
import { posts } from "@/data/mockData";
import { motion } from "framer-motion";
import { Search, Hash, Users, MapPin } from "lucide-react";

export default function Explore() {
  return (
    <AppLayout>
      <div className="max-w-5xl mx-auto py-8 px-4">
        <div className="flex items-center justify-between mb-8">
          <h1 className="font-display text-3xl font-bold">Explore</h1>
          <div className="flex gap-2">
            {["Trending", "Art", "Music", "Fashion"].map((tag, i) => (
              <span key={i} className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm font-medium hover:bg-primary/20 hover:text-primary hover:border-primary/30 transition-colors cursor-pointer">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {posts.map((post, i) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              className="relative aspect-[3/4] rounded-2xl overflow-hidden group cursor-pointer"
            >
              <img src={post.image} alt={post.caption} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4 flex flex-col justify-end">
                <p className="text-white text-sm font-medium line-clamp-2">{post.caption}</p>
                <div className="flex items-center gap-4 mt-2 text-white/80 text-xs">
                  <span>{post.likes} likes</span>
                  <span>{post.comments} comments</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
