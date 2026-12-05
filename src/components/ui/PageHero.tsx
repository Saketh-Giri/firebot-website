import type { ReactNode } from "react";
import { Photo } from "./Photo";

export function PageHero({
  eyebrow,
  title,
  lede,
  image,
  caption,
  preloadImage = false,
  children,
}: {
  eyebrow: string;
  title: string;
  lede?: ReactNode;
  image?: string;
  caption?: string;
  preloadImage?: boolean;
  children?: ReactNode;
}) {
  return (
    <header className={"container-page page-hero" + (image ? " split" : "")}>
      <div>
        <p className="label">{eyebrow}</p>
        <h1>{title}</h1>
        {lede && <div className="lede">{lede}</div>}
        {children && <div className="actions">{children}</div>}
      </div>
      {image && (
        <Photo
          src={image}
          alt=""
          caption={caption}
          priority={preloadImage}
          eager
        />
      )}
    </header>
  );
}
