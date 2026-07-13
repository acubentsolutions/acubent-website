import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  imageClassName?: string;
  variant?: "icon" | "full";
};

export function Logo({ className, imageClassName, variant = "full" }: LogoProps) {
  const src = variant === "icon" ? "/api/favicon" : siteConfig.logo;

  return (
    <Link
      href="/"
      className={cn("inline-flex shrink-0 items-center", className)}
      aria-label={`${siteConfig.name} home`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={siteConfig.name}
        width={variant === "icon" ? 40 : 48}
        height={variant === "icon" ? 40 : 48}
        className={cn(
          variant === "icon"
            ? "h-9 w-9 md:h-10 md:w-10 rounded-md"
            : "h-12 w-12 rounded-md",
          imageClassName
        )}
        fetchPriority="high"
      />
    </Link>
  );
}
