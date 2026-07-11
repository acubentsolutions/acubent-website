"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";
import { trustIndicators } from "@/data/company";

const heroContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const heroItem = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] },
  },
};

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative min-h-[92vh] flex items-center overflow-hidden pt-20">
      <div className="absolute inset-0 bg-hero-glow" />
      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-[0.15] dark:opacity-[0.08]" />
      <div className="absolute top-1/4 -right-20 w-[500px] h-[500px] glow-orb rounded-full blur-3xl" />
      <div className="absolute bottom-0 -left-20 w-[400px] h-[400px] glow-orb rounded-full blur-3xl opacity-60" />

      <div className="container-wide section-padding relative">
        <motion.div
          className="max-w-4xl"
          variants={shouldReduceMotion ? undefined : heroContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={shouldReduceMotion ? undefined : heroItem}>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              Premium Software Engineering
            </span>
          </motion.div>

          <motion.h1
            variants={shouldReduceMotion ? undefined : heroItem}
            className="mt-8 font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl leading-[1.08] text-balance"
          >
            We engineer{" "}
            <span className="gradient-text">intelligent software</span>{" "}
            that scales with your business
          </motion.h1>

          <motion.p
            variants={shouldReduceMotion ? undefined : heroItem}
            className="mt-6 text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl text-balance"
          >
            {siteConfig.usp} From AI-powered platforms to enterprise applications —
            built with engineering precision, not template thinking.
          </motion.p>

          <motion.div
            variants={shouldReduceMotion ? undefined : heroItem}
            className="mt-10 flex flex-col sm:flex-row items-start gap-4"
          >
            <Button size="lg" asChild className="shadow-card hover:shadow-elevated transition-shadow">
              <Link href="/contact">
                Start a Project <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/case-studies">View Our Work</Link>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export function TrustSection() {
  return (
    <section className="border-y border-border/50 bg-muted/40 py-8">
      <div className="container-wide px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
          {trustIndicators.map((item) => (
            <div key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
              <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
