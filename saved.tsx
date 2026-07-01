import { AppLayout } from "@/components/layout/AppLayout";
import { posts } from "@/data/mockData";
import { Bookmark, FolderPlus } from "lucide-react";

export default function Saved() {
  return (
    <AppLayout>
      <div className="max-w-5xl mx-auto py-8 px-4">
        <div className="flex items-center justify-between mb-8">
          <h1 className="font-display text-3xl font-bold flex items-center gap-3">
            <Bookmark className="w-8 h-8 text-primary" /> Saved
          </h1>
          <button className="flex items-center gap-2 px-4 py-2 bg-card border border-border/50 rounded-full font-medium hover:bg-muted transition text-sm">
            <FolderPlus className="w-4 h-4" /> New Collection
          </button>
        </div>

        <div className="grid grid-cols-3 gap-1 md:gap-4">
          {posts.slice(5, 14).map(post => (
            <div key={post.id} className="aspect-square bg-muted rounded-md md:rounded-xl overflow-hidden cursor-pointer relative group">
              <img src={post.image} alt="Saved post" className="w-full h-full object-cover transition duration-300 group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                <Bookmark className="w-8 h-8 text-white fill-white" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
