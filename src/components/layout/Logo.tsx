import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

type LogoProps = {
  tone?: "default" | "light";
  className?: string;
  priority?: boolean;
};

export function Logo({ tone = "default", className, priority }: LogoProps) {
  return (
    <Link
      href="/"
      className={cn(
        "relative inline-flex h-9 w-[9.5rem] shrink-0 items-center md:h-10 md:w-[11rem]",
        className,
      )}
      aria-label="Resource Lighting & Energy home"
    >
      <Image
        src="/brand/rle-logo.svg"
        alt="Resource Lighting & Energy"
        fill
        priority={priority}
        className={cn(
          "object-contain object-left",
          tone === "light" && "brightness-0 invert",
        )}
        sizes="176px"
      />
    </Link>
  );
}
