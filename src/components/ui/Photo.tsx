import Image from "next/image";

export function Photo({
  src,
  alt,
  caption,
  credit,
  className = "",
  sizes = "(min-width: 1408px) 612px, (min-width: 800px) 45vw, (min-width: 640px) calc(100vw - 64px), calc(100vw - 40px)",
  priority = false,
  eager = false,
}: {
  src: string;
  alt: string;
  caption?: string;
  credit?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  eager?: boolean;
}) {
  return (
    <figure className={"photo " + className}>
      <div className="photo-frame">
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          preload={priority}
          loading={eager && !priority ? "eager" : undefined}
        />
      </div>
      {caption && (
        <figcaption>
          {caption}
          {credit && <span>{credit}</span>}
        </figcaption>
      )}
    </figure>
  );
}
