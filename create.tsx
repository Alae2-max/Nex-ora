import { AppLayout } from "@/components/layout/AppLayout";
import { Image as ImageIcon, Video, MapPin, Tag, Calendar, Smile } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Create() {
  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto py-8 px-4">
        <h1 className="font-display text-3xl font-bold mb-8">Create Post</h1>

        <div className="bg-card rounded-3xl p-6 border border-border/50">
          <div className="aspect-video bg-muted/50 rounded-2xl border-2 border-dashed border-border/50 flex flex-col items-center justify-center mb-6 cursor-pointer hover:bg-muted/80 transition-colors">
            <div className="w-16 h-16 rounded-full bg-background flex items-center justify-center mb-4 shadow-sm">
              <ImageIcon className="w-8 h-8 text-muted-foreground" />
            </div>
            <p className="font-medium">Click or drag to upload media</p>
            <p className="text-sm text-muted-foreground mt-1">Supports JPG, PNG, MP4</p>
          </div>

          <textarea 
            placeholder="Write a caption... share your vibe." 
            className="w-full bg-background border border-border/50 rounded-xl p-4 min-h-[120px] resize-none mb-4 focus:outline-none focus:ring-2 focus:ring-primary/50"
          ></textarea>

          <div className="flex flex-wrap gap-2 mb-8">
            <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-background border border-border/50 text-sm font-medium hover:bg-muted transition-colors">
              <Tag className="w-4 h-4 text-primary" /> Tag People
            </button>
            <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-background border border-border/50 text-sm font-medium hover:bg-muted transition-colors">
              <MapPin className="w-4 h-4 text-blue-500" /> Add Location
            </button>
            <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-background border border-border/50 text-sm font-medium hover:bg-muted transition-colors">
              <Smile className="w-4 h-4 text-yellow-500" /> Feeling/Activity
            </button>
            <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-background border border-border/50 text-sm font-medium hover:bg-muted transition-colors">
              <Calendar className="w-4 h-4 text-purple-500" /> Schedule
            </button>
          </div>

          <div className="flex justify-end gap-4 border-t border-border/40 pt-6">
            <Button variant="outline" className="rounded-full px-8">Save Draft</Button>
            <Button className="rounded-full px-8 bg-primary hover:bg-primary/90 text-primary-foreground">Share Post</Button>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
