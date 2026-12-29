import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { NAV_ITEMS, SOCIAL_LINKS } from "@/data/socialLinks";
import { SocialIcon } from "@/components/SocialIcons";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-top">
          <div>
            <p className="footer-brand-name">NANATI ABDISA</p>
            <p className="footer-brand-role">Junior Full-Stack Developer</p>
          </div>

          <nav className="footer-nav" aria-label="Footer navigation">
            {NAV_ITEMS.map((item) => (
              <Link key={item.id} href={item.href} className="footer-nav-link">
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="footer-socials" aria-label="Social links">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target={social.external ? "_blank" : undefined}
                rel={social.external ? "noopener noreferrer" : undefined}
                className="footer-social-link"
                aria-label={social.label}
                title={social.label}
              >
                <SocialIcon id={social.id} size={17} />
              </a>
            ))}
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            &copy; 2026 Nanati Abdisa. All Rights Reserved.
          </p>
          <Link href="/collaborate" className="footer-collab-link">
            <span>Collaborate on GitHub</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
