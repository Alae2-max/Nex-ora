import { AppLayout } from "@/components/layout/AppLayout";
import { communities } from "@/data/mockData";
import { Users, Shield, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Communities() {
  return (
    <AppLayout>
      <div className="max-w-5xl mx-auto py-8 px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-display text-3xl font-bold mb-2">Communities</h1>
            <p className="text-muted-foreground">Find your people. Join the culture.</p>
          </div>
          <Button className="gap-2 rounded-full">
            <Plus className="w-4 h-4" /> Create Community
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {communities.map(comm => (
            <div key={comm.id} className="rounded-3xl border border-border/50 bg-card overflow-hidden group hover:border-primary/50 transition-colors">
              <div className="h-32 bg-muted relative">
                <img src={comm.image} alt={comm.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-90"></div>
              </div>
              <div className="p-6 pt-0 relative">
                <div className="w-16 h-16 rounded-2xl bg-card border-4 border-background absolute -top-8 flex items-center justify-center overflow-hidden shadow-sm">
                  <Shield className="w-8 h-8 text-primary" />
                </div>
                <div className="mt-10">
                  <h3 className="font-bold text-lg mb-1">{comm.name}</h3>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground mb-4">
                    <Users className="w-3 h-3" />
                    <span>{(comm.members / 1000).toFixed(1)}k members</span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-6 line-clamp-2">
                    {comm.description}
                  </p>
                  <Button className="w-full rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-colors">
                    Join Community
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
