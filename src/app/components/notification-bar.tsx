
import Link from "next/link";
import { Badge } from "@/components/ui/badge";

const notifications = [
  { text: "Vishwakarma Award 2025 BY MBF", href: "https://makerbhavanfoundation.org/vishwakarma-award/competition-details/" },
  { text: "Smart India Hackathon (SIH) 2025", href: "https://www.sih.gov.in/" },
  { text: "New Workshop: Introduction to PCB Design on Oct 28th!", href: "/workshops" },
  { text: "Innovate-a-Thon 2024 registrations are now open!", href: "/events" },
];

export function NotificationBar() {
  return (
    <div className="bg-primary/10 border-y border-primary/20">
      <div className="container mx-auto px-4">
        <div className="relative flex h-12 items-center overflow-hidden">
          <div className="flex-shrink-0 font-bold text-primary pr-4">
            Recent Activities
          </div>
          <div className="flex-grow h-full relative">
            <div className="absolute inset-y-0 left-0 flex items-center animate-scroll-left">
              {notifications.concat(notifications).map((notification, index) => (
                <Link key={index} href={notification.href} className="flex-shrink-0 flex items-center mx-4 group" target={notification.href.startsWith('http') ? '_blank' : '_self'} rel="noopener noreferrer">
                  <Badge variant="destructive" className="mr-3 animate-pulse">NEW</Badge>
                  <p className="text-sm text-foreground/80 whitespace-nowrap group-hover:text-primary group-hover:underline">
                    {notification.text}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
