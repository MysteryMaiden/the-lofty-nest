import Image from "next/image";
import BrandPlaceholder from "./BrandPlaceholder";
import { isPlaceholder, placeholderVariant, type ImageRef } from "@/lib/images";
import { hasImage } from "./siteImageGuard";

// Renders either a branded placeholder or a real next/image, based on whether
// the src uses the "placeholder:" convention. Swapping a placeholder for a real
// photo is just changing the src in lib/images.ts or content/items.ts.
//
// `image` is optional: once content is owner-editable, a gallery item can have
// an empty images array (e.g. a draft saved from a phone with no photo yet).
// A missing image renders the same branded placeholder as an explicit
// "placeholder:" src, rather than throwing.

type Props = {
  image?: ImageRef;
  className?: string;
  // For real images, choose between fill (parent must be positioned + sized) and
  // intrinsic sizing via width/height.
  fill?: boolean;
  width?: number;
  height?: number;
  sizes?: string;
  priority?: boolean;
  rounded?: boolean;
};

export default function SiteImage({
  image,
  className = "",
  fill = true,
  width,
  height,
  sizes,
  priority = false,
  rounded = true,
}: Props) {
  if (!hasImage(image) || isPlaceholder(image.src)) {
    return (
      <BrandPlaceholder
        variant={hasImage(image) ? placeholderVariant(image.src) : "default"}
        label={image?.placeholderLabel}
        className={className}
        rounded={rounded}
      />
    );
  }

  if (fill) {
    return (
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes ?? "100vw"}
        priority={priority}
        className={`object-cover ${rounded ? "rounded-2xl" : ""} ${className}`}
      />
    );
  }

  return (
    <Image
      src={image.src}
      alt={image.alt}
      width={width ?? 800}
      height={height ?? 600}
      priority={priority}
      className={`object-cover ${rounded ? "rounded-2xl" : ""} ${className}`}
    />
  );
}
