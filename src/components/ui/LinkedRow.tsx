import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function LinkedRow({
  href,
  title,
  detail,
  image,
  meta,
}: {
  href: string;
  title: string;
  detail?: string;
  image?: string;
  meta?: string;
}) {
  return (
    <Link
      className="linked-row"
      href={href}
      prefetch={href.endsWith(".pdf") ? false : undefined}
    >
      {image && (
        <Image src={image} alt="" width={124} height={82} sizes="124px" />
      )}
      <span>
        {meta && <small>{meta}</small>}
        <strong>{title}</strong>
        {detail && <span>{detail}</span>}
      </span>
      <ArrowUpRight size={22} aria-hidden />
    </Link>
  );
}
