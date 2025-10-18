
"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Cpu, Bot, BatteryCharging, Printer, ArrowRight } from "lucide-react";
import { ImageGallery } from "./components/image-gallery";
import { NotificationBar } from "./components/notification-bar";

const capabilities = [
  {
    title: "Internet of Things",
    description: "Develop connected devices that interact with the physical world, from smart sensors to automated systems.",
    icon: <Cpu className="h-8 w-8 text-primary" />,
  },
  {
    title: "Robotics & Automation",
    description: "Design, build, and program robots for various tasks, from simple movements to complex operations.",
    icon: <Bot className="h-8 w-8 text-primary" />,
  },
  {
    title: "Electric Vehicles",
    description: "Explore the future of mobility by working on electric bike conversions and battery management systems.",
    icon: <BatteryCharging className="h-8 w-8 text-primary" />,
  },
  {
    title: "3D Printing",
    description: "Bring your digital designs to life with our 3D printers, perfect for rapid prototyping and custom parts.",
    icon: <Printer className="h-8 w-8 text-primary" />,
  },
];

const heroImages = PlaceHolderImages.filter((img) =>
  img.id.startsWith("hero-")
);
const aboutImage = PlaceHolderImages.find((img) => img.id === "about-lab");
const respirexImage = PlaceHolderImages.find((img) => img.id === "respirex-project");
const galleryImages = PlaceHolderImages.filter((img) => img.id.startsWith("gallery-"));

export default function Home() {
    const plugin = useRef(
        Autoplay({ delay: 5000, stopOnInteraction: false })
    );

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[80vh] w-full">
        <Carousel
          className="w-full h-full"
          plugins={[plugin.current]}
          opts={{ loop: true }}
        >
          <CarouselContent>
            {heroImages.map((image, index) => (
              <CarouselItem key={index}>
                <div className="relative h-[60vh] md:h-[80vh] w-full">
                  <Image
                    src={image.imageUrl}
                    alt={image.description}
                    fill
                    className="object-cover"
                    data-ai-hint={image.imageHint}
                    priority={index === 0}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
        <div className="absolute inset-0 flex items-center justify-start text-left">
            <div className="container mx-auto px-4">
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold animate-color-cycle-glow">
                    PSVPEC Tinkerers Hub
                </h1>
                <p className="mt-4 max-w-2xl text-lg md:text-xl text-muted-foreground">
                    Where curiosity meets creation. We are a student-run community dedicated to exploring technology, building innovative projects, and fostering a culture of learning by doing.
                </p>
                <div className="mt-8 flex gap-4">
                    <Button asChild size="lg">
                        <Link href="/projects">Explore Projects</Link>
                    </Button>
                    <Button asChild size="lg" variant="outline">
                        <Link href="/workshops">Join a Workshop</Link>
                    </Button>
                </div>
            </div>
        </div>
      </section>

      <NotificationBar />

      {/* Capabilities Section */}
      <section className="py-16 md:py-24 bg-transparent">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-block p-2 border-4 rounded-xl animate-border-cycle mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">
              Our Capabilities
            </h2>
          </div>
          <p className="text-xl text-muted-foreground text-center mb-12 max-w-3xl mx-auto">
            We provide the tools, space, and mentorship to innovate in various high-tech domains.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {capabilities.map((capability) => (
              <Card
                key={capability.title}
                className="bg-card/50 backdrop-blur-sm border-border/50 text-center flex flex-col items-center p-4"
              >
                <CardHeader>
                  <div className="mx-auto bg-muted rounded-full p-4">
                    {capability.icon}
                  </div>
                </CardHeader>
                <CardContent className="flex flex-col flex-grow">
                  <CardTitle className="text-xl">{capability.title}</CardTitle>
                  <CardDescription className="mt-2 text-muted-foreground flex-grow">
                    {capability.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      {aboutImage && (
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-block p-2 border-4 rounded-xl animate-border-cycle mb-6">
                  <h2 className="text-3xl md:text-4xl font-bold">
                    About the Lab
                  </h2>
                </div>
                <p className="text-muted-foreground text-lg mb-4">
                  Spanning 2200 sq. ft., the Tinkering Lab at PSVPEC is a dedicated innovation space designed to promote hands-on learning, creativity, and interdisciplinary collaboration. Equipped with tools for embedded IoT, robotics, EVs, and 3D modelling, the lab empowers students to turn ideas into real-world solutions. 
                </p>
                <p className="text-muted-foreground text-lg">
                  Managed by student teams and faculty, it enables advanced projects and prototype development, fostering a strong culture of innovation and entrepreneurship on campus.
                </p>
              </div>
              <div className="relative w-full h-80 lg:h-96 rounded-lg overflow-hidden shadow-2xl shadow-primary/20">
                <Image
                  src={aboutImage.imageUrl}
                  alt={aboutImage.description}
                  fill
                  className="object-cover"
                  data-ai-hint={aboutImage.imageHint}
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Project Spotlight */}
      {respirexImage && (
        <section className="py-16 md:py-24 bg-card/30">
          <div className="container mx-auto px-4 text-center">
            <div className="inline-block p-2 border-4 rounded-xl animate-border-cycle mb-12">
                <h2 className="text-3xl md:text-4xl font-bold">
                Project Spotlight
                </h2>
            </div>
            <Card className="grid grid-cols-1 md:grid-cols-5 gap-0 overflow-hidden border-border/50 text-left">
              <div className="md:col-span-2 relative min-h-[300px]">
                <Image
                  src={respirexImage.imageUrl}
                  alt={respirexImage.description}
                  fill
                  className="object-cover"
                  data-ai-hint={respirexImage.imageHint}
                />
              </div>
              <div className="md:col-span-3 p-8 flex flex-col justify-center">
                <h3 className="text-2xl font-bold mb-2">RESPIREX</h3>
                <p className="text-muted-foreground mb-4">
                  A low-cost, open-source DIY ventilator designed to be rapidly manufactured during health crises. It provides essential respiratory support and can be assembled using readily available parts and 3D-printed components.
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="bg-primary/20 text-primary px-3 py-1 rounded-full text-sm">3D Printing</span>
                  <span className="bg-primary/20 text-primary px-3 py-1 rounded-full text-sm">Arduino</span>
                  <span className="bg-primary/20 text-primary px-3 py-1 rounded-full text-sm">Electronics</span>
                  <span className="bg-primary/20 text-primary px-3 py-1 rounded-full text-sm">Mechanical Design</span>
                </div>
                <Button asChild className="self-start">
                  <Link href="/projects">
                    See All Projects <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </Card>
          </div>
        </section>
      )}

      {/* Image Gallery Section */}
      <section className="py-16 md:py-24">
          <div className="container mx-auto px-4 text-center">
              <div className="inline-block p-2 border-4 rounded-xl animate-border-cycle mb-12">
                <h2 className="text-3xl md:text-4xl font-bold">
                    Lab Moments
                </h2>
              </div>
              <ImageGallery images={galleryImages} />
          </div>
      </section>

      {/* Video Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
            <div className="inline-block p-2 border-4 rounded-xl animate-border-cycle mb-12">
                <h2 className="text-3xl md:text-4xl font-bold">
                    Take a Tour
                </h2>
            </div>
          <div className="aspect-video max-w-4xl mx-auto rounded-lg overflow-hidden border-2 border-primary/50 shadow-2xl shadow-primary/20">
            <iframe
              width="100%"
              height="100%"
              src="https://www.youtube.com/embed/nkRZ95X51ls?autoplay=1&mute=0&loop=1&playlist=nkRZ95X51ls"
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </section>
    </div>
  );
}
