"use client";

import { motion, useReducedMotion } from "framer-motion";
import { techStackAll } from "@/data/technologies";
import { FadeIn } from "@/components/motion/fade-in";

export function TechStackSection() {
  const shouldReduceMotion = useReducedMotion();
  const items = [...techStackAll, ...techStackAll];

  return (
    <section id="tech-stack" className="relative overflow-hidden border-y border-border/50 py-14 scroll-mt-20">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent pointer-events-none" />

      <div className="container-wide relative mb-8">
        <FadeIn>
          <p className="text-center text-sm font-semibold uppercase tracking-[0.2em] text-primary mb-2">
            Tech Stack
          </p>
          <h2 className="text-center font-display text-2xl md:text-3xl font-bold text-foreground text-balance">
            Production-proven technologies we engineer with
          </h2>
        </FadeIn>
      </div>

      {shouldReduceMotion ? (
        <div className="container-wide">
          <div className="flex flex-wrap justify-center gap-3">
            {techStackAll.map((tech) => (
              <TechPill key={tech} name={tech} />
            ))}
          </div>
        </div>
      ) : (
        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
          <motion.div
            className="flex w-max gap-3 animate-marquee"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            {items.map((tech, i) => (
              <TechPill key={`${tech}-${i}`} name={tech} />
            ))}
          </motion.div>
        </div>
      )}
    </section>
  );
}

function TechPill({ name }: { name: string }) {
  return (
    <span className="inline-flex shrink-0 items-center rounded-full border border-border/80 bg-card/80 px-5 py-2.5 text-sm font-medium text-foreground shadow-soft transition-all duration-300 hover:border-primary/50 hover:bg-primary/10 hover:scale-105 hover:shadow-card">
      {name}
    </span>
  );
}
