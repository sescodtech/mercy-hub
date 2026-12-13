
import type { ImageLoaderProps } from "next/image";

export default function cloudinaryLoader({
  src,
  width,
}: ImageLoaderProps): string {
  try {
    const url = new URL(src);

    // Only transform Cloudinary-hosted images.
    if (url.hostname !== "res.cloudinary.com") {
      return src;
    }

    const marker = "/upload/";
    const uploadIndex = url.pathname.indexOf(marker);

    if (uploadIndex === -1) {
      return src;
    }

    const insertAt = uploadIndex + marker.length;

    // Let Cloudinary handle format, quality and responsive width.
    url.pathname =
      url.pathname.slice(0, insertAt) +
      `f_auto,q_auto,w_${width}/` +
      url.pathname.slice(insertAt);

    return url.toString();
  } catch {
    return src;
  }
}
