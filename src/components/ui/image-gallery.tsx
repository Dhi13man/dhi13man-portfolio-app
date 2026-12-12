"use client";

import { useState, useEffect, useRef, useCallback, memo } from "react";
import ExportedImage from "next-image-export-optimizer";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "./button";

export interface ImageGalleryProps {
  images: string[];
  alt: string;
  className?: string;
  imageClassName?: string;
  thumbnailSize?: "sm" | "md" | "lg";
}

const sizeClasses = {
  sm: "w-12 h-12",
  md: "w-24 h-24",
  lg: "w-32 h-32",
};

export const ImageGallery = memo(function ImageGallery({
  images,
  alt,
  className = "",
  imageClassName = "",
  thumbnailSize = "md",
}: ImageGalleryProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [imageErrors, setImageErrors] = useState<Set<number>>(new Set());

  const opener = useRef<HTMLAnchorElement | null>(null);
  useEffect(() => {
    if (!lightboxOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previous;
    };
  }, [lightboxOpen]);

  const handleImageError = useCallback((index: number) => {
    setImageErrors((prev) => new Set(prev).add(index));
  }, []);

  if (!images || images.length === 0) return null;

  const openLightbox = (index: number, target: HTMLAnchorElement) => {
    opener.current = target;
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    opener.current?.focus();
  };

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") goToPrevious();
    if (e.key === "ArrowRight") goToNext();
  };

  const single = images.length === 1;
  return (
    <>
      <div className={`flex flex-wrap gap-2 mt-4 ${className}`}>
        {images.map((image, index) => (
          <a
            key={image}
            href={image}
            className={`relative ${sizeClasses[thumbnailSize]} overflow-hidden border border-border bg-surface hover:border-accent ${imageClassName}`}
            onClick={(event) => {
              if (
                event.metaKey ||
                event.ctrlKey ||
                event.shiftKey ||
                event.altKey
              )
                return;
              event.preventDefault();
              openLightbox(index, event.currentTarget);
            }}
            onKeyDown={(event) => {
              if (event.key === " ") {
                event.preventDefault();
                openLightbox(index, event.currentTarget);
              }
            }}
            aria-label={
              single
                ? `View ${alt}`
                : `View image ${index + 1} of ${images.length}: ${alt}`
            }
          >
            {imageErrors.has(index) ? (
              <span>Image unavailable</span>
            ) : (
              <ExportedImage
                src={image}
                alt={single ? alt : `${alt} - Image ${index + 1}`}
                fill
                className="object-contain"
                sizes={{ sm: "48px", md: "96px", lg: "128px" }[thumbnailSize]}
                onError={() => handleImageError(index)}
              />
            )}
            {!single && index === 0 && (
              <span className="absolute top-1 right-1 bg-background px-1 text-12">
                +{images.length - 1}
              </span>
            )}
          </a>
        ))}
      </div>
      <Lightbox
        isOpen={lightboxOpen}
        images={images}
        currentIndex={currentIndex}
        onClose={closeLightbox}
        onPrevious={goToPrevious}
        onNext={goToNext}
        onKeyDown={handleKeyDown}
        alt={alt}
      />
    </>
  );
});

interface LightboxProps {
  isOpen: boolean;
  images: string[];
  currentIndex: number;
  onClose: () => void;
  onPrevious: () => void;
  onNext: () => void;
  onKeyDown: (e: React.KeyboardEvent) => void;
  alt: string;
}

function Lightbox({
  isOpen,
  images,
  currentIndex,
  onClose,
  onPrevious,
  onNext,
  onKeyDown,
  alt,
}: LightboxProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Focus trap and initial focus
  useEffect(() => {
    if (!isOpen || !dialogRef.current) return;

    // Focus the close button when lightbox opens
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;

      const focusableElements = dialogRef.current?.querySelectorAll(
        'button, [tabindex]:not([tabindex="-1"])',
      );
      if (!focusableElements?.length) return;

      const firstElement = focusableElements[0] as HTMLElement;
      const lastElement = focusableElements[
        focusableElements.length - 1
      ] as HTMLElement;

      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          e.preventDefault();
          lastElement.focus();
        }
      } else {
        if (document.activeElement === lastElement) {
          e.preventDefault();
          firstElement.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      ref={dialogRef}
      className="fixed inset-0 z-50 bg-background flex flex-col items-center gap-3 p-4"
      onClick={onClose}
      onKeyDown={onKeyDown}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
    >
      {/* Close button */}
      <Button
        ref={closeButtonRef}
        variant="ghost"
        size="sm"
        className="self-end shrink-0 bg-background"
        onClick={onClose}
        aria-label="Close"
      >
        <X className="w-5 h-5" />
      </Button>

      {/* Image */}
      <div
        key={currentIndex}
        className="relative min-h-0 w-full max-w-7xl flex-1"
        onClick={(e) => e.stopPropagation()}
        role="img"
        aria-label={`${alt} - Image ${currentIndex + 1} of ${images.length}`}
      >
        <ExportedImage
          src={images[currentIndex]}
          alt={`${alt} - Image ${currentIndex + 1}`}
          fill
          className="object-contain"
          sizes="(max-width: 1280px) 100vw, 1280px"
        />
      </div>

      {images.length > 1 && (
        <div className="flex shrink-0 items-center gap-3">
          <Button
            variant="ghost"
            size="sm"
            className="bg-background"
            onClick={(e) => {
              e.stopPropagation();
              onPrevious();
            }}
            aria-label="Previous image"
          >
            <ChevronLeft className="w-6 h-6" />
          </Button>
          <div
            className="px-3 py-1.5 bg-surface border border-border rounded text-14 font-mono text-text-secondary"
            aria-live="polite"
            aria-atomic="true"
          >
            {currentIndex + 1} / {images.length}
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="bg-background"
            onClick={(e) => {
              e.stopPropagation();
              onNext();
            }}
            aria-label="Next image"
          >
            <ChevronRight className="w-6 h-6" />
          </Button>
        </div>
      )}
    </div>
  );
}
