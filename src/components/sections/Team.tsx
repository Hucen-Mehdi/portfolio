"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Code2, TrendingUp } from "lucide-react";

export default function Team() {
  const members = [
    {
      name: "Muhammad Hussain Mehdi",
      role: "Full-Stack Web Developer",
      initials: "MH",
      gradientFrom: "#2563EB",
      gradientTo: "#4F46E5",
      tagIcon: <Code2 className="h-4 w-4" />,
      tagLabel: "Engineering",
      bio: "Crafting bulletproof web applications with React, Next.js, and Node.js. Focused on performance, custom admin panels, and seamless AI integrations.",
      skills: [
        "React",
        "Next.js",
        "Node.js",
        "Express",
        "MongoDB",
        "REST APIs",
        "Tailwind CSS",
        "Admin Dashboards",
        "AI Integrations",
      ],
      socials: {
        github: "https://github.com",
        linkedin: "https://linkedin.com",
        email: "mailto:hussain@steadystatedev.com",
      },
    },
    {
      name: "Daud Asif",
      role: "Marketing & Business Development",
      initials: "DA",
      gradientFrom: "#0EA5E9",
      gradientTo: "#6366F1",
      tagIcon: <TrendingUp className="h-4 w-4" />,
      tagLabel: "Growth",
      bio: "Driving client success, business growth, and digital outreach. Bridging the gap between software development and strategic market positioning.",
      skills: [
        "Client Acquisition",
        "Sales Strategy",
        "Digital Marketing",
        "Business Development",
        "Customer Relations",
        "Project Management",
      ],
      socials: {
        linkedin: "https://linkedin.com",
        email: "mailto:daud@steadystatedev.com",
      },
    },
  ];

  return (
    <section id="team" className="relative py-24 bg-background border-b border-border/30 overflow-hidden">
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-blue-500/5 dark:bg-blue-500/5 rounded-full blur-[100px] -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-primary font-bold text-xs uppercase tracking-widest mb-3 block"
          >
            Our Experts
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl font-black tracking-tight text-foreground"
          >
            Meet the Core Team
          </motion.h2>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {members.map((member, idx) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="flex flex-col rounded-3xl border border-border bg-card/30 backdrop-blur-md overflow-hidden glass-panel group hover:shadow-premium hover:border-primary/20 transition-all duration-300"
            >
              {/* Premium Avatar Header */}
              <div
                className="relative h-52 w-full flex flex-col items-center justify-center overflow-hidden"
                style={{
                  background: `linear-gradient(135deg, ${member.gradientFrom}18 0%, ${member.gradientTo}18 100%)`,
                  borderBottom: `1px solid ${member.gradientFrom}20`,
                }}
              >
                {/* Decorative circles */}
                <div
                  className="absolute -top-12 -right-12 h-48 w-48 rounded-full opacity-10"
                  style={{ background: `radial-gradient(circle, ${member.gradientTo}, transparent 70%)` }}
                />
                <div
                  className="absolute -bottom-12 -left-12 h-48 w-48 rounded-full opacity-10"
                  style={{ background: `radial-gradient(circle, ${member.gradientFrom}, transparent 70%)` }}
                />

                {/* Monogram Avatar */}
                <div
                  className="relative h-24 w-24 rounded-3xl flex items-center justify-center text-white text-3xl font-black shadow-2xl group-hover:scale-105 transition-transform duration-500 mb-4 select-none"
                  style={{
                    background: `linear-gradient(135deg, ${member.gradientFrom}, ${member.gradientTo})`,
                    boxShadow: `0 12px 40px ${member.gradientFrom}40`,
                  }}
                >
                  {member.initials}
                </div>

                {/* Name & Role */}
                <div className="text-center px-6">
                  <h3 className="text-lg font-bold text-foreground tracking-tight">{member.name}</h3>
                  <div className="flex items-center justify-center gap-1.5 mt-1">
                    <span
                      className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold"
                      style={{
                        background: `${member.gradientFrom}15`,
                        color: member.gradientFrom,
                        border: `1px solid ${member.gradientFrom}25`,
                      }}
                    >
                      {member.tagIcon}
                      {member.tagLabel}
                    </span>
                    <span className="text-xs text-muted-foreground">{member.role}</span>
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div className="flex flex-col gap-6">
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                    {member.bio}
                  </p>

                  <div>
                    <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-3">
                      Core Expertise
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {member.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 rounded-xl bg-muted/65 border border-border/40 text-foreground text-xs font-medium transition-all duration-300 hover:scale-105 hover:bg-primary/5 hover:border-primary/25 cursor-default"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Socials */}
                <div className="flex items-center gap-4 mt-8 pt-5 border-t border-border/40">
                  {"github" in member.socials && member.socials.github && (
                    <a
                      href={member.socials.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-muted/40 hover:bg-primary/10 hover:text-primary border border-border/40 text-muted-foreground transition-all duration-300 active:scale-95"
                      aria-label="GitHub"
                    >
                      <Github className="h-4 w-4" />
                    </a>
                  )}
                  {member.socials.linkedin && (
                    <a
                      href={member.socials.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-muted/40 hover:bg-primary/10 hover:text-primary border border-border/40 text-muted-foreground transition-all duration-300 active:scale-95"
                      aria-label="LinkedIn"
                    >
                      <Linkedin className="h-4 w-4" />
                    </a>
                  )}
                  {member.socials.email && (
                    <a
                      href={member.socials.email}
                      className="p-2 rounded-lg bg-muted/40 hover:bg-primary/10 hover:text-primary border border-border/40 text-muted-foreground transition-all duration-300 active:scale-95"
                      aria-label="Email"
                    >
                      <Mail className="h-4 w-4" />
                    </a>
                  )}
                  <span className="ml-auto text-xs text-muted-foreground font-medium">Steady State Dev</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
