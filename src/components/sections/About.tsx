"use client";

import { motion } from "framer-motion";
import { Target, Lightbulb, TrendingUp } from "lucide-react";

export default function About() {
  const values = [
    {
      icon: <Target className="h-5 w-5 text-primary" />,
      title: "Goal-Oriented",
      text: "We design websites with business objectives in mind—boosting sales, leads, and operational efficiency.",
    },
    {
      icon: <Lightbulb className="h-5 w-5 text-amber-500" />,
      title: "Innovation First",
      text: "Utilizing bleeding-edge tech like Next.js 15, React 19, and Server Components for instant load speeds.",
    },
    {
      icon: <TrendingUp className="h-5 w-5 text-emerald-500" />,
      title: "Long-Term Partners",
      text: "We don't just launch and leave. We offer continuous support, scaling your platform as your business grows.",
    },
  ];

  return (
    <section id="about" className="relative py-24 bg-muted/15 overflow-hidden border-b border-border/30">
      {/* Background subtle visual element */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-primary/5 rounded-full blur-[100px] -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column (5/12 columns): Title and Large Statement */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <motion.span
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="text-primary font-bold text-xs uppercase tracking-widest mb-3 block"
            >
              Who We Are
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-4xl font-black tracking-tight text-foreground leading-[1.15]"
            >
              Helping Businesses Establish a Powerful Online Presence through Bespoke Software
            </motion.h2>
          </div>

          {/* Right Column (7/12 columns): Agency Narrative & Values */}
          <div className="lg:col-span-7 flex flex-col justify-center gap-8">
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.15 }}
              className="text-base sm:text-lg text-muted-foreground leading-relaxed font-normal"
            >
              We are a modern web development agency helping businesses establish a powerful online presence through custom software solutions. Every project is built from the ground up with high performance, enterprise security, scalability, and business growth in mind.
            </motion.p>

            {/* Core Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-2">
              {values.map((val, idx) => (
                <motion.div
                  key={val.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: 0.2 + idx * 0.1 }}
                  className="flex flex-col gap-3 p-5 rounded-2xl border border-border/60 bg-background/60 dark:bg-background/30 backdrop-blur-md hover:border-primary/20 transition-all duration-300"
                >
                  <div className="h-9 w-9 rounded-xl bg-muted dark:bg-slate-900 border border-border/30 flex items-center justify-center shadow-xs">
                    {val.icon}
                  </div>
                  <h3 className="text-sm font-bold text-foreground">{val.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{val.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
