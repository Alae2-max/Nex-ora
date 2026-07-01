import { AppLayout } from "@/components/layout/AppLayout";
import { Input } from "@/components/ui/input";
import { Search as SearchIcon, Users, Hash, MapPin } from "lucide-react";
import { useState } from "react";
import { users } from "@/data/mockData";

export default function Search() {
  const [query, setQuery] = useState("");

  const filteredUsers = query ? users.filter(u => 
    u.username.toLowerCase().includes(query.toLowerCase()) || 
    u.name.toLowerCase().includes(query.toLowerCase())
  ) : [];

  return (
    <AppLayout>
      <div className="max-w-3xl mx-auto py-8 px-4">
        <div className="relative mb-8">
          <SearchIcon className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input 
            placeholder="Search Aura..." 
            className="pl-12 h-14 text-lg bg-card border-border/50 rounded-2xl"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        {query && (
          <div className="space-y-6">
            <section>
              <h2 className="font-bold text-lg mb-4 flex items-center gap-2"><Users className="w-5 h-5 text-primary" /> Users</h2>
              <div className="space-y-3">
                {filteredUsers.length > 0 ? filteredUsers.map(user => (
                  <div key={user.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-card/50 transition cursor-pointer">
                    <div className="flex items-center gap-3">
                      <img src={user.avatar} className="w-12 h-12 rounded-full" alt={user.name} />
                      <div>
                        <p className="font-bold">{user.username}</p>
                        <p className="text-sm text-muted-foreground">{user.name}</p>
                      </div>
                    </div>
                    <button className="px-4 py-1.5 bg-primary/10 text-primary font-medium text-sm rounded-full">Follow</button>
                  </div>
                )) : <p className="text-muted-foreground text-sm">No users found.</p>}
              </div>
            </section>
          </div>
        )}

        {!query && (
          <div className="grid grid-cols-2 gap-4">
            <div className="p-6 rounded-2xl bg-gradient-to-br from-primary/20 to-purple-500/20 border border-primary/20 cursor-pointer">
              <Hash className="w-8 h-8 text-primary mb-3" />
              <h3 className="font-bold text-lg">Trending Tags</h3>
            </div>
            <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/20 cursor-pointer">
              <MapPin className="w-8 h-8 text-blue-500 mb-3" />
              <h3 className="font-bold text-lg">Places near you</h3>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
