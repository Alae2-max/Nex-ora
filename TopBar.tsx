import { Search, Bell, Menu } from "lucide-react";
import { Link } from "wouter";
import { currentUser } from "@/data/mockData";
import { Input } from "@/components/ui/input";

export function TopBar() {
  return (
    <div className="sticky top-0 z-40 w-full backdrop-blur-xl bg-background/60 border-b border-border/40 h-16 flex items-center justify-between px-4 md:px-6">
      <div className="md:hidden flex items-center gap-2">
        <span className="font-display font-bold text-xl tracking-tight text-primary">AURA</span>
      </div>
      
      <div className="hidden md:flex flex-1 max-w-md mx-4 relative">
        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <Input 
          placeholder="Search Aura..." 
          className="pl-10 bg-white/5 border-white/10 rounded-full h-10 focus-visible:ring-primary/50"
        />
      </div>

      <div className="flex items-center gap-4 ml-auto">
        <button className="relative p-2 rounded-full hover:bg-white/5 transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full"></span>
        </button>
        <Link href="/profile">
          <div className="w-8 h-8 rounded-full overflow-hidden cursor-pointer ring-2 ring-primary/20 hover:ring-primary/50 transition-all">
            <img src={currentUser.avatar} alt={currentUser.name} className="w-full h-full object-cover" />
          </div>
        </Link>
      </div>
    </div>
  );
}
