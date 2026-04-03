import { useEffect, useRef, useState } from "react";
import { Dialog, DialogContent } from "./ui/dialog";
import { Button } from "./ui/button";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

interface ImageGalleryProps {
  images: { url: string; description?: string }[];
  isOpen: boolean;
  onClose: () => void;
  initialIndex?: number;
}

const ImageGallery = ({ images, isOpen, onClose, initialIndex = 0 }: ImageGalleryProps) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [isFading, setIsFading] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  const changeIndex = (nextIndex: number) => {
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    setIsFading(true);
    // duration matches CSS transition duration (200ms)
    timeoutRef.current = window.setTimeout(() => {
      setCurrentIndex(nextIndex);
      setIsFading(false);
      timeoutRef.current = null;
    }, 200);
  };

  const goToPrevious = () => changeIndex(currentIndex === 0 ? images.length - 1 : currentIndex - 1);
  const goToNext = () => changeIndex(currentIndex === images.length - 1 ? 0 : currentIndex + 1);
  // const goToImage = (index: number) => changeIndex(index);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") goToPrevious();
      if (e.key === "ArrowRight") goToNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, currentIndex]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    };
  }, []);

  if (!images || images.length === 0) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="w-[100hw] max-w-none h-[70vh] p-0 bg-black/10 backdrop-blur-sm border-none rounded-xl overflow-hidden [&>button]:hidden">
        <div className="relative w-full h-full flex items-center justify-center">
          {/* Close Button */}
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-4 right-4 z-50 text-gray-100 hover:bg-white/20 focus:ring-0 focus:ring-offset-0 border-none"
            onClick={onClose}
          >
            <X size={20} />
          </Button>

          {/* Main Image */}
          <div className="relative w-full h-full flex items-center justify-center">
            <div className={`transition-all duration-200 ${isFading ? "opacity-0 scale-95" : "opacity-100 scale-100"}`}>
              <img
                src={images[currentIndex].url}
                alt={images[currentIndex].description}
                className="w-full h-full object-cover"
              />
            </div>

              {/* Navigation Buttons */}
              {images.length > 1 && (
                <>
                  <button
                    aria-label="Previous"
                    onClick={(e) => {
                      e.stopPropagation();
                      goToPrevious();
                    }}
                    className="absolute left-2 top-1/2 -translate-y-1/2 z-[10000 ] hidden md:flex items-center justify-center h-10 w-10 rounded-full bg-black/40 hover:bg-black/60 text-white"
                  >
                    <ChevronLeft className="h-6 w-6" />
                  </button>
                  <button
                    aria-label="Next"
                    onClick={(e) => {
                      e.stopPropagation();
                      goToNext();
                    }}
                    className="absolute right-2 top-1/2 -translate-y-1/2 z-[10000 ] hidden md:flex items-center justify-center h-10 w-10 rounded-full bg-black/40 hover:bg-black/60 text-white"
                  >
                    <ChevronRight className="h-6 w-6" />
                  </button>
                </>
              )}
          </div>

          {/* Image Description */}
          <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-black/80 to-transparent p-6">
            <p className="text-white text-lg font-medium text-center">
              {images[currentIndex].description}
            </p>
          </div>

          {/* Thumbnail Navigation
          {images.length > 1 && (
            <div className="absolute bottom-20 left-1/2 -translate-x-1/2 flex gap-2 overflow-x-auto max-w-full px-4">
              {images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => goToImage(index)}
                  className={`shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                    index === currentIndex
                      ? "border-white"
                      : "border-white/30 hover:border-white/60"
                  }`}
                >
                  <img
                    src={image.url}
                    alt={image.description}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )} */}

          {/* Image Counter */}
          {images.length > 1 && (
            <div className="absolute top-4 left-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
              {currentIndex + 1} / {images.length}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ImageGallery;