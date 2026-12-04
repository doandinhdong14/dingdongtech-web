import React from "react";

interface BrandLogoProps {
  /**
   * "light" = placed on a light background (#FFFFFF, #F5F6F8) -> uses Logo 2 (black + orange)
   * "dark"  = placed on a dark background (#070B14, black)    -> uses Logo 1 (lime + orange)
   */
  variant?: "light" | "dark";
  layout?: "horizontal" | "stacked";
  className?: string;
}

export function BrandLogo({
  variant = "light",
  layout = "horizontal",
  className = "",
}: BrandLogoProps) {
  let src = "/images/logo-light-horizontal.png";
  let defaultSizeClass = "h-9 sm:h-10 w-auto";

  if (variant === "dark" && layout === "stacked") {
    src = "/images/logo-dark-bg.png";
    defaultSizeClass = "h-20 sm:h-24 w-auto";
  } else if (variant === "dark" && layout === "horizontal") {
    src = "/images/logo-dark-horizontal.png";
    defaultSizeClass = "h-9 sm:h-10 w-auto";
  } else if (variant === "light" && layout === "stacked") {
    src = "/images/logo-light-bg.png";
    defaultSizeClass = "h-20 sm:h-24 w-auto";
  }

  return (
    <img
      src={src}
      alt="DingDongTech"
      className={`object-contain select-none ${defaultSizeClass} ${className}`}
      draggable={false}
    />
  );
}
