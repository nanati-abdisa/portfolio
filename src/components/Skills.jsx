import { Code2, Monitor, Server, Database, Sparkles } from "lucide-react";
import { SKILL_CATEGORIES } from "@/data/skills";
import { TechLogo } from "@/components/TechLogos";
import ScrollReveal from "@/components/ScrollReveal";

const CATEGORY_ICONS = {
  monitor: Monitor,
  server: Server,
  database: Database,
  sparkles: Sparkles,
};

export default function Skills() {
  return (
    <section id="skills" className="portfolio-section" aria-labelledby="skills-heading">
      <div className="container">
        <ScrollReveal>
          <div className="section-header-row">
            <div>
              <div className="panel-heading-group">
                <span className="panel-icon" aria-hidden="true">
                  <Code2 size={18} strokeWidth={2} />
                </span>
                <h2 id="skills-heading" className="panel-title">
                  My Technical Skills
                </h2>
              </div>
              <p className="section-subtitle">
                Core technologies, databases, and AI integration tools I work with
                to build modern web applications.
              </p>
            </div>
            <div className="accent-slashes" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
          </div>
        </ScrollReveal>

        <div className="skills-grid">
          {SKILL_CATEGORIES.map((category, index) => {
            const Icon = CATEGORY_ICONS[category.icon] || Code2;
            return (
              <ScrollReveal key={category.id} delay={index * 60}>
                <article className="glass-panel skill-card">
                  <div className="skill-card-header">
                    <span className="skill-card-icon" aria-hidden="true">
                      <Icon size={18} strokeWidth={2} />
                    </span>
                    <h3 className="skill-card-title">{category.title}</h3>
                  </div>

                  <div className="skill-items">
                    {category.items.map((tech) => (
                      <div key={tech.id} className="skill-chip">
                        <span className="skill-logo-wrap">
                          <TechLogo id={tech.id} />
                        </span>
                        <span className="skill-name">{tech.name}</span>
                      </div>
                    ))}
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
