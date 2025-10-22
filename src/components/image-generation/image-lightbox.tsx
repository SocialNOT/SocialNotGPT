"use client";

import React from "react";
import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { GeneratedImage } from "./image-gallery";
import { Button } from "../ui/button";
import { Download } from "lucide-react";

interface ImageLightboxProps {
  image: GeneratedImage | null;
  onOpenChange: (isOpen: boolean) => void;
}

export function ImageLightbox({ image, onOpenChange }: ImageLightboxProps) {
  const handleDownload = () => {
    if (image?.url) {
      // For cross-origin images, we need to fetch and create a blob URL
      fetch(image.url)
        .then(response => response.blob())
        .then(blob => {
          const url = window.URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = `opensource-ai-${Date.now()}.png`;
          document.body.appendChild(a);
          a.click();
          a.remove();
          window.URL.revokeObjectURL(url);
        })
        .catch(e => console.error("Download failed:", e));
    }
  };


  return (
    <Dialog open={!!image} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl">
        {image && (
          <>
            <DialogHeader>
              <DialogTitle>Generated Image</DialogTitle>
              <DialogDescription className="font-code text-xs">
                {image.prompt}
              </DialogDescription>
            </DialogHeader>
            <div className="relative aspect-square w-full rounded-lg overflow-hidden">
              <Image
                src={image.url}
                alt={image.prompt}
                fill
                className="object-contain"
              />
            </div>
            <Button onClick={handleDownload}>
              <Download className="mr-2 h-4 w-4"/>
              Download
            </Button>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
