export const GITHUB_USERNAME = "nanati-abdisa";
export const GITHUB_PROFILE_URL = "https://github.com/nanati-abdisa";
export const GITHUB_REPOS_API = `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`;
export const LINKEDIN_PROFILE_URL = "https://www.linkedin.com/in/nanati-abdisa";

export const SOCIAL_LINKS = [
  {
    id: "github",
    label: "GitHub",
    handle: "github.com/nanati-abdisa",
    url: "https://github.com/nanati-abdisa",
    description: "Explore repositories & open-source work",
    external: true,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "linkedin.com/in/nanati-abdisa",
    url: LINKEDIN_PROFILE_URL,
    description: "Connect professionally",
    external: true,
  },
  {
    id: "telegram",
    label: "Telegram",
    handle: "@nani_1216",
    url: "https://t.me/nani_1216",
    description: "Send a direct message",
    external: true,
  },
  {
    id: "email",
    label: "Email",
    handle: "nanatiabdisa09@gmail.com",
    url: "mailto:nanatiabdisa09@gmail.com",
    description: "Reach out directly by email",
    external: false,
  },
];

export const NAV_ITEMS = [
  { id: "home", label: "Home", href: "/#home" },
  { id: "about", label: "About Me", href: "/#about" },
  { id: "skills", label: "Skills", href: "/#skills" },
  { id: "projects", label: "Projects", href: "/#projects" },
  { id: "contact", label: "Contact", href: "/#contact" },
];
