import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "lucide-react";
import type { Event } from "@/lib/types";

interface TimelineProps {
  events: Event[];
}

export function Timeline({ events }: TimelineProps) {
  const upcomingEvents = events.filter(e => e.type === 'upcoming').sort((a,b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  const pastEvents = events.filter(e => e.type === 'past').sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const renderEvent = (event: Event) => (
    <div key={event.id} className="relative pl-8 sm:pl-12 py-6 group">
      <div className="flex items-center absolute left-0 sm:left-4 h-full">
         <div className="w-px h-full bg-border -translate-x-1/2"></div>
         <div className="absolute w-4 h-4 rounded-full bg-primary border-4 border-background group-hover:scale-125 transition-transform"></div>
         <Calendar className="absolute w-6 h-6 p-1 text-primary-foreground rounded-full bg-primary transition-transform" style={{left: '-0.2rem'}} />
      </div>
      <Card className="bg-card/50 transition-all duration-300 hover:border-primary/80">
        <CardHeader>
          <div className="flex justify-between items-start">
            <CardTitle className="mb-1 text-xl">{event.title}</CardTitle>
            <Badge variant={event.type === 'upcoming' ? 'default' : 'secondary'}>
              {formatDate(event.date)}
            </Badge>
          </div>
          <CardDescription>{event.description}</CardDescription>
        </CardHeader>
      </Card>
    </div>
  );

  return (
    <div className="max-w-3xl mx-auto">
      {upcomingEvents.length > 0 && (
        <>
          <h2 className="text-2xl font-bold mt-12 mb-4 text-glow">Upcoming Events</h2>
          <div>
            {upcomingEvents.map(renderEvent)}
          </div>
        </>
      )}
      {pastEvents.length > 0 && (
        <>
          <h2 className="text-2xl font-bold mt-16 mb-4 text-glow">Past Events</h2>
          <div>
            {pastEvents.map(renderEvent)}
          </div>
        </>
      )}
    </div>
  );
}
