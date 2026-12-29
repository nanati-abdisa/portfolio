import Image from "next/image";
import { Check, ExternalLink, Clock, Star } from "lucide-react";
import { GitHubIcon } from "@/components/SocialIcons";

export default function ProjectCard({ project }) {
  const hasRepo = Boolean(project.repoUrl && project.repoUrl.trim().length > 0);
  const hasLiveDemo = Boolean(project.liveUrl && project.liveUrl.trim().length > 0);
  const hasTech = Array.isArray(project.technologies) && project.technologies.length > 0;

  return (
    <article className="glass-panel project-card">
      <div className="project-media">
        <Image
          src={project.image}
          alt={project.imageAlt}
          width={960}
          height={560}
          className="project-image"
        />
        <div className="project-media-overlay" aria-hidden="true" />
        <span className="project-index">PROJECT {project.number}</span>

        {hasRepo && typeof project.stars === "number" && (
          <span
            className="project-repo-badge"
            title={`${project.stars} GitHub stars`}
          >
            <Star size={12} aria-hidden="true" />
            <span>{project.stars}</span>
          </span>
        )}
      </div>

      <div className="project-body">
        <h3 className="project-title">{project.title}</h3>
        <p className="project-description">{project.description}</p>

        <ul className="project-features" aria-label={`${project.title} features`}>
          {project.features.map((feature) => (
            <li key={feature} className="project-feature-item">
              <Check size={13} strokeWidth={2.5} aria-hidden="true" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        {hasTech && (
          <div className="project-tech-row">
            <span className="project-tech-label">Verified Tech:</span>
            {project.technologies.map((tech) => (
              <span key={tech} className="project-tech-tag">
                {tech}
              </span>
            ))}
          </div>
        )}

        <div className="project-actions">
          {hasRepo ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-btn project-btn-repo"
            >
              <GitHubIcon size={16} />
              <span>GitHub Repository</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          ) : (
            <span
              className="project-repo-pending"
              title="Add this project's GitHub URL in src/data/projects.js once published"
            >
              <Clock size={14} aria-hidden="true" />
              <span>Repository link configurable</span>
            </span>
          )}

          {hasLiveDemo && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-btn project-btn-demo"
            >
              <span>Live Demo</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
