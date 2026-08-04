"use client";

import { motion } from "framer-motion";

export default function TechStack() {
  const technologies = [
    { name: "Next.js", dotColor: "bg-zinc-950 dark:bg-white" },
    { name: "React", dotColor: "bg-cyan-400" },
    { name: "TypeScript", dotColor: "bg-blue-600" },
    { name: "Tailwind CSS", dotColor: "bg-sky-400" },
    { name: "Node.js", dotColor: "bg-emerald-500" },
    { name: "Express", dotColor: "bg-slate-400" },
    { name: "MongoDB", dotColor: "bg-green-500" },
    { name: "MySQL", dotColor: "bg-blue-500" },
    { name: "Firebase", dotColor: "bg-amber-500" },
    { name: "GitHub", dotColor: "bg-zinc-800 dark:bg-zinc-200" },
    { name: "Vercel", dotColor: "bg-zinc-950 dark:bg-white" },
  ];

  // Duplicate items to ensure seamless infinite looping scroll
  const marqueeItems = [...technologies, ...technologies, ...technologies];

  return (
    <section id="techstack" className="relative py-20 bg-muted/15 border-b border-border/30 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-12 text-center">
        <motion.span
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-primary font-bold text-xs uppercase tracking-widest mb-3 block"
        >
          Our Stack
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.1 }}
          className="text-2xl sm:text-3xl font-black tracking-tight text-foreground"
        >
          Technologies We Trust to Build the Future
        </motion.h2>
      </div>

      {/* Marquee Wrapper */}
      <div className="relative w-full flex overflow-x-hidden py-4 select-none">
        {/* Soft fading edges overlay (Stripe style) */}
        <div className="absolute inset-y-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

        {/* Marquee Content */}
        <div className="flex gap-6 w-max animate-infinite-scroll hover:[animation-play-state:paused] py-2">
          {marqueeItems.map((tech, index) => (
            <div
              key={`${tech.name}-${index}`}
              className="flex items-center gap-2.5 px-6 py-3.5 rounded-2xl border border-border bg-card/45 backdrop-blur-md hover:border-primary/25 hover:shadow-premium hover:-translate-y-0.5 transition-all duration-300 cursor-default"
            >
              <div className={`h-2 w-2 rounded-full ${tech.dotColor}`} />
              <span className="text-sm font-bold text-foreground tracking-tight">
                {tech.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
