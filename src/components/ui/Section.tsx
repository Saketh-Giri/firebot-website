import type { ReactNode } from "react";

export function Section({
  id,
  eyebrow,
  heading,
  lede,
  children,
  className = "",
}: {
  id?: string;
  eyebrow?: string;
  heading?: ReactNode;
  lede?: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={"section container-page " + className}>
      {eyebrow && <p className="label">{eyebrow}</p>}
      {heading && <h2>{heading}</h2>}
      {lede && <div className="intro">{lede}</div>}
      {children}
    </section>
  );
}
