type IconDef = {
  brand: string;
  path: React.ReactNode;
};

export const socials: Record<string, IconDef> = {
  linkedin: {
    brand: "#0a66c2",
    path: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M8 10v6M8 7.5v.1M12 16v-3.5a2 2 0 0 1 4 0V16M16 11.5V16" />
      </>
    ),
  },
  whatsapp: {
    brand: "#0a66c2",
    path: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M8 10v6M8 7.5v.1M12 16v-3.5a2 2 0 0 1 4 0V16M16 11.5V16" />
      </>
    ),
  },
  github: {
    brand: "#ffffff",
    path: (
      <path d="M15 21v-3a3.5 3.5 0 0 0-1-2.7c3-.4 6-1.5 6-5.5A4 4 0 0 0 19 6a3.8 3.8 0 0 0-.2-3s-1.2-.4-3.8 1.4a12 12 0 0 0-7 0C5.4 2.6 4.2 3 4.2 3A3.8 3.8 0 0 0 4 6a4 4 0 0 0-1 3.3c0 4 3 5.1 6 5.5a3.5 3.5 0 0 0-1 2.7v3" />
    ),
  },
  instagram: {
    brand: "#e1306c",
    path: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r="0.8" fill="currentColor" stroke="none" />
      </>
    ),
  },
  leetcode: {
    brand: "#ffa116",
    path: (
      <path d="M13.5 3.5 9 9h4.5l-4 11.5 8-9H13l3.5-8z" />
    ),
  },
};

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

export function SocialIcon({ name, className }: { name: string; className?: string }) {
  const def = socials[name];
  if (!def) return null;
  return (
    <svg {...base} aria-hidden className={className}>
      {def.path}
    </svg>
  );
}