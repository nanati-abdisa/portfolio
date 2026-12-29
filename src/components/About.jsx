import { User, GraduationCap, Briefcase, Sparkles } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

const ABOUT_FACTS = [
  {
    label: "Name",
    value: "Nanati Abdisa",
    icon: User,
  },
  {
    label: "Education",
    value: "Computer Science Student",
    icon: GraduationCap,
  },
  {
    label: "Role",
    value: "Junior Full-Stack Developer",
    icon: Briefcase,
  },
  {
    label: "Interests",
    value: "Full-Stack Development, AI, Automation, APIs, and Database Management",
    icon: Sparkles,
  },
];

export default function About() {
  return (
    <section id="about" className="portfolio-section" aria-labelledby="about-heading">
      <div className="container">
        <ScrollReveal>
          <div className="glass-panel about-card">
            <div className="panel-header">
              <div className="panel-heading-group">
                <span className="panel-icon" aria-hidden="true">
                  <User size={18} strokeWidth={2} />
                </span>
                <h2 id="about-heading" className="panel-title">
                  About Me
                </h2>
              </div>
              <div className="accent-slashes" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
            </div>

            <div className="about-grid">
              <div className="about-copy">
                <p>
                  I&apos;m Nanati Abdisa, a Computer Science student and Junior
                  Full-Stack Developer interested in designing and developing modern
                  web applications.
                </p>
                <p>
                  I enjoy working on real-world projects, exploring new
                  technologies, solving problems, and continuously improving my
                  development skills.
                </p>
                <p>
                  My interests include full-stack development, database
                  management, artificial intelligence tools, automation, and
                  building useful digital solutions.
                </p>
              </div>

              <div className="about-facts">
                {ABOUT_FACTS.map((fact) => {
                  const Icon = fact.icon;
                  return (
                    <div key={fact.label} className="about-fact-item">
                      <span className="about-fact-icon" aria-hidden="true">
                        <Icon size={17} strokeWidth={2} />
                      </span>
                      <div>
                        <span className="about-fact-label">{fact.label}</span>
                        <span className="about-fact-value">{fact.value}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
