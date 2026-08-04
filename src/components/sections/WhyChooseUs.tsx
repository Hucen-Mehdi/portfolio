"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Paintbrush,
  Zap,
  Search,
  Briefcase,
  Layout,
  Server,
  HeartHandshake,
} from "lucide-react";

export default function WhyChooseUs() {
  const points = [
    {
      icon: <Code2 className="h-5 w-5 text-primary" />,
      title: "100% Custom Code",
      description: "Handcrafted codebase using modern libraries, giving you full ownership and zero clutter.",
    },
    {
      icon: <Paintbrush className="h-5 w-5 text-amber-500" />,
      title: "No Templates",
      description: "Bespoke designs built from the ground up, guaranteeing your business stands out from competition.",
    },
    {
      icon: <Zap className="h-5 w-5 text-yellow-500" />,
      title: "Fast Delivery",
      description: "Agile dev sprint schedules ensuring prompt execution without cutting corners on QA.",
    },
    {
      icon: <Search className="h-5 w-5 text-emerald-500" />,
      title: "SEO Optimized",
      description: "Search-friendly architecture built-in, laying the baseline for high organic rankings.",
    },
    {
      icon: <Briefcase className="h-5 w-5 text-indigo-500" />,
      title: "Business Focused",
      description: "Websites designed specifically to optimize operations, improve client flow, and lift revenue.",
    },
    {
      icon: <Layout className="h-5 w-5 text-rose-500" />,
      title: "Premium UI/UX",
      description: "Pixel-perfect visual flows that capture trust immediately and deliver seamless navigation.",
    },
    {
      icon: <Server className="h-5 w-5 text-sky-500" />,
      title: "Scalable Architecture",
      description: "Modular Next.js framework designed to easily expand as your list of features grows.",
    },
    {
      icon: <HeartHandshake className="h-5 w-5 text-teal-500" />,
      title: "Long-Term Support",
      description: "Ongoing code maintenance, cloud backups, and iterations to safeguard your deployment.",
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.05 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" as const },
    },
  };

  return (
    <section id="why-choose-us" className="relative py-24 bg-background border-b border-border/30 overflow-hidden">
      {/* Subtle top glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/5 rounded-full blur-[100px] -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-bold text-xs uppercase tracking-widest mb-3 block">
            Why Steady State Dev
          </span>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-foreground">
            Bespoke Quality in Every Byte
          </h2>
        </div>

        {/* Points Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {points.map((point) => (
            <motion.div
              key={point.title}
              variants={itemVariants}
              className="p-6 rounded-2xl border border-border bg-card/35 backdrop-blur-md glass-panel hover:border-primary/20 hover:shadow-premium hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="h-10 w-10 rounded-xl bg-muted dark:bg-slate-900 border border-border/40 flex items-center justify-center mb-4 shadow-xs group-hover:scale-105 group-hover:bg-primary/5 group-hover:border-primary/25 transition-transform duration-300">
                {point.icon}
              </div>
              <h3 className="text-base font-bold text-foreground mb-1.5 tracking-tight">
                {point.title}
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {point.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
