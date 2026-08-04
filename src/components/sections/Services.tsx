"use client";

import { motion } from "framer-motion";
import {
  Globe,
  ShoppingCart,
  LayoutDashboard,
  Package,
  Cpu,
  Search,
  Gauge,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

export default function Services() {
  const services = [
    {
      icon: <Globe className="h-6 w-6 text-blue-500" />,
      title: "Business Websites",
      description:
        "High-end corporate websites and landing pages custom-engineered to elevate your brand presence and convert visitors into clients.",
    },
    {
      icon: <ShoppingCart className="h-6 w-6 text-indigo-500" />,
      title: "E-Commerce Stores",
      description:
        "Bespoke online storefronts with advanced cart logic, multi-tier checkout funnels, secure payment integrations, and seamless performance.",
    },
    {
      icon: <LayoutDashboard className="h-6 w-6 text-violet-500" />,
      title: "Admin Dashboards",
      description:
        "Advanced full-stack control panels to manage database resources, trace analytics, visualize metrics, and manage user permissions.",
    },
    {
      icon: <Package className="h-6 w-6 text-sky-500" />,
      title: "Inventory Management",
      description:
        "Custom operational systems to monitor stock thresholds, synchronize vendor registries, generate alerts, and track supply chains.",
    },
    {
      icon: <Cpu className="h-6 w-6 text-amber-500" />,
      title: "Business Automation",
      description:
        "Automate repetitive manual operations by writing custom scripts, syncing third-party APIs, and creating centralized digital workflows.",
    },
    {
      icon: <Search className="h-6 w-6 text-emerald-500" />,
      title: "SEO Optimization",
      description:
        "Technical audit alignments, clean semantic markup implementation, structured schema configurations, and speed optimization for top Google ranks.",
    },
    {
      icon: <Gauge className="h-6 w-6 text-rose-500" />,
      title: "Performance Tuning",
      description:
        "Core Web Vitals optimization, payload chunking, static generation caching, and image compression to reach sub-second load times.",
    },
    {
      icon: <ShieldCheck className="h-6 w-6 text-teal-500" />,
      title: "Maintenance & Support",
      description:
        "Continuous uptime surveillance, regular package updates, emergency troubleshooting, cloud host support, and progressive iterations.",
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" as const },
    },
  };

  return (
    <section id="services" className="relative py-24 bg-muted/15 border-b border-border/30 overflow-hidden">
      {/* Visual background glows */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-500/5 dark:bg-indigo-500/5 rounded-full blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-primary font-bold text-xs uppercase tracking-widest mb-3 block"
          >
            What We Do
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl font-black tracking-tight text-foreground"
          >
            Services Engineered for Success
          </motion.h2>
        </div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={cardVariants}
              className="flex flex-col justify-between p-6 sm:p-7 rounded-2xl border border-border bg-card/40 backdrop-blur-md glass-panel group hover:shadow-premium hover:-translate-y-1.5 hover:border-primary/25 transition-all duration-300 relative overflow-hidden"
            >
              {/* Top border glow indicator */}
              <div className="absolute top-0 inset-x-0 h-0.5 bg-linear-to-r from-primary to-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="flex flex-col gap-4">
                <div className="h-12 w-12 rounded-xl bg-muted dark:bg-slate-900 border border-border/40 flex items-center justify-center shadow-xs group-hover:scale-105 group-hover:bg-primary/5 group-hover:border-primary/20 transition-all duration-300">
                  {service.icon}
                </div>
                <h3 className="text-lg font-bold text-foreground tracking-tight">
                  {service.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="mt-8">
                <Link
                  href="#contact"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-primary group-hover:underline"
                >
                  Request Details
                  <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform duration-300" />
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
