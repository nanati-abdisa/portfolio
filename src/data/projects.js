/**
 * Featured projects configuration.
 *
 * Only verified public repository links and technologies are populated below.
 * To connect another repository or a live deployment manually, update `repoUrl`,
 * `repoName`, `technologies`, or `liveUrl` for that project.
 *
 * At runtime, the Projects section also queries the GitHub REST API for
 * `nanati-abdisa`'s public repositories and automatically attaches matching
 * repositories using `matchKeywords` if they are published later.
 */
export const FEATURED_PROJECTS = [
  {
    id: "haramaya-hospital",
    number: "01",
    title: "Haramaya Hospital Management System",
    description:
      "A healthcare management application designed to support patient management, appointments, and healthcare service workflows at Haramaya University Main Campus Health Center.",
    image: "/images/projects/haramaya-hospital.png",
    imageAlt: "Haramaya University Health Center website preview screenshot",
    features: [
      "Patient management",
      "Appointment management",
      "Reception management",
      "Doctor management",
      "Pharmacy management",
      "Healthcare workflows",
    ],
    // Verified public repository on github.com/nanati-abdisa
    repoName: "Hospital-management-system",
    repoUrl: "https://github.com/nanati-abdisa/Hospital-management-system",
    technologies: ["JavaScript", "Node.js"],
    liveUrl: null,
    matchKeywords: ["hospital", "haramaya", "health"],
  },
  {
    id: "pharmacy-management",
    number: "02",
    title: "Pharmacy Management System",
    description:
      "A pharmacy management application designed to organize medicine information, inventory, stock management, and pharmacy operations.",
    image: "/images/projects/pharmacy-management.png",
    imageAlt: "Pharmacy Management System interface preview screenshot",
    features: [
      "Medicine management",
      "Inventory management",
      "Stock monitoring",
      "Pharmacy operations",
    ],
    // Configurable manually when the repository is made public on GitHub
    repoName: "",
    repoUrl: "",
    technologies: [],
    liveUrl: null,
    matchKeywords: ["pharmacy", "medicine", "inventory"],
  },
  {
    id: "agrocommerce",
    number: "03",
    title: "AgroCommerce",
    description:
      "An agricultural e-commerce platform designed to support agricultural product management and digital commerce.",
    image: "/images/projects/agrocommerce.png",
    imageAlt: "Agricultural produce showcase for AgroCommerce platform",
    features: [
      "Agricultural product management",
      "Product browsing",
      "E-commerce functionality",
      "Digital marketplace",
    ],
    // Configurable manually when the repository is made public on GitHub
    repoName: "",
    repoUrl: "",
    technologies: [],
    liveUrl: null,
    matchKeywords: ["agro", "agri", "commerce", "farm"],
  },
  {
    id: "schedule-planner",
    number: "04",
    title: "Schedule Planner",
    description:
      "A digital scheduling and planning application designed to help users organize activities, tasks, and daily schedules.",
    image: "/images/projects/schedule-planner.png",
    imageAlt: "Schedule Planner weekly calendar and task interface preview",
    features: [
      "Task management",
      "Schedule organization",
      "Activity planning",
      "User-friendly interface",
    ],
    // Configurable manually when the repository is made public on GitHub
    repoName: "",
    repoUrl: "",
    technologies: [],
    liveUrl: null,
    matchKeywords: ["schedule", "planner", "calendar", "task"],
  },
];
