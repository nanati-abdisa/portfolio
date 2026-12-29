import Link from "next/link";
import { ArrowRight, Mail, Code2 } from "lucide-react";
import { SOCIAL_LINKS } from "@/data/socialLinks";
import { SocialIcon } from "@/components/SocialIcons";
import ProfileAvatar from "@/components/ProfileAvatar";

export default function Hero() {
  return (
    <section id="home" className="hero-section" aria-label="Introduction">
      {/* Subtle flowing turquoise arcs */}
      <div className="hero-arcs" aria-hidden="true">
        <svg
          className="hero-arc-svg"
          viewBox="0 0 1400 540"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M-80 390 C 160 220, 320 450, 560 320"
            stroke="#00CFE8"
            strokeOpacity="0.18"
            strokeWidth="1.5"
          />
          <path
            d="M-60 420 C 180 260, 340 470, 620 350"
            stroke="#003B46"
            strokeOpacity="0.65"
            strokeWidth="2"
          />
          <path
            d="M880 180 C 1100 60, 1240 280, 1480 160"
            stroke="#00CFE8"
            strokeOpacity="0.16"
            strokeWidth="1.5"
          />
          <path
            d="M900 360 C 1120 260, 1260 410, 1480 310"
            stroke="#003B46"
            strokeOpacity="0.65"
            strokeWidth="2"
          />
        </svg>
      </div>

      <div className="container hero-grid">
        {/* LEFT — Simple static circular portrait with photo changer */}
        <div className="hero-profile-col">
          <ProfileAvatar />
        </div>

        {/* CENTER — Personal Introduction */}
        <div className="hero-intro-col">
          <p className="hero-greeting">Hello, I&apos;m</p>
          <h1 className="hero-name">Nanati Abdisa</h1>

          <div className="hero-role-row">
            <span className="hero-role-badge">Junior Full-Stack Developer</span>
            <div className="accent-slashes" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
          </div>

          <p className="hero-description">
            I&apos;m a Computer Science student passionate about building modern,
            innovative, and user-focused digital experiences. I enjoy
            transforming ideas into functional applications using modern
            technologies.
          </p>

          <div className="hero-actions">
            <Link href="#projects" className="btn-primary">
              <span>Explore My Work</span>
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link href="#contact" className="btn-secondary">
              <Mail size={16} aria-hidden="true" />
              <span>Contact Me</span>
            </Link>
          </div>

          <div className="hero-socials" aria-label="Social media profiles">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target={social.external ? "_blank" : undefined}
                rel={social.external ? "noopener noreferrer" : undefined}
                className="hero-social-link"
                aria-label={social.label}
                title={social.label}
              >
                <SocialIcon id={social.id} size={18} />
              </a>
            ))}
          </div>
        </div>

        {/* RIGHT — Futuristic Developer Code Panel */}
        <div className="hero-code-col" aria-label="Decorative developer code panel">
          <div className="code-panel">
            <div className="code-panel-bar">
              <span className="code-panel-title">
                <Code2 size={17} aria-hidden="true" />
                Developer
              </span>
              <div className="code-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
            </div>

            <div className="code-panel-body">
              <pre className="code-snippet">
                <code>
                  <span className="tok-keyword">const</span>{" "}
                  <span className="tok-ident">developer</span>{" "}
                  <span className="tok-punct">= &#123;</span>
                  {"\n  "}
                  <span className="tok-prop">name</span>
                  <span className="tok-punct">: </span>
                  <span className="tok-string">&quot;Nanati Abdisa&quot;</span>
                  <span className="tok-punct">,</span>
                  {"\n  "}
                  <span className="tok-prop">role</span>
                  <span className="tok-punct">: </span>
                  <span className="tok-string">&quot;Junior Full-Stack Developer&quot;</span>
                  <span className="tok-punct">,</span>
                  {"\n  "}
                  <span className="tok-prop">passion</span>
                  <span className="tok-punct">: [</span>
                  <span className="tok-string">&quot;Build&quot;</span>
                  <span className="tok-punct">, </span>
                  <span className="tok-string">&quot;Innovate&quot;</span>
                  <span className="tok-punct">, </span>
                  <span className="tok-string">&quot;Grow&quot;</span>
                  <span className="tok-punct">]</span>
                  {"\n"}
                  <span className="tok-punct">&#125;;</span>
                </code>
              </pre>

              <p className="code-tagline">
                Turning Ideas Into Reality
                <span className="code-tagline-slash" aria-hidden="true">
                  /&gt;
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
