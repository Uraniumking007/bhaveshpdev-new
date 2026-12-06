import Image from "next/image";

type FramedImageProps = {
  src: string | null;
  alt: string;
  ratio?: string;
  priority?: boolean;
  sizes?: string;
  empty?: string;
  fit?: "cover" | "contain";
};

export function FramedImage({
  src,
  alt,
  ratio = "16 / 10",
  priority = false,
  sizes = "(min-width: 960px) 72rem, 100vw",
  empty = "No photograph on record.",
  fit = "cover",
}: FramedImageProps) {
  if (!src) {
    return (
      <div className="frame frame-empty" style={{ aspectRatio: ratio }}>
        <p>{empty}</p>
      </div>
    );
  }

  return (
    <div className="frame" style={{ aspectRatio: ratio }}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={fit === "contain" ? "frame-image contain" : "frame-image"}
      />
    </div>
  );
}
