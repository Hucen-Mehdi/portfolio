"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Play, ShoppingBag, BarChart3, Users, Settings, Bell, Search, Activity, Sparkles } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function Hero() {
  const [liveSalesCount, setLiveSalesCount] = useState(148);

  useEffect(() => {
    const interval = setInterval(() => {
      setLiveSalesCount((prev) => prev + Math.floor(Math.random() * 2) + 1);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-background"
    >
      {/* Premium ambient glows */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[350px] md:w-[600px] h-[350px] md:h-[600px] bg-blue-500/10 dark:bg-blue-500/10 rounded-full blur-[100px] -z-10" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[350px] md:w-[600px] h-[350px] md:h-[600px] bg-indigo-500/10 dark:bg-indigo-500/10 rounded-full blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center w-full">
        {/* Hero Copy (5/12 columns on desktop) */}
        <div className="lg:col-span-6 flex flex-col justify-center text-left">
          {/* Tag */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 self-start px-3 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-semibold tracking-wide mb-6 backdrop-blur-sm"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Empowering Digital Excellence
          </motion.div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-foreground leading-[1.1] mb-6">
            We Build Websites
            <br />
            That{" "}
            <span className="gradient-text bg-gradient-to-r from-blue-600 via-indigo-500 to-blue-500 dark:from-blue-400 dark:to-indigo-300">
              Grow Businesses.
            </span>
          </h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed mb-8"
          >
            Custom websites, high-converting e-commerce platforms, custom admin
            dashboards, and business automation built to increase revenue and optimize
            operations.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
          >
            <Link
              href="#portfolio"
              className="flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-primary text-white text-base font-semibold hover:bg-primary-hover active:scale-98 transition-all duration-300 shadow-lg shadow-primary/15"
            >
              View Portfolio
            </Link>
            <button
              onClick={() => {
                const el = document.getElementById("contact");
                if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className="flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl border border-border bg-card/45 backdrop-blur-md text-foreground text-base font-semibold hover:bg-muted/50 active:scale-98 transition-all duration-300 shadow-sm cursor-pointer"
            >
              Book Consultation
              <ArrowUpRight className="h-4.5 w-4.5" />
            </button>
          </motion.div>
        </div>

        {/* E-Commerce dashboard browser mockup (6/12 columns on desktop) */}
        <motion.div
          initial={{ opacity: 0, x: 30, scale: 0.98 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.8, type: "spring", bounce: 0.15 }}
          className="lg:col-span-6 w-full max-w-2xl mx-auto lg:mx-0 relative"
        >
          {/* Mockup glow element */}
          <div className="absolute inset-0 bg-blue-500/5 dark:bg-blue-500/10 rounded-2xl blur-xl -z-10" />

          {/* Browser frame */}
          <div className="w-full rounded-2xl border border-border/80 bg-background/55 backdrop-blur-xl shadow-2xl overflow-hidden glass-panel">
            {/* Browser top-bar */}
            <div className="flex items-center justify-between px-4 py-3 bg-muted/40 border-b border-border/40">
              <div className="flex items-center gap-1.5">
                <div className="h-3 w-3 rounded-full bg-red-400/80" />
                <div className="h-3 w-3 rounded-full bg-amber-400/80" />
                <div className="h-3 w-3 rounded-full bg-green-400/80" />
              </div>
              <div className="flex items-center px-4 py-1 rounded-lg bg-background/40 border border-border/20 text-[10px] text-muted-foreground w-1/2 justify-center font-mono">
                steadystatedev.com/dashboard
              </div>
              <div className="w-9" />
            </div>

            {/* Browser content */}
            <div className="flex min-h-[380px] bg-background/40">
              {/* Mockup Sidebar */}
              <aside className="w-14 sm:w-16 border-r border-border/40 p-3 flex flex-col items-center justify-between">
                <div className="flex flex-col gap-5 w-full items-center">
                  <div className="h-7 w-7 rounded-lg bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
                    SS
                  </div>
                  <nav className="flex flex-col gap-4 w-full items-center">
                    <div className="p-2 rounded-lg bg-primary/10 text-primary cursor-pointer transition-colors duration-200">
                      <ShoppingBag className="h-4 w-4" />
                    </div>
                    <div className="p-2 rounded-lg text-muted-foreground/60 hover:text-foreground cursor-pointer transition-colors duration-200">
                      <BarChart3 className="h-4 w-4" />
                    </div>
                    <div className="p-2 rounded-lg text-muted-foreground/60 hover:text-foreground cursor-pointer transition-colors duration-200">
                      <Users className="h-4 w-4" />
                    </div>
                  </nav>
                </div>
                <div className="p-2 rounded-lg text-muted-foreground/60 hover:text-foreground cursor-pointer">
                  <Settings className="h-4 w-4" />
                </div>
              </aside>

              {/* Mockup Dashboard Main */}
              <main className="flex-1 p-5 flex flex-col gap-4">
                {/* Header */}
                <div className="flex items-center justify-between pb-3 border-b border-border/30">
                  <div>
                    <h3 className="text-xs text-muted-foreground font-semibold">Store Overview</h3>
                    <h2 className="text-sm font-bold text-foreground">CosmoDecorPK Dashboard</h2>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-lg border border-border/40 text-muted-foreground/80 bg-background/25">
                      <Bell className="h-3.5 w-3.5" />
                    </div>
                    <div className="h-6 w-6 rounded-full bg-linear-to-tr from-blue-600 to-indigo-500 text-white flex items-center justify-center font-bold text-[10px]">
                      H
                    </div>
                  </div>
                </div>

                {/* KPI Grid */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-xl border border-border/30 bg-card/45 backdrop-blur-md shadow-xs">
                    <span className="text-[10px] text-muted-foreground block mb-0.5">Total Revenue</span>
                    <span className="text-base font-black text-foreground">PKR 1.58M</span>
                    <div className="mt-1 inline-flex items-center gap-0.5 text-[8px] text-emerald-500 font-bold bg-emerald-500/10 px-1.5 py-0.5 rounded-sm">
                      +14.8%
                    </div>
                  </div>
                  <div className="p-3.5 rounded-xl border border-border/30 bg-card/45 backdrop-blur-md shadow-xs">
                    <span className="text-[10px] text-muted-foreground block mb-0.5">Monthly Orders</span>
                    <span className="text-base font-black text-foreground">{liveSalesCount}</span>
                    <div className="mt-1 inline-flex items-center gap-0.5 text-[8px] text-emerald-500 font-bold bg-emerald-500/10 px-1.5 py-0.5 rounded-sm">
                      +9.2%
                    </div>
                  </div>
                </div>

                {/* SVG Live sales Chart */}
                <div className="p-3 rounded-xl border border-border/30 bg-card/25 flex-1 flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[9px] font-semibold text-muted-foreground flex items-center gap-1">
                      <Activity className="h-3 w-3 text-primary animate-pulse" /> Live Conversion Analytics
                    </span>
                    <span className="text-[8px] text-muted-foreground">Real-time</span>
                  </div>
                  <div className="relative h-20 w-full flex items-end">
                    {/* Background Grid Lines */}
                    <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-20">
                      <div className="border-b border-border/80 w-full" />
                      <div className="border-b border-border/80 w-full" />
                      <div className="border-b border-border/80 w-full" />
                    </div>

                    {/* Chart Bars with Framer Motion Heights */}
                    <div className="relative w-full h-full flex items-end justify-between px-2 pt-2">
                      {[35, 60, 45, 80, 55, 90, 70, 85, 100].map((height, i) => (
                        <motion.div
                          key={i}
                          initial={{ height: 0 }}
                          animate={{ height: `${height}%` }}
                          transition={{ duration: 1.2, delay: i * 0.08, ease: "easeOut" }}
                          className="w-[7%] bg-primary rounded-t-xs hover:bg-indigo-500 transition-colors duration-200 cursor-pointer relative group"
                        >
                          {/* Tooltip */}
                          <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 hidden group-hover:block bg-foreground text-background px-1.5 py-0.5 rounded-sm text-[8px] font-mono whitespace-nowrap z-20">
                            {height * 30} Sales
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Activity Feed */}
                <div className="flex flex-col gap-1.5">
                  <span className="text-[9px] font-bold text-muted-foreground">Recent Transactions</span>
                  <div className="flex items-center justify-between p-2 rounded-lg border border-border/20 bg-background/25">
                    <div className="flex items-center gap-2">
                      <div className="h-6 w-6 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500 text-[10px] font-bold">
                        +$
                      </div>
                      <div>
                        <span className="text-[10px] font-semibold text-foreground block">Order #12840</span>
                        <span className="text-[8px] text-muted-foreground">CosmoDecor E-Store</span>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold text-foreground">PKR 14,800</span>
                  </div>
                </div>
              </main>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
