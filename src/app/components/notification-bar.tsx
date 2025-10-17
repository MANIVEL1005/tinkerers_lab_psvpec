import { Badge } from "@/components/ui/badge";
import { Megaphone } from "lucide-react";

const notifications = [
  { id: 1, text: "Innovate-a-Thon 2024 registrations are now open! Don't miss out." },
  { id: 2, text: "New workshop announced: 'Advanced PCB Design'. Limited seats available." },
  { id: 3, text: "Guest lecture on 'The Future of Electric Vehicles' by an industry expert this Friday." },
  { id: 4, text: "Our project 'AI Waste Sorter' won the first prize at the National Tech Fest!" },
];

export function NotificationBar() {
  return (
    <div className="relative flex overflow-hidden bg-primary/10 py-3 border-y border-primary/20">
      <div className="flex animate-marquee-infinite whitespace-nowrap">
        {notifications.map((notification) => (
          <div key={notification.id} className="flex items-center mx-6">
            <Badge variant="destructive" className="mr-3 animate-pulse">NEW</Badge>
            <p className="text-sm text-foreground">{notification.text}</p>
          </div>
        ))}
      </div>

       <div className="absolute top-0 flex animate-marquee-infinite2 whitespace-nowrap">
        {notifications.map((notification) => (
          <div key={notification.id} className="flex items-center mx-6">
            <Badge variant="destructive" className="mr-3 animate-pulse">NEW</Badge>
            <p className="text-sm text-foreground">{notification.text}</p>
          </div>
        ))}
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background"></div>
    </div>
  );
}
