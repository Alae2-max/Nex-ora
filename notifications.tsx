import { AppLayout } from "@/components/layout/AppLayout";
import { notifications, users } from "@/data/mockData";
import { Heart, MessageCircle, UserPlus } from "lucide-react";
import { motion } from "framer-motion";

export default function Notifications() {
  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto py-8 px-4">
        <h1 className="font-display text-3xl font-bold mb-8">Notifications</h1>
        
        <div className="space-y-4">
          {notifications.map((notif, i) => {
            const user = users.find(u => u.id === notif.userId)!;
            const Icon = notif.type === 'like' ? Heart : notif.type === 'comment' ? MessageCircle : UserPlus;
            const iconColor = notif.type === 'like' ? 'text-destructive' : notif.type === 'comment' ? 'text-blue-500' : 'text-primary';
            
            return (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                key={notif.id} 
                className={`p-4 rounded-2xl flex items-center gap-4 transition-colors hover:bg-card/50 ${!notif.read ? 'bg-primary/5 border border-primary/20' : 'bg-transparent border border-transparent'}`}
              >
                <div className="relative shrink-0">
                  <img src={user.avatar} alt={user.name} className="w-12 h-12 rounded-full object-cover" />
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-background flex items-center justify-center shadow-sm">
                    <Icon className={`w-3.5 h-3.5 ${iconColor}`} />
                  </div>
                </div>
                <div className="flex-1">
                  <p className="text-sm">
                    <span className="font-bold">{user.username}</span> {notif.content}
                  </p>
                  <span className="text-xs text-muted-foreground">2 hours ago</span>
                </div>
                {notif.type === 'follow' && (
                  <button className="px-4 py-1.5 text-sm font-medium bg-primary text-primary-foreground rounded-full hover:bg-primary/90">
                    Follow Back
                  </button>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </AppLayout>
  );
}
