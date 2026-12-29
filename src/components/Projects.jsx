"use client";

import { useEffect, useState } from "react";
import { FolderGit2, ArrowRight } from "lucide-react";
import { FEATURED_PROJECTS } from "@/data/projects";
import { GITHUB_PROFILE_URL, GITHUB_REPOS_API } from "@/data/socialLinks";
import ProjectCard from "@/components/ProjectCard";
import ScrollReveal from "@/components/ScrollReveal";
import { GitHubIcon } from "@/components/SocialIcons";

function mergeProjectWithRepo(project, repos) {
  if (!Array.isArray(repos) || repos.length === 0) return project;

  const matched = repos.find((repo) => {
    const repoNameLower = (repo.name || "").toLowerCase();
    if (project.repoName && repoNameLower === project.repoName.toLowerCase()) {
      return true;
    }
    return project.matchKeywords.some((kw) => repoNameLower.includes(kw));
  });

  if (!matched) return project;

  const techSet = new Set(project.technologies || []);
  if (matched.language) {
    techSet.add(matched.language);
  }

  const liveCandidate =
    matched.homepage && /^https?:\/\//i.test(matched.homepage.trim())
      ? matched.homepage.trim()
      : project.liveUrl;

  return {
    ...project,
    repoName: matched.name,
    repoUrl: project.repoUrl || matched.html_url,
    stars: typeof matched.stargazers_count === "number" ? matched.stargazers_count : undefined,
    technologies: Array.from(techSet),
    liveUrl: liveCandidate || null,
  };
}

export default function Projects() {
  const [projects, setProjects] = useState(FEATURED_PROJECTS);
  const [repoCount, setRepoCount] = useState(null);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    async function syncGitHubRepos() {
      try {
        const response = await fetch(GITHUB_REPOS_API, {
          signal: controller.signal,
          headers: { Accept: "application/vnd.github+json" },
        });
        if (!response.ok) return;

        const repos = await response.json();
        if (!active || !Array.isArray(repos)) return;

        setRepoCount(repos.length);
        setProjects(FEATURED_PROJECTS.map((p) => mergeProjectWithRepo(p, repos)));
      } catch {
        // Fallback silently to verified local data in src/data/projects.js
      }
    }

    syncGitHubRepos();
    return () => {
      active = false;
      controller.abort();
    };
  }, []);

  return (
    <section id="projects" className="portfolio-section" aria-labelledby="projects-heading">
      <div className="container">
        <ScrollReveal>
          <div className="section-header-row">
            <div>
              <div className="panel-heading-group">
                <span className="panel-icon" aria-hidden="true">
                  <FolderGit2 size={18} strokeWidth={2} />
                </span>
                <h2 id="projects-heading" className="panel-title">
                  Featured Projects
                </h2>
              </div>
              <p className="section-subtitle">
                Explore some of the projects I&apos;ve worked on and the digital
                solutions I&apos;ve been building.
              </p>
            </div>

            <div className="projects-header-actions">
              {repoCount !== null && (
                <span
                  className="github-sync-badge"
                  title="Synced live from the public GitHub REST API"
                >
                  <span className="github-sync-dot" aria-hidden="true" />
                  <span>
                    {repoCount} public {repoCount === 1 ? "repo" : "repos"} on GitHub
                  </span>
                </span>
              )}
              <a
                href={GITHUB_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <span>View All Projects</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </ScrollReveal>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <ScrollReveal key={project.id} delay={index * 60}>
              <ProjectCard project={project} />
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal>
          <div className="projects-footer-cta">
            <a
              href={GITHUB_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <GitHubIcon size={17} />
              <span>View All Projects on GitHub</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
