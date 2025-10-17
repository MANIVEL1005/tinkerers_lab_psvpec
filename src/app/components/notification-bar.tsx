import { Badge } from "@/components/ui/badge";

const notifications = [
  "New Workshop: Introduction to PCB Design on Oct 28th!",
  "Innovate-a-Thon 2024 registrations are now open!",
  "Guest lecture on Electric Vehicle technology this Friday.",
  "Our team won first place in the National Robotics Competition!",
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
            <div className="absolute inset-0 animate-scroll-up">
              {notifications.map((notification, index) => (
                <div key={index} className="h-full flex items-center">
                  <Badge variant="destructive" className="mr-3 animate-pulse">NEW</Badge>
                  <p className="text-sm text-foreground/80">{notification}</p>
                </div>
              ))}
               {/* Duplicate the first notification to create a seamless loop */}
               <div className="h-full flex items-center">
                  <Badge variant="destructive" className="mr-3 animate-pulse">NEW</Badge>
                  <p className="text-sm text-foreground/80">{notifications[0]}</p>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
