import { Link, useLocation } from "wouter";
import { Home, Compass, PlusSquare, MessageSquare, User } from "lucide-react";
import { cn } from "@/lib/utils";

const mobileNavItems = [
  { icon: Home, label: "Home", href: "/feed" },
  { icon: Compass, label: "Explore", href: "/explore" },
  { icon: PlusSquare, label: "Create", href: "/create" },
  { icon: MessageSquare, label: "Messages", href: "/messages" },
  { icon: User, label: "Profile", href: "/profile" },
];

export function MobileNav() {
  const [location] = useLocation();

  return (
    <div className="md:hidden fixed bottom-0 w-full bg-background/80 backdrop-blur-xl border-t border-border/40 pb-safe z-50">
      <div className="flex items-center justify-around h-16 px-2">
        {mobileNavItems.map((item) => {
          const isActive = location === item.href;
          return (
            <Link key={item.href} href={item.href}>
              <div className="flex flex-col items-center justify-center w-full h-full p-2 group cursor-pointer">
                <item.icon 
                  className={cn(
                    "w-6 h-6 mb-1 transition-all", 
                    isActive ? "text-primary fill-primary/20" : "text-muted-foreground group-hover:text-foreground"
                  )} 
                />
                <span className={cn(
                  "text-[10px] font-medium transition-colors",
                  isActive ? "text-primary" : "text-muted-foreground"
                )}>
                  {item.label}
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
