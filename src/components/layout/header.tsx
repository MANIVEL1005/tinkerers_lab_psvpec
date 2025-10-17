"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/events", label: "Events" },
  { href: "/workshops", label: "Workshops" },
  { href: "/team", label: "Team" },
  { href: "/chat", label: "Chat" },
];

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const mousePos = useRef({ x: -9999, y: -9999 });
  const navRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const animationFrameId = useRef<number>();

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      mousePos.current = { x: event.clientX, y: event.clientY };
    };
    window.addEventListener("mousemove", handleMouseMove);

    const animate = () => {
      navRefs.current.forEach((ref) => {
        if (ref) {
          const rect = ref.getBoundingClientRect();
          const centerX = rect.left + rect.width / 2;
          const centerY = rect.top + rect.height / 2;
          const distX = mousePos.current.x - centerX;
          const distY = mousePos.current.y - centerY;
          const dist = Math.hypot(distX, distY);
          
          const maxDist = 150;
          const intensity = Math.max(0, 1 - dist / maxDist);
          
          if (intensity > 0) {
            const glowSize = intensity * 15;
            const glowColor = `hsla(262.1, 83.3%, 57.8%, ${intensity * 0.7})`;
            ref.style.textShadow = `0 0 ${glowSize}px ${glowColor}, 0 0 ${glowSize * 1.5}px ${glowColor}`;
          } else {
            ref.style.textShadow = 'none';
          }
        }
      });
      animationFrameId.current = requestAnimationFrame(animate);
    };

    animationFrameId.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, []);

  const hubTitle = "Tinkerers Hub";

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-lg transition-all duration-300"
      )}
    >
      <div className="container mx-auto flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center gap-4">
          <span className="text-xl font-bold">
             {hubTitle.split("").map((char, index) => (
              <span
                key={index}
                className="animate-jump-and-color"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                {char === " " ? "\u00A0" : char}
              </span>
            ))}
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-2">
          {navLinks.map((link, i) => (
            <Button
              key={link.href}
              asChild
              variant="ghost"
              className={cn(
                "text-base transition-all duration-300",
                pathname === link.href ? "text-primary font-semibold" : ""
              )}
            >
              <Link href={link.href} ref={el => navRefs.current[i] = el}>{link.label}</Link>
            </Button>
          ))}
        </nav>
        <div className="hidden md:flex items-center gap-4 text-sm font-medium">
          <span>PSVPEC</span>
          <div className="h-6 w-px bg-border" />
          <span>MBF</span>
        </div>
        <div className="md:hidden">
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[300px] sm:w-[400px]">
              <div className="p-4">
                <Link href="/" className="flex items-center gap-2 mb-8" onClick={() => setMobileMenuOpen(false)}>
                  <span className="text-xl font-bold">Tinkerers Hub</span>
                </Link>
                <nav className="flex flex-col gap-4">
                  {navLinks.map((link) => (
                    <Button
                      key={link.href}
                      asChild
                      variant="ghost"
                      className={cn(
                        "text-lg justify-start",
                        pathname === link.href ? "text-primary font-semibold" : ""
                      )}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <Link href={link.href}>{link.label}</Link>
                    </Button>
                  ))}
                </nav>
                 <div className="flex items-center gap-4 text-sm font-medium mt-8">
                    <span>PSVPEC</span>
                    <div className="h-6 w-px bg-border" />
                    <span>MBF</span>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Header;
