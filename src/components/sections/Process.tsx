"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function Process() {
  const steps = [
    {
      step: "01",
      title: "Discovery Call",
      description:
        "We hop on a call to align on your business targets, requirements, customer flows, and project scope.",
    },
    {
      step: "02",
      title: "Planning & Roadmap",
      description:
        "We structure the project architecture, features list, database schemas, API specs, and sprint timelines.",
    },
    {
      step: "03",
      title: "UI/UX Design",
      description:
        "We prototype interactive, high-fidelity layouts, verifying navigation ease and visual aesthetics.",
    },
    {
      step: "04",
      title: "Development Sprint",
      description:
        "Hussain writes robust, search-optimized code with React, Next.js, and TypeScript, backed by tests.",
    },
    {
      step: "05",
      title: "Testing & QA",
      description:
        "Rigorous cross-browser checks, responsiveness testing, light/dark style verification, and performance audits.",
    },
    {
      step: "06",
      title: "Launch & SEO Indexing",
      description:
        "We push your repository to production on Vercel, attach domains, configure SSL, and submit search maps.",
    },
    {
      step: "07",
      title: "Ongoing Support",
      description:
        "We stay onboard, continuously monitoring uptimes, executing code updates, and iterating new features.",
    },
  ];

  return (
    <section id="process" className="relative py-24 bg-muted/15 border-b border-border/30 overflow-hidden">
      {/* Background ambient light */}
      <div className="absolute top-1/3 right-1/4 w-[450px] h-[450px] bg-primary/5 rounded-full blur-[100px] -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-primary font-bold text-xs uppercase tracking-widest mb-3 block">
            Our Workflow
          </span>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-foreground">
            From First Call to Live Launch
          </h2>
        </div>

        {/* Process Timeline Grid */}
        <div className="max-w-4xl mx-auto relative">
          {/* Vertical central connector line (hidden on small mobile, visible on sm+) */}
          <div className="absolute left-4 sm:left-1/2 top-2 bottom-2 w-0.5 bg-border/80 -translate-x-1/2 -z-0" />

          {/* Steps */}
          <div className="flex flex-col gap-12 sm:gap-16">
            {steps.map((step, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className={`flex flex-col sm:flex-row relative z-10 w-full ${
                    isEven ? "sm:flex-row-reverse" : ""
                  }`}
                >
                  {/* Card Section (takes 1/2 of row width on desktop) */}
                  <div className="w-full sm:w-[calc(50%-2rem)] flex justify-end pl-10 sm:pl-0 sm:pr-0">
                    <div className="w-full p-6 sm:p-7 rounded-2xl border border-border bg-card/45 backdrop-blur-md glass-panel relative group hover:border-primary/25 hover:shadow-premium transition-all duration-300">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs font-black text-primary font-mono tracking-widest bg-primary/10 px-2 py-0.5 rounded-sm">
                          STAGE {step.step}
                        </span>
                        <CheckCircle2 className="h-4 w-4 text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </div>
                      <h3 className="text-lg font-bold text-foreground mb-2 tracking-tight">
                        {step.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  {/* Central Node Indicator */}
                  <div className="absolute left-4 sm:left-1/2 top-4 sm:top-1/2 -translate-y-1/2 -translate-x-1/2 h-8 w-8 rounded-full border border-border bg-background flex items-center justify-center font-bold text-xs shadow-sm z-20 group-hover:border-primary transition-colors duration-300">
                    <span className="text-foreground font-mono">{step.step}</span>
                  </div>

                  {/* Space filler on opposite side (takes 1/2 of row width on desktop) */}
                  <div className="hidden sm:block w-[calc(50%-2rem)]" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
