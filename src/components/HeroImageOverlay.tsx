import { cn } from "../lib/utils";

// bottom: used for hero sections where content sits above (e.g. Index)
// center: standard full-page hero overlay
// card: property card image overlay
const placementClasses = {
  bottom: "h-[70%] from-black/75 via-black/40 to-transparent",
  center: "h-full from-black/70 via-black/35 to-black/10",
  card: "h-full from-black/85 via-black/40 to-transparent",
} as const;

export type HeroImageOverlayPlacement = keyof typeof placementClasses;

type HeroImageOverlayProps = {
  placement?: HeroImageOverlayPlacement;
  className?: string;
};

export function HeroImageOverlay({
  placement = "center",
  className,
}: HeroImageOverlayProps) {
  return (
    <>
      {/* Primary gradient overlay */}
      <div
        className={cn(
          "pointer-events-none absolute inset-x-0 bottom-0 bg-linear-to-t to-transparent",
          placementClasses[placement],
          className
        )}
        aria-hidden
      />
      {/* Subtle dark vignette on top-left for text readability */}
      <div
        className="pointer-events-none absolute inset-0 bg-linear-to-br from-black/30 via-transparent to-transparent"
        aria-hidden
      />
    </>
  );
}
