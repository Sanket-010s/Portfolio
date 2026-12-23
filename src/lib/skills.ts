export type Skill = {
  name: string;
  bg: string;
  logoColor: string;
  icon: string;
};

export type SkillCategory = {
  label: string;
  skills: Skill[];
};

export const skillCategories: SkillCategory[] = [
  {
    label: "Frontend",
    skills: [
      { name: "React",       bg: "#61dafb", logoColor: "#000000", icon: "siReact" },
      { name: "Next.js",     bg: "#ffffff", logoColor: "#000000", icon: "siNextdotjs" },
      { name: "JavaScript",  bg: "#f7df1e", logoColor: "#000000", icon: "siJavascript" },
      { name: "Tailwind CSS",bg: "#06b6d4", logoColor: "#ffffff", icon: "siTailwindcss" },
      { name: "HTML",        bg: "#e34f26", logoColor: "#ffffff", icon: "siHtml5" },
    ],
  },
  {
    label: "Backend",
    skills: [
      { name: "Java",        bg: "#f89820", logoColor: "#ffffff", icon: "siJava" },
      { name: "Spring Boot", bg: "#6db33f", logoColor: "#ffffff", icon: "siSpringboot" },
      { name: "Python",      bg: "#3776ab", logoColor: "#ffffff", icon: "siPython" },
      { name: "FastAPI",     bg: "#009688", logoColor: "#ffffff", icon: "siFastapi" },
    ],
  },
  {
    label: "Database",
    skills: [
      { name: "PostgreSQL",  bg: "#4169e1", logoColor: "#ffffff", icon: "siPostgresql" },
      { name: "MongoDB",     bg: "#47a248", logoColor: "#ffffff", icon: "siMongodb" },
      { name: "Firebase",    bg: "#ffca28", logoColor: "#000000", icon: "siFirebase" },
    ],
  },
  {
    label: "AI / ML",
    skills: [
      { name: "Scikit-learn",bg: "#f7931e", logoColor: "#ffffff", icon: "siScikitlearn" },
      { name: "Pandas",      bg: "#150458", logoColor: "#ffffff", icon: "siPandas" },
      { name: "NumPy",       bg: "#013243", logoColor: "#4dabcf", icon: "siNumpy" },
      { name: "OpenAI API",  bg: "#412991", logoColor: "#ffffff", icon: "siOpenai" },
    ],
  },
  {
    label: "Tools",
    skills: [
      { name: "Git",         bg: "#f05032", logoColor: "#ffffff", icon: "siGit" },
      { name: "GitHub",      bg: "#ffffff", logoColor: "#000000", icon: "siGithub" },
      { name: "Docker",      bg: "#2496ed", logoColor: "#ffffff", icon: "siDocker" },
      { name: "Postman",     bg: "#ff6c37", logoColor: "#ffffff", icon: "siPostman" },
    ],
  },
];

// flat list kept for any component that still needs it
export const skills: Skill[] = skillCategories.flatMap((c) => c.skills);
