"use client";

import Link from "next/link";
import Image from "next/image";
import { Github, Linkedin, Mail, Phone, ArrowUpRight, Globe } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "Services", href: "#services" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
  ];

  const services = [
    { name: "Business Websites", href: "#services" },
    { name: "E-Commerce Stores", href: "#services" },
    { name: "Admin Dashboards", href: "#services" },
    { name: "Business Automation", href: "#services" },
  ];

  return (
    <footer className="w-full bg-background border-t border-border/40 py-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 items-start">
        
        {/* Column 1: Logo & copyright (4/12 cols) */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          <Link href="#home" className="flex items-center gap-2.5 group self-start">
            <Image
              src="/logo.jpg"
              alt="Steady State Dev Logo"
              width={32}
              height={32}
              className="rounded-xl shadow-md shadow-primary/20"
            />
            <span className="font-sans font-bold text-lg tracking-tight text-foreground">
              Steady State<span className="text-primary"> Dev</span>
            </span>
          </Link>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-sm leading-relaxed">
            A premium digital agency engineering bespoke, high-performance web solutions, e-commerce applications, and business automations that accelerate enterprise growth.
          </p>
          <p className="text-xs text-muted-foreground mt-4 font-medium">
            &copy; {currentYear} Steady State Dev. All rights reserved.
          </p>
        </div>

        {/* Column 2: Quick Links (2/12 cols) */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <h4 className="text-xs font-black text-foreground uppercase tracking-widest">
            Quick Links
          </h4>
          <nav className="flex flex-col gap-2.5">
            {quickLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-xs sm:text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>

        {/* Column 3: Services (3/12 cols) */}
        <div className="lg:col-span-3 flex flex-col gap-4">
          <h4 className="text-xs font-black text-foreground uppercase tracking-widest">
            Our Services
          </h4>
          <nav className="flex flex-col gap-2.5">
            {services.map((svc) => (
              <Link
                key={svc.name}
                href={svc.href}
                className="text-xs sm:text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
              >
                {svc.name}
              </Link>
            ))}
          </nav>
        </div>

        {/* Column 4: Contact & Socials (3/12 cols) */}
        <div className="lg:col-span-3 flex flex-col gap-4">
          <h4 className="text-xs font-black text-foreground uppercase tracking-widest">
            Contact Us
          </h4>
          <div className="flex flex-col gap-3">
            <a
              href="mailto:hello@steadystatedev.com"
              className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
            >
              <Mail className="h-4 w-4 shrink-0 text-primary" />
              <span>hello@steadystatedev.com</span>
            </a>
            <a
              href="tel:+923044402111"
              className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
            >
              <Phone className="h-4 w-4 shrink-0 text-indigo-500" />
              <span>+92 304 4402111</span>
            </a>
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-3 mt-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg border border-border/80 bg-muted/40 hover:bg-primary/10 hover:text-primary transition-all duration-300 text-muted-foreground"
              aria-label="GitHub"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg border border-border/80 bg-muted/40 hover:bg-primary/10 hover:text-primary transition-all duration-300 text-muted-foreground"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg border border-border/80 bg-muted/40 hover:bg-primary/10 hover:text-primary transition-all duration-300 text-muted-foreground"
              aria-label="Twitter"
            >
              <Globe className="h-4 w-4" />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
