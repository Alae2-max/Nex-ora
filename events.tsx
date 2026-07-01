import { AppLayout } from "@/components/layout/AppLayout";
import { events } from "@/data/mockData";
import { Calendar, MapPin, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Events() {
  return (
    <AppLayout>
      <div className="max-w-5xl mx-auto py-8 px-4">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="font-display text-3xl font-bold mb-2">Events</h1>
            <p className="text-muted-foreground">Discover cultural events near you.</p>
          </div>
          <Button className="rounded-full bg-primary">Create Event</Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {events.map(event => (
            <div key={event.id} className="flex flex-col sm:flex-row bg-card rounded-2xl border border-border/50 overflow-hidden hover:border-primary/50 transition group">
              <div className="w-full sm:w-48 h-48 bg-muted shrink-0 relative overflow-hidden">
                <img src={event.image} alt={event.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                <div className="absolute top-3 left-3 px-3 py-1 bg-primary/90 text-primary-foreground backdrop-blur-md rounded-lg text-xs font-bold text-center">
                  <span className="block text-[10px] uppercase opacity-80">OCT</span>
                  <span className="text-lg">24</span>
                </div>
              </div>
              <div className="p-6 flex flex-col justify-between flex-1">
                <div>
                  <h3 className="font-bold text-xl mb-2">{event.name}</h3>
                  <div className="space-y-2 text-sm text-muted-foreground mb-4">
                    <div className="flex items-center gap-2"><MapPin className="w-4 h-4" /> {event.location}</div>
                    <div className="flex items-center gap-2"><Calendar className="w-4 h-4" /> 8:00 PM - 2:00 AM</div>
                    <div className="flex items-center gap-2"><Users className="w-4 h-4" /> {event.attendees} Attending</div>
                  </div>
                </div>
                <Button className="w-full sm:w-auto rounded-full bg-white/5 border border-white/10 hover:bg-primary hover:border-primary hover:text-white transition">
                  RSVP
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
