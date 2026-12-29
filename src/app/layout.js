import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "@/styles/globals.css";
import "@/styles/navbar.css";
import "@/styles/hero.css";
import "@/styles/about.css";
import "@/styles/skills.css";
import "@/styles/projects.css";
import "@/styles/contact.css";
import "@/styles/footer.css";
import "@/styles/collaborate.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata = {
  title: "Nanati Abdisa — Infinite Black | Junior Full-Stack Developer",
  description:
    "Personal developer portfolio of Nanati Abdisa, a Computer Science student and Junior Full-Stack Developer building modern, innovative, and user-focused web applications.",
  keywords: [
    "Nanati Abdisa",
    "Junior Full-Stack Developer",
    "Computer Science Student",
    "Portfolio",
    "Next.js",
    "React.js",
    "Node.js",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <div className="page-shell">
          <div className="ambient-backdrop" aria-hidden="true">
            <div className="ambient-glow ambient-glow-left" />
            <div className="ambient-glow ambient-glow-right" />
            <div className="ambient-glow ambient-glow-bottom" />
          </div>
          {children}
        </div>
      </body>
    </html>
  );
}
