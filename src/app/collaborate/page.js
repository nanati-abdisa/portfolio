import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { GitHubIcon } from "@/components/SocialIcons";
import { GITHUB_PROFILE_URL } from "@/data/socialLinks";

export const metadata = {
  title: "Let's Collaborate — Nanati Abdisa",
  description:
    "Connect with Nanati Abdisa on GitHub to collaborate on innovative software and web development projects.",
};

export default function CollaboratePage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="collaborate-page">
        <div className="container">
          <div className="collaborate-shell">
            <div className="collaborate-back-row">
              <Link href="/" className="collaborate-back-link">
                <ArrowLeft size={17} aria-hidden="true" />
                <span>Back to Portfolio</span>
              </Link>
            </div>

            <section
              className="glass-panel collaborate-card"
              aria-labelledby="collaborate-heading"
            >
              <div className="collaborate-emblem" aria-hidden="true">
                <GitHubIcon size={36} />
              </div>

              <h1 id="collaborate-heading" className="collaborate-heading">
                Let&apos;s Build Something Together.
              </h1>

              <p className="collaborate-description">
                I&apos;m interested in connecting with developers and technology
                enthusiasts who enjoy building innovative digital solutions. If
                you&apos;re interested in working together on an interesting
                project, let&apos;s connect through GitHub.
              </p>

              <div className="collaborate-actions">
                <a
                  href={GITHUB_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="collaborate-github-btn"
                >
                  <GitHubIcon size={20} />
                  <span>Collaborate With Me on GitHub</span>
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>
                <span className="collaborate-url-hint">
                  github.com/nanati-abdisa
                </span>
              </div>

              <div className="collaborate-slashes" aria-hidden="true">
                <div className="accent-slashes">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
