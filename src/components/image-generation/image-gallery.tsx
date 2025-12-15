"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Card } from "@/components/ui/card";
import { ImageLightbox } from "./image-lightbox";

export interface GeneratedImage {
  id: string;
  url: string;
  prompt: string;
}

interface ImageGalleryProps {
  images: GeneratedImage[];
}

export function ImageGallery({ images }: ImageGalleryProps) {
  const [selectedImage, setSelectedImage] = useState<GeneratedImage | null>(null);

  if (images.length === 0) {
    return (
      <div className="text-center text-muted-foreground p-4 border-2 border-dashed rounded-lg h-full flex items-center justify-center">
        <p className="text-xs">Your generated images will appear here.</p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
        {images.map((image) => (
          <Card
            key={image.id}
            className="overflow-hidden cursor-pointer group relative animate-in fade-in-0 zoom-in-95 duration-300"
            onClick={() => setSelectedImage(image)}
          >
            <Image
              src={image.url}
              alt={image.prompt}
              width={150}
              height={150}
              className="object-cover w-full h-full aspect-square group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <p className="text-white text-[10px] p-1 text-center line-clamp-3">
                {image.prompt}
              </p>
            </div>
          </Card>
        ))}
      </div>
      <ImageLightbox
        image={selectedImage}
        onOpenChange={(isOpen) => !isOpen && setSelectedImage(null)}
      />
    </>
  );
}
