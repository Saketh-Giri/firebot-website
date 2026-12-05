import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ComponentProps } from "react";

export function ButtonLink({
  children,
  variant = "primary",
  withArrow,
  className = "",
  ...props
}: ComponentProps<typeof Link> & {
  variant?: "primary" | "secondary";
  withArrow?: boolean;
}) {
  return (
    <Link {...props} className={"action " + variant + " " + className}>
      {children}
      {withArrow && <ArrowRight size={17} aria-hidden />}
    </Link>
  );
}
