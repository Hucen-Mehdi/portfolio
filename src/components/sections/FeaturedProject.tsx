import { Check, TrendingUp, ExternalLink } from "lucide-react";
import Image from "next/image";

export default function FeaturedProject() {

  const features = [
    "Full-featured e-commerce shopping workflow",
    "Advanced metrics admin analytics dashboard",
    "Real-time inventory levels tracking",
    "Automated local order shipping logs",
    "Optimized payment checkout paths",
    "Fluid UI responsive layouts",
  ];

  const techTags = [
    "Next.js",
    "React",
    "TypeScript",
    "Node.js",
    "MongoDB",
    "Express",
    "Tailwind CSS",
  ];

  return (
    <section id="portfolio" className="relative py-24 bg-background border-b border-border/30 overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-12 right-0 w-[450px] h-[450px] bg-blue-500/5 dark:bg-blue-500/5 rounded-full blur-[110px] -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 text-left">
          <span className="text-primary font-bold text-xs uppercase tracking-widest mb-3 block">
            Case Study
          </span>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-foreground mb-4">
            Featured Enterprise Deployment
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground">
            A deep-dive review of our core e-commerce build delivering top conversions, live tracking, and scalable performance.
          </p>
        </div>

        {/* Project Layout Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Info Side (5 columns) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div>
              {/* Badge & Title */}
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl font-black tracking-tight text-foreground font-sans">
                  CosmoDecorPK
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-500 border border-emerald-500/15">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  Live Production
                </span>
              </div>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                A fully custom-built e-commerce platform with an advanced admin
                dashboard, dynamic inventory management, order management, customer
                management, analytics, and fully responsive design.
              </p>
            </div>

            {/* Metric widget */}
            <div className="p-5 rounded-2xl border border-border bg-muted/15 dark:bg-slate-900/10 backdrop-blur-md relative group hover:border-primary/20 transition-all duration-300">
              <div className="flex items-center gap-2 mb-2 text-xs font-bold text-muted-foreground uppercase tracking-widest">
                <TrendingUp className="h-4 w-4 text-emerald-500" /> Key Metric
              </div>
              <div className="text-2xl sm:text-3xl font-black text-foreground font-sans tracking-tight mb-1">
                PKR 1.5M – 1.6M
              </div>
              <p className="text-xs text-muted-foreground font-medium">
                Approximate revenue generated in first four months of launch.
              </p>
            </div>

            {/* Features Checklist */}
            <div className="flex flex-col gap-3">
              <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-widest">
                Platform Deliverables
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5">
                {features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2 text-sm text-foreground">
                    <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Tags */}
            <div>
              <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-3">
                Technologies Employed
              </h4>
              <div className="flex flex-wrap gap-2">
                {techTags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-lg bg-muted text-foreground text-xs font-semibold"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Showcase Side (7 columns) */}
          <div className="lg:col-span-7 w-full flex flex-col gap-6">
            {/* Image mock framework */}
            <div className="relative aspect-video w-full rounded-2xl border border-border/80 bg-background shadow-2xl overflow-hidden glass-panel">
              {/* Mock browser header */}
              <div className="flex items-center justify-between px-4 py-3 bg-muted/40 border-b border-border/30">
                <div className="flex items-center gap-1.5">
                  <div className="h-2.5 w-2.5 rounded-full bg-red-400" />
                  <div className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                  <div className="h-2.5 w-2.5 rounded-full bg-green-400" />
                </div>
                <div className="text-[10px] text-muted-foreground font-mono bg-background/50 px-4 py-0.5 rounded-md border border-border/10">
                  cosmodecor.pk
                </div>
                <div className="w-12" />
              </div>

              {/* Static image */}
              <div className="relative w-full h-[calc(100%-37px)] bg-muted/20">
                <Image
                  src="/cosmodecor-desktop.jpg"
                  alt="CosmoDecorPK — Live Desktop Homepage"
                  fill
                  sizes="(max-width: 1024px) 100vw, 800px"
                  className="object-cover object-center"
                  priority
                />
              </div>
            </div>
            {/* Caption */}
            <div className="text-center text-xs text-muted-foreground font-semibold flex items-center justify-center gap-1">
              <span>CosmoDecorPK — Live Desktop Homepage</span>
              <ExternalLink className="h-3 w-3 text-muted-foreground/60" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
