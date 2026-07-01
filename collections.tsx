import { AppLayout } from "@/components/layout/AppLayout";
import { FolderHeart, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Collections() {
  return (
    <AppLayout>
      <div className="max-w-5xl mx-auto py-8 px-4">
        <div className="flex items-center justify-between mb-8">
          <h1 className="font-display text-3xl font-bold flex items-center gap-3">
            <FolderHeart className="w-8 h-8 text-primary" /> Collections
          </h1>
          <Button className="gap-2 rounded-full"><Plus className="w-4 h-4" /> New Collection</Button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="rounded-2xl border border-border/50 bg-card overflow-hidden group cursor-pointer">
              <div className="aspect-square bg-muted relative">
                <img src={`https://picsum.photos/seed/collection${i}/400/400`} alt="Collection" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="font-bold mb-1">Aesthetic {i}</h3>
                  <p className="text-xs text-white/70">12 items</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
