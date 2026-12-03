import Link from "next/link";
import { profile } from "@/lib/portfolio";
export default function Footer() {
  return (
    <footer className="footer">
      <div className="shell footerInner">
        <div>
          <strong>
            {profile.name}
            <span className="accent">.</span>
          </strong>
          <p>{profile.title}</p>
        </div>
        <div className="footerLinks">
          {profile.github && (
            <a href={profile.github} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
          )}
          {profile.linkedin && (
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
          )}
          <Link href="/contact">Contact</Link>
          <Link href="/cv">CV</Link>
        </div>
        <small>
          © {new Date().getFullYear()} {profile.name}
        </small>
      </div>
    </footer>
  );
}