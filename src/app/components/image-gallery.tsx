"use client";

import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { useRef } from "react";
import type { ImagePlaceholder } from "@/lib/placeholder-images";

interface ImageGalleryProps {
  images: ImagePlaceholder[];
}

export function ImageGallery({ images }: ImageGalleryProps) {
  const plugin = useRef(
    Autoplay({
      delay: 2000,
      stopOnInteraction: false,
      playOnInit: true,
      direction: 'forward',
    })
  );

  return (
    <div className="p-2 border-4 rounded-xl animate-border-cycle overflow-hidden">
      <Carousel
        plugins={[plugin.current]}
        className="w-full"
        opts={{
          loop: true,
          align: "start",
        }}
      >
        <CarouselContent className="-ml-4">
          {images.map((image) => (
            <CarouselItem key={image.id} className="pl-4 md:basis-1/2 lg:basis-1/3">
              <div className="p-1">
                <div className="relative aspect-video w-full overflow-hidden rounded-lg">
                  <Image
                    src={image.imageUrl}
                    alt={image.description}
                    fill
                    className="object-cover transition-transform duration-300 hover:scale-105"
                    data-ai-hint={image.imageHint}
                  />
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </div>
  );
}
