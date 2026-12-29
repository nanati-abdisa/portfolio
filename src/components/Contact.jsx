import { Send, ArrowUpRight } from "lucide-react";
import { SOCIAL_LINKS } from "@/data/socialLinks";
import { SocialIcon } from "@/components/SocialIcons";
import ScrollReveal from "@/components/ScrollReveal";

export default function Contact() {
  return (
    <section id="contact" className="portfolio-section" aria-labelledby="contact-heading">
      <div className="container">
        <ScrollReveal>
          <div className="glass-panel contact-card">
            <div className="panel-header">
              <div className="panel-heading-group">
                <span className="panel-icon" aria-hidden="true">
                  <Send size={18} strokeWidth={2} />
                </span>
                <h2 id="contact-heading" className="panel-title">
                  Let&apos;s Connect
                </h2>
              </div>
              <div className="accent-slashes" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
            </div>

            <p className="contact-intro">
              Have a question, project idea, or opportunity? Feel free to reach
              out.
            </p>

            <div className="contact-grid">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  className="contact-item"
                  aria-label={`${link.label}: ${link.handle}`}
                >
                  <div className="contact-item-left">
                    <span className="contact-icon-box" aria-hidden="true">
                      <SocialIcon id={link.id} size={20} />
                    </span>
                    <div className="contact-meta">
                      <span className="contact-platform">{link.label}</span>
                      <span className="contact-handle">{link.handle}</span>
                    </div>
                  </div>
                  <span className="contact-arrow" aria-hidden="true">
                    <ArrowUpRight size={16} strokeWidth={2.2} />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
