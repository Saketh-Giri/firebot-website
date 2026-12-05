import Link from "next/link";
import { site, footerColumns } from "@/content/site";
export function Footer() {
  return (
    <footer>
      <div className="container-page">
        <div className="footer-grid">
          <div className="footer-id">
            <Link href="/">
              Firebots <span>3501</span>
            </Link>
            <p>
              Fremont High Robotics
              <br />
              {site.address}
            </p>
            <a href={"mailto:" + site.email}>{site.email}</a>
          </div>
          {footerColumns.map((c) => (
            <div key={c.heading}>
              <h2>{c.heading}</h2>
              <ul>
                {c.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="footer-base">
          <span>Fremont High School · Sunnyvale, CA</span>
          <div>
            {site.socials.map((s) => (
              <a key={s.href} href={s.href}>
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
