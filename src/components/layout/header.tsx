
"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { useUser, useAuth } from "@/firebase";
import { signOut } from "firebase/auth";
import { useToast } from "@/hooks/use-toast";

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
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const router = useRouter();
  const { toast } = useToast();
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    if (user) {
      user.getIdTokenResult().then(idTokenResult => {
        setIsAdmin(!!idTokenResult.claims.admin);
      });
    } else {
      setIsAdmin(false);
    }
  }, [user]);

  const mousePos = useRef({ x: -9999, y: -9999 });
  const navRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const animationFrameId = useRef<number>();

  const handleLogout = async () => {
    try {
      if(auth) {
        await signOut(auth);
        toast({
          title: "Logged Out",
          description: "You have been successfully logged out.",
        });
        router.push('/');
      }
    } catch (error) {
      console.error("Logout error:", error);
      toast({
        title: "Logout Failed",
        description: "An error occurred while logging out. Please try again.",
        variant: "destructive",
      });
    }
  };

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

  const allNavLinks = [...navLinks];
  if (isAdmin) {
    allNavLinks.push({ href: "/admin", label: "Admin" });
  }


  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-lg transition-all duration-300"
      )}
    >
      <div className="container mx-auto flex h-20 items-center justify-between">
        <div className="flex flex-shrink-0 items-center gap-4">
            <Link href="https://makerbhavanfoundation.org/" target="_blank" rel="noopener noreferrer" className="block transition-transform hover:scale-110">
                <Image src="https://makerbhavanfoundation.org/andromeda/wp-content/uploads/2020/04/MBF_Logo_2020_2x.png" alt="MBF Logo" width={50} height={50} />
            </Link>
            <Link href="/" className="hidden sm:flex items-center gap-4">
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
        </div>
        <nav className="hidden md:flex items-center gap-1">
          {allNavLinks.map((link, i) => (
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
           {user ? (
            <>
              <Button asChild variant="ghost" className={cn(pathname === "/dashboard" ? "text-primary font-semibold" : "")}>
                <Link href="/dashboard">Dashboard</Link>
              </Button>
              <Button variant="ghost" onClick={handleLogout}>Logout</Button>
            </>
           ) : (
            <>
              <Button asChild variant="ghost" className={cn(pathname === "/login" ? "text-primary font-semibold" : "")}>
                <Link href="/login">Login</Link>
              </Button>
              <Button asChild className={cn(pathname === "/register" ? "bg-primary/80" : "")}>
                <Link href="/register">Register</Link>
              </Button>
            </>
          )}
        </nav>
        <div className="flex flex-shrink-0 items-center justify-end">
            <Link href="https://psvpec.in/" target="_blank" rel="noopener noreferrer" className="block transition-transform hover:scale-110">
                 <Image src="https://psvpec.in/wp-content/uploads/2025/04/Logo-Prince-Header-2048x300.png" alt="PSVPEC Logo" width={120} height={30} className="w-auto h-8"/>
            </Link>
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
                  {allNavLinks.map((link) => (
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
                   {user ? (
                    <>
                      <Button asChild variant="ghost" className="text-lg justify-start" onClick={() => setMobileMenuOpen(false)}>
                        <Link href="/dashboard">Dashboard</Link>
                      </Button>
                      <Button variant="ghost" className="text-lg justify-start" onClick={() => { handleLogout(); setMobileMenuOpen(false); }}>Logout</Button>
                    </>
                   ) : (
                    <>
                      <Button asChild variant="ghost" className="text-lg justify-start" onClick={() => setMobileMenuOpen(false)}>
                        <Link href="/login">Login</Link>
                      </Button>
                      <Button asChild className="text-lg justify-start" onClick={() => setMobileMenuOpen(false)}>
                        <Link href="/register">Register</Link>
                      </Button>
                    </>
                   )}
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Header;
