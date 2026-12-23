export type Project = {
  slug: string;
  title: string;
  tagline: string;
  year: string;
  role: string;
  summary: string;
  problem: string;
  solution: string;
  stack: string[];
  live?: string;
  github?: string;
  image?: string;
  external?: boolean;
  accent: string;
};

export const projects: Project[] = [
  {
  slug: "dealhunt",
  title: "DealHunt",
  tagline: "Smart Price Tracking",
  year: "2026",
  role: "Full-stack Developer",
  summary:
    "A smart product price tracking platform that monitors e-commerce products, visualizes historical price changes, and alerts users when better deals become available.",
  problem:
    "Online shoppers often struggle to monitor product prices across multiple stores and miss opportunities to purchase products at lower prices.",
  solution:
    "Developed a full-stack price tracking application with multi-site scraping, historical price analytics, customizable price-drop alerts, automated background checks, and email and Discord notifications.",
  stack: [
    "React",
    "Vite",
    "JavaScript",
    "Tailwind CSS",
    "Python",
    "FastAPI",
    "SQLAlchemy",
    "Firebase",
    "SQLite",
    "BeautifulSoup",
    "Playwright",
    "APScheduler",
    "Recharts"
  ],
  live: "https://deal-hunt-price-tracker.vercel.app",
  github: "https://github.com/Sanket-010s/DealHunt-Price-Tracker-",
  image: "/projects/dealhunt.png",
  external: true,
  accent: "#f59e0b",
},
  {
  slug: "TeeCraft",
  title: "TeeCraft",
  tagline: "Custom Fashion E-commerce",
  year: "2026",
  role: "Full-stack Developer",
  summary:
    "A mobile-first custom T-shirt e-commerce platform featuring an interactive product designer, customer storefront, and comprehensive admin dashboard.",
  problem:
    "Traditional clothing stores offer limited personalization and lack an integrated experience for managing custom products, orders, inventory, and payments.",
  solution:
    "Built a full-stack e-commerce platform with a Fabric.js-powered T-shirt customization editor, product catalog, shopping cart, wishlist, secure authentication, Razorpay payments, order tracking, and a dedicated admin dashboard.",
  stack: [
    "Next.js",
    "React",
    "JavaScript",
    "Tailwind CSS",
    "FastAPI",
    "SQLAlchemy",
    "PostgreSQL",
    "Zustand",
    "Fabric.js",
    "Razorpay",
    "Cloudinary"
  ],
  live: "https://yash-clothing-gamma.vercel.app",
  github: "https://github.com/Sanket-010s/Yash-Collection",
  image: "/projects/yash-collection.png",
  external: true,
  accent: "#c084fc",
},
  {
  slug: "openenv",
  title: "Email Triage",
  tagline: "AI Email Classification",
  year: "2026",
  role: "AI / Backend Developer",
  summary:
    "An OpenEnv-compatible reinforcement learning environment that trains AI agents to intelligently classify and prioritize organizational emails.",
  problem:
    "Organizational email overload makes it difficult to identify critical communications, distinguish spam, and prioritize urgent operational requests.",
  solution:
    "Developed an interactive email triage environment with structured actions, observations, and state management. It supports multiple difficulty levels and LLM-powered inference to classify emails into six operational categories.",
  stack: [
    "Python",
    "OpenEnv",
    "FastAPI",
    "Pydantic",
    "OpenAI API",
    "Docker",
    "Reinforcement Learning",
    "Hugging Face"
  ],
  live: "",
  github: "https://github.com/Sanket-010s/OpenEnv-Project",
  image: "/projects/openenv.png",
  external: true,
  accent: "#38bdf8",
},
  {
  slug: "citizen-safety",
  title: "Citizen Safety",
  tagline: "Smart City · AI & Emergency Response",
  year: "2026",
  role: "Full-stack Developer",
  summary:
    "An integrated smart city platform designed to improve citizen safety through emergency SOS services, AI-powered assistance, real-time environmental monitoring, and digital communication between citizens and municipal authorities.",
  problem:
    "Citizens often lack a unified platform to report emergencies, track civic complaints, access nearby emergency facilities, and receive timely updates about their surroundings. Fragmented communication also makes it difficult for authorities to monitor and resolve urban issues efficiently.",
  solution:
    "Developed a multi-role smart city management platform featuring emergency SOS with AI-generated guidance, nearby emergency facility discovery, geo-tagged complaint reporting, AI-powered image classification, real-time complaint tracking, traffic monitoring, smart dustbin monitoring, environmental IoT sensors, and dedicated citizen, manager, and cleaner dashboards.",
  stack: [
    "Python",
    "Django",
    "JavaScript",
    "SQLite",
    "Google Gemini AI",
    "Arduino",
    "ESP32",
    "Google Maps API",
    "Leaflet.js",
    "Chart.js",
    "OpenWeatherMap",
    "TomTom API",
    "OpenRouteService"
  ],
  live: "",
  github: "https://github.com/Sanket-010s/Hacknovate-Citizen-Safety-and-emergency-responce-",
  image: "/projects/citizen-safety.png",
  external: true,
  accent: "#22c55e",
},
{
  slug: "smart-health",
  title: "Arogya360",
  tagline: "Smart Healthcare",
  year: "2026",
  role: "Full-stack Developer",
  summary:
    "An intelligent healthcare management and hospital monitoring platform that combines digital healthcare services, disease-risk mapping, hospital resource tracking, and machine learning-based fraud detection.",
  problem:
    "Healthcare authorities and citizens often lack centralized visibility into hospital resources, disease outbreaks, and suspicious hospital data. Inaccurate resource reporting can affect emergency planning and healthcare accessibility.",
  solution:
    "Developed a smart healthcare platform with hospital resource management, GIS-based disease risk classification, nearby hospital discovery, real-time alert workflows, and an ML-powered fraud detection system using Isolation Forest to identify suspicious changes in hospital resources such as beds and ventilators.",
  stack: [
    "React",
    "JavaScript",
    "Tailwind CSS",
    "Firebase",
    "Cloud Firestore",
    "Firebase Cloud Functions",
    "Python",
    "Flask",
    "scikit-learn",
    "Isolation Forest",
    "Leaflet.js",
    "GIS",
    "Geolocation API"
  ],
  live: "",
  github: "https://github.com/rohanumbarepatil/Smart-Health-Care-System",
  image: "/projects/smart-health.png",
  external: true,
  accent: "#14b8a6",
},
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
