import {
  siReact, siNextdotjs, siJavascript, siTailwindcss, siHtml5,
  siSpringboot, siPython, siFastapi,
  siPostgresql, siMongodb, siFirebase,
  siScikitlearn, siPandas, siNumpy,
  siGit, siGithub, siDocker, siPostman,
  type SimpleIcon,
} from "simple-icons";
import { skills, type Skill } from "@/lib/skills";

const registry: Record<string, SimpleIcon> = {
  siReact, siNextdotjs, siJavascript, siTailwindcss, siHtml5,
  siSpringboot, siPython, siFastapi,
  siPostgresql, siMongodb, siFirebase,
  siScikitlearn, siPandas, siNumpy,
  siGit, siGithub, siDocker, siPostman,
};

// Inline paths for icons not in simple-icons
const INLINE: Record<string, string> = {
  siJava: "M8.851 18.56s-.917.534.653.714c1.902.218 2.874.187 4.969-.211 0 0 .552.346 1.321.646-4.699 2.013-10.633-.118-6.943-1.149M8.276 15.933s-1.028.761.542.924c2.032.209 3.636.227 6.413-.308 0 0 .384.389.987.602-5.679 1.661-12.007.13-7.942-1.218M13.116 11.475c1.158 1.333-.304 2.533-.304 2.533s2.939-1.518 1.589-3.418c-1.261-1.772-2.228-2.652 3.007-5.688 0 0-8.216 2.051-4.292 6.573M19.33 20.504s.679.559-.747.991c-2.712.822-11.288 1.069-13.669.033-.856-.373.75-.89 1.254-.998.527-.114.828-.093.828-.093-.953-.671-6.156 1.317-2.643 1.887 9.58 1.553 17.462-.7 14.977-1.82M9.292 13.21s-4.362 1.036-1.544 1.412c1.189.159 3.561.123 5.77-.062 1.806-.152 3.618-.477 3.618-.477s-.637.272-1.098.587c-4.429 1.165-12.986.623-10.522-.568 2.082-1.006 3.776-.892 3.776-.892M17.116 17.584c4.503-2.34 2.421-4.589.968-4.285-.355.074-.515.138-.515.138s.132-.207.385-.297c2.875-1.011 5.086 2.981-.928 4.562 0 .001.07-.062.09-.118M14.401 0s2.494 2.494-2.365 6.33c-3.896 3.077-.888 4.832-.001 6.836-2.274-2.053-3.943-3.858-2.824-5.539 1.644-2.469 6.197-3.665 5.19-7.627M9.734 23.924c4.322.277 10.959-.153 11.116-2.198 0 0-.302.775-3.572 1.391-3.688.694-8.239.613-10.937.168 0 0 .553.457 3.393.639",
  siOpenai: "M22.28 9.28a5.76 5.76 0 0 0-.49-4.73 5.82 5.82 0 0 0-6.27-2.79A5.76 5.76 0 0 0 11.2 0a5.82 5.82 0 0 0-5.55 4.03 5.76 5.76 0 0 0-3.84 2.8 5.82 5.82 0 0 0 .72 6.83 5.76 5.76 0 0 0 .49 4.73 5.82 5.82 0 0 0 6.27 2.79A5.76 5.76 0 0 0 12.8 24a5.82 5.82 0 0 0 5.55-4.04 5.76 5.76 0 0 0 3.84-2.8 5.82 5.82 0 0 0-.71-6.88zM12.8 22.4a4.3 4.3 0 0 1-2.76-1l.13-.07 4.58-2.64a.74.74 0 0 0 .37-.65v-6.45l1.94 1.12a.07.07 0 0 1 .04.05v5.34A4.32 4.32 0 0 1 12.8 22.4zm-9.28-3.97a4.3 4.3 0 0 1-.51-2.9l.13.08 4.58 2.64a.74.74 0 0 0 .74 0l5.59-3.23v2.24a.07.07 0 0 1-.03.06L9.44 19.7a4.32 4.32 0 0 1-5.92-1.27zm-1.2-9.44a4.3 4.3 0 0 1 2.24-1.9v5.42a.74.74 0 0 0 .37.64l5.58 3.22-1.94 1.12a.07.07 0 0 1-.07 0L4.1 14.8a4.32 4.32 0 0 1-1.78-5.81zm15.94 3.7-5.59-3.23 1.94-1.12a.07.07 0 0 1 .07 0l4.4 2.54a4.32 4.32 0 0 1-.67 7.79v-5.42a.74.74 0 0 0-.15-.56zm1.93-2.91-.13-.08-4.57-2.65a.74.74 0 0 0-.74 0L9.16 10.3V8.06a.07.07 0 0 1 .03-.06l4.4-2.54a4.32 4.32 0 0 1 6.4 4.48zm-12.17 4.01L6.16 11.9a.07.07 0 0 1-.04-.06V6.5a4.32 4.32 0 0 1 7.09-3.32l-.13.07-4.58 2.64a.74.74 0 0 0-.37.65l-.03 6.48zm1.05-2.27 2.49-1.44 2.49 1.43v2.87l-2.49 1.44-2.49-1.44v-2.86z",
};

export function BrandMark({ name, size = 24 }: { name: Skill["name"]; size?: number }) {
  const skill = skills.find((s) => s.name === name);
  if (!skill) return null;

  const inlinePath = INLINE[skill.icon];
  if (inlinePath) {
    return (
      <svg role="img" viewBox="0 0 24 24" aria-label={name} style={{ width: size, height: size, fill: "currentColor" }}>
        <path d={inlinePath} />
      </svg>
    );
  }

  const icon = registry[skill.icon];
  if (!icon) return null;
  return (
    <svg role="img" viewBox="0 0 24 24" aria-label={icon.title} style={{ width: size, height: size, fill: "currentColor" }}>
      <path d={icon.path} />
    </svg>
  );
}
