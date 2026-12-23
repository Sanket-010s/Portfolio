"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { skillCategories } from "@/lib/skills";
import { BrandMark } from "@/components/brand-mark";

const EDU = {
  degree: "Computer Science & Engineering",
  years: "2024 – 2028",
  cgpa: "7.70",
  institute: "Sanjay Ghodawat Institute, Kolhapur",
};

export function Skills() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section id="skills" ref={ref} className="px-6 py-20 md:px-16 md:py-32">
      <motion.h2
        className="mb-16 font-display text-5xl font-bold tracking-tight text-fg md:text-6xl lg:text-7xl xl:text-8xl"
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        Edu. &amp; Skills
      </motion.h2>

      {/* Education */}
      <motion.div
        className="mb-16 md:mb-24"
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.55, delay: 0.1 }}
      >
        <p className="mb-6 text-xs tracking-[0.3em] text-grey-2 uppercase">Education</p>

        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <h3 className="font-display text-2xl font-bold tracking-tight text-fg md:text-3xl">
            Bachelor&rsquo;s in Technology
          </h3>
          <span className="text-sm text-grey-2 tabular-nums">{EDU.years}</span>
        </div>

        <div className="mt-2 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <p className="text-sm text-grey-2">{EDU.degree}</p>
          <span className="text-sm text-grey-2">
            CGPA <span className="font-semibold text-fg">{EDU.cgpa}</span>
          </span>
        </div>

        <p className="mt-3 text-xs tracking-wide text-white/30">{EDU.institute}</p>

        <div className="mt-6 h-px w-full bg-white/5" />
      </motion.div>

      {/* Skills */}
      <div className="flex flex-col gap-10">
        {skillCategories.map((cat, ci) => (
          <motion.div
            key={cat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.45, delay: 0.2 + ci * 0.06 }}
          >
            <p className="mb-4 text-xs tracking-[0.3em] text-grey-2 uppercase">{cat.label}</p>
            <div className="flex flex-wrap gap-x-8 gap-y-3">
              {cat.skills.map((s, i) => {
                const isHovered = hovered === s.name;
                return (
                  <motion.button
                    key={s.name}
                    type="button"
                    className="group relative flex items-center gap-2.5 cursor-default"
                    onMouseEnter={() => setHovered(s.name)}
                    onMouseLeave={() => setHovered(null)}
                    initial={{ opacity: 0 }}
                    animate={inView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.3, delay: 0.25 + ci * 0.06 + i * 0.04 }}
                  >
                    {/* logo — fades in on hover */}
                    <AnimatePresence>
                      {isHovered && (
                        <motion.span
                          key="logo"
                          initial={{ opacity: 0, scale: 0.7 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.7 }}
                          transition={{ duration: 0.2 }}
                          style={{ color: s.bg }}
                          className="flex shrink-0 drop-shadow-[0_0_6px_var(--glow)]"
                          // @ts-expect-error css var
                          css={{ "--glow": s.bg }}
                        >
                          <BrandMark name={s.name} size={16} />
                        </motion.span>
                      )}
                    </AnimatePresence>

                    {/* name */}
                    <motion.span
                      className="font-display text-sm font-semibold tracking-wide transition-colors duration-300 md:text-base"
                      animate={{ color: isHovered ? s.bg : "rgba(255,255,255,0.55)" }}
                      transition={{ duration: 0.25 }}
                      style={isHovered ? { textShadow: `0 0 18px ${s.bg}55` } : {}}
                    >
                      {s.name}
                    </motion.span>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
