import Image, { type ImageProps } from "next/image";
import { cn } from "@/lib/utils";

type MediaImageProps = Omit<ImageProps, "alt"> & {
  alt: string;
  overlay?: "none" | "cinematic" | "side";
  frameClassName?: string;
  aspect?: "video" | "photo" | "square" | "portrait" | "hero" | "auto";
};

const aspectClasses = {
  video: "aspect-video",
  photo: "aspect-[4/3]",
  square: "aspect-square",
  portrait: "aspect-[3/4]",
  hero: "aspect-[16/10] min-h-[28rem] md:min-h-[36rem] lg:aspect-auto lg:min-h-[min(100svh,52rem)]",
  auto: "",
} as const;

export function MediaImage({
  alt,
  overlay = "none",
  frameClassName,
  aspect = "photo",
  className,
  fill,
  ...imageProps
}: MediaImageProps) {
  const useFill = fill ?? true;

  return (
    <div
      className={cn(
        "media-frame",
        aspectClasses[aspect],
        frameClassName,
      )}
    >
      <Image
        alt={alt}
        fill={useFill}
        className={cn("object-cover", className)}
        sizes={
          imageProps.sizes ??
          "(max-width: 768px) 100vw, (max-width: 1280px) 80vw, 1200px"
        }
        {...imageProps}
      />
      {overlay === "cinematic" && (
        <div className="media-overlay" aria-hidden="true" />
      )}
      {overlay === "side" && (
        <div className="media-overlay-side" aria-hidden="true" />
      )}
    </div>
  );
}
