// Frontend-only mock data for the portfolio
export const profile = {
  name: "BOOMESHWARA KS",
  title: "Full Stack Developer",
  location: "Krishnagiri, Tamil Nadu",
  summary:
    "Full Stack Developer with hands-on experience building and shipping web applications using MERN and Django. Improved performance through DB optimization and streamlined deployment processes. Passionate about crafting clean UX and reliable systems.",
  contacts: {
    email: "boomeshks@gmail.com",
    phone: "+91 7305235735",
    linkedin: "https://www.linkedin.com/",
    github: "https://github.com/",
    website: null,
    whatsapp: {
      number: "917305235735", // E.164 without + for wa.me links
      message: "Hi Boomeshwara, I saw your portfolio and would like to connect!",
    },
    mail: {
      subject: "Opportunity to connect",
      body: "Hi Boomeshwara,%0D%0A%0D%0AI came across your portfolio and would love to discuss an opportunity.\n\nThanks!",
    },
  },
};

export const projects = [
  {
    id: "p1",
    title: "Analytics Dashboard (MERN)",
    description:
      "A responsive analytics dashboard featuring role-based access, server-side pagination, and charts. Achieved faster load times via query optimization.",
    tags: ["React", "Node.js", "MongoDB", "Express"],
    link: "#",
  },
  {
    id: "p2",
    title: "Django E‑commerce Backend",
    description:
      "RESTful backend with JWT auth, payments integration, and admin panel. Unit-tested core services and reduced API latency by caching hot paths.",
    tags: ["Django", "DRF", "PostgreSQL", "Redis"],
    link: "#",
  },
  {
    id: "p3",
    title: "DevOps CI Revamp",
    description:
      "Revamped CI/CD pipelines (GitHub Actions), added preview deployments and test matrices, cutting turnaround time by ~25% across services.",
    tags: ["CI/CD", "GitHub Actions", "Docker"],
    link: "#",
  },
];

export const nav = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];
