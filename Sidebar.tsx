import { Link, useLocation } from "wouter";
import {
  Home,
  Compass,
  Film,
  Aperture,
  MessageSquare,
  Bell,
  Search,
  PlusSquare,
  User,
  Settings,
  Sparkles
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { icon: Home, label: "Home", href: "/feed" },
  { icon: Compass, label: "Explore", href: "/explore" },
  { icon: Film, label: "Reels", href: "/reels" },
  { icon: Aperture, label: "Stories", href: "/stories" },
  { icon: MessageSquare, label: "Messages", href: "/messages" },
  { icon: Bell, label: "Notifications", href: "/notifications" },
  { icon: Search, label: "Search", href: "/search" },
  { icon: PlusSquare, label: "Create", href: "/create" },
  { icon: User, label: "Profile", href: "/profile" },
  { icon: Settings, label: "Settings", href: "/settings" },
];

export function Sidebar() {
  const [location] = useLocation();

  return (
    <div className="hidden md:flex flex-col w-64 border-r border-border/40 bg-background/50 backdrop-blur-xl h-screen sticky top-0 px-4 py-8">
      <Link href="/feed" className="flex items-center gap-3 mb-10 px-4">
        <Sparkles className="w-8 h-8 text-primary" />
        <span className="font-display font-bold text-2xl tracking-tight text-foreground">AURA</span>
      </Link>

      <nav className="flex flex-col gap-2">
        {navItems.map((item) => {
          const isActive = location === item.href;
          return (
            <Link key={item.href} href={item.href}>
              <div
                className={cn(
                  "flex items-center gap-4 px-4 py-3 rounded-2xl transition-all duration-200 group cursor-pointer",
                  isActive 
                    ? "bg-primary/10 text-primary font-medium" 
                    : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
                )}
                data-testid={`nav-${item.label.toLowerCase()}`}
              >
                <item.icon className={cn("w-6 h-6 transition-transform group-hover:scale-110", isActive && "fill-primary/20")} />
                <span className="text-lg">{item.label}</span>
              </div>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
