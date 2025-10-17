import { events } from "@/lib/placeholder-data";
import { Timeline } from "./components/timeline";

export default function EventsPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl md:text-5xl font-bold text-center mb-4 text-glow">
        Events & Happenings
      </h1>
      <p className="text-xl text-muted-foreground text-center mb-12 max-w-3xl mx-auto">
        Stay updated with our latest workshops, competitions, and guest lectures.
      </p>

      <Timeline events={events} />
    </div>
  );
}
