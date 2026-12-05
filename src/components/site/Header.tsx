"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { nav } from "@/content/site";

export function Header() {
  const [mobile, setMobile] = useState(false);
  const [group, setGroup] = useState("");
  const root = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const groupButton = useRef<HTMLButtonElement | null>(null);
  const path = usePathname();
  function close() {
    setMobile(false);
    setGroup("");
  }
  useEffect(() => {
    function outside(e: PointerEvent) {
      if (!root.current?.contains(e.target as Node)) close();
    }
    document.addEventListener("pointerdown", outside);
    window.addEventListener("popstate", close);
    return () => {
      document.removeEventListener("pointerdown", outside);
      window.removeEventListener("popstate", close);
    };
  }, []);
  return (
    <header
      className="mast"
      ref={root}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) close();
      }}
      onKeyDown={(e) => {
        if (e.key !== "Escape") return;
        if (group) {
          setGroup("");
          groupButton.current?.focus();
        } else if (mobile) {
          close();
          menuButton.current?.focus();
        }
      }}
    >
      <div className="container-page mast-inner">
        <Link
          href="/"
          className="wordmark"
          onClick={close}
          aria-label="Firebots home"
        >
          <Image
            src="/images/shared/firebot-mark.png"
            width={34}
            height={42}
            alt=""
          />
          <span>Firebots</span>
        </Link>
        <div className="mast-actions">
          <Link className="action primary" href="/join" onClick={close}>
            Join
          </Link>
          <button
            ref={menuButton}
            type="button"
            className="menu-toggle"
            aria-controls="main-nav"
            aria-expanded={mobile}
            onClick={() => {
              setMobile(!mobile);
              setGroup("");
            }}
          >
            {mobile ? <X size={18} /> : <Menu size={18} />} Menu
          </button>
        </div>
        <nav
          id="main-nav"
          aria-label="Main navigation"
          className={"main-nav" + (mobile ? " expanded" : "")}
        >
          {nav.map((item) => (
            <div key={item.label} className="nav-item">
              {item.children ? (
                <>
                  <button
                    className="nav-trigger"
                    type="button"
                    aria-expanded={group === item.label}
                    aria-controls={"nav-" + item.label}
                    onClick={(e) => {
                      groupButton.current = e.currentTarget;
                      setGroup(group === item.label ? "" : item.label);
                    }}
                  >
                    {item.label}
                    <ChevronDown size={13} aria-hidden />
                  </button>
                  <div
                    id={"nav-" + item.label}
                    className="nav-panel"
                    hidden={group !== item.label}
                  >
                    {item.children.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={close}
                        aria-current={path === link.href ? "page" : undefined}
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </>
              ) : (
                <Link
                  href={item.href!}
                  onClick={close}
                  aria-current={path === item.href ? "page" : undefined}
                >
                  {item.label}
                </Link>
              )}
            </div>
          ))}
        </nav>
      </div>
    </header>
  );
}
