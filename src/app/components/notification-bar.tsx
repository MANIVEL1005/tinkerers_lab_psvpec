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
            <div className="absolute inset-y-0 left-0 flex items-center animate-scroll-left">
              {notifications.concat(notifications).map((notification, index) => (
                <div key={index} className="flex-shrink-0 flex items-center mx-4">
                  <Badge variant="destructive" className="mr-3 animate-pulse">NEW</Badge>
                  <p className="text-sm text-foreground/80 whitespace-nowrap">{notification}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
