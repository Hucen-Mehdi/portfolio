"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import Image from "next/image";

export default function Testimonials() {
  const reviews = [
    {
      name: "Sarah Jenkins",
      role: "Founder, CosmoDecorPK",
      quote:
        "Steady State Dev completely revolutionized our online business. The custom storefront and admin panel Hussain engineered simplified our stock tracking and processed over PKR 1.5M in sales in just four months. Their visual quality is second to none!",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop",
      stars: 5,
    },
    {
      name: "Bilal K. Siddiqui",
      role: "Operations Director, Apex Retail",
      quote:
        "We contracted Steady State Dev to create our centralized inventory dashboard. The application is lightning fast and has automated our spreadsheets completely, saving us 20+ hours of manual updates every week. They are true masters of Next.js.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150&auto=format&fit=crop",
      stars: 5,
    },
    {
      name: "Ayesha Mahmood",
      role: "Managing Director, Zenith Logics",
      quote:
        "Steady State Dev's refusal to use templates meant we got a 100% custom-tailored database system representing our exact shipping logic. The responsive design on tablets is outstanding. The enterprise client support has been top tier.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=150&auto=format&fit=crop",
      stars: 5,
    },
  ];

  return (
    <section id="testimonials" className="relative py-24 bg-background border-b border-border/30 overflow-hidden">
      {/* Background ambient light */}
      <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-blue-500/5 dark:bg-blue-500/5 rounded-full blur-[100px] -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-bold text-xs uppercase tracking-widest mb-3 block">
            Success Stories
          </span>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-foreground">
            What Our Clients Say
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {reviews.map((rev, idx) => (
            <motion.div
              key={rev.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="p-6 sm:p-7 rounded-2xl border border-border bg-card/35 backdrop-blur-md glass-panel relative flex flex-col justify-between hover:border-primary/20 hover:shadow-premium hover:-translate-y-1.5 transition-all duration-300"
            >
              {/* Quote Icon watermark */}
              <Quote className="absolute top-6 right-6 h-8 w-8 text-primary/10 rotate-180 pointer-events-none" />

              <div className="flex flex-col gap-4">
                {/* Rating */}
                <div className="flex gap-0.5">
                  {Array.from({ length: rev.stars }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 text-amber-500 fill-amber-500" />
                  ))}
                </div>

                {/* Quote Text */}
                <p className="text-sm text-muted-foreground leading-relaxed italic">
                  &ldquo;{rev.quote}&rdquo;
                </p>
              </div>

              {/* Client Profile */}
              <div className="flex items-center gap-3 mt-6 pt-5 border-t border-border/40">
                <div className="relative h-10 w-10 rounded-full overflow-hidden border border-border/80">
                  <Image
                    src={rev.image}
                    alt={rev.name}
                    fill
                    sizes="40px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-foreground tracking-tight">
                    {rev.name}
                  </h4>
                  <p className="text-xs text-muted-foreground">{rev.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
