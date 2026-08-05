"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, MapPin, Sparkles, Send, CheckCircle2 } from "lucide-react";
import confetti from "canvas-confetti";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    business: "",
    email: "",
    phone: "",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    if (!formData.message.trim()) newErrors.message = "Message is required";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("submitting");

    // Real API call to the new Next.js endpoint
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Failed to send message");
      }

      setStatus("success");
      
      // Fire premium celebratory confetti
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
        colors: ["#2563EB", "#4F46E5", "#60A5FA", "#34D399"],
      });

      // Redirect to WhatsApp
      const whatsappText = `New Lead: ${formData.name}\nBusiness: ${formData.business || "N/A"}\nEmail: ${formData.email}\nPhone: ${formData.phone || "N/A"}\n\nProject Info: ${formData.message}`;
      window.open(`https://wa.me/923044402111?text=${encodeURIComponent(whatsappText)}`, "_blank");

      // Reset form
      setFormData({
        name: "",
        business: "",
        email: "",
        phone: "",
        message: "",
      });
    } catch (error) {
      console.error(error);
      setStatus("error");
      setErrors({ form: "Something went wrong. Please try again or email us directly." });
    }
  };

  return (
    <section id="contact" className="relative py-24 bg-background overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-blue-500/5 dark:bg-blue-500/10 rounded-full blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left info column (5 columns) */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-1.5 self-start px-3 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-semibold tracking-wide mb-6"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Let's Collaborate
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05 }}
              className="text-3xl sm:text-4xl font-black tracking-tight text-foreground mb-6 leading-tight"
            >
              Ready to Grow Your Business?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-8"
            >
              Book your free consultation session. We will analyze your operational bottlenecks, design layouts, and wireframe a custom digital roadmap for your company.
            </motion.p>

            {/* Direct Contact info cards */}
            <div className="flex flex-col gap-5">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 }}
                className="flex items-center gap-4 p-4 rounded-xl border border-border bg-card/25"
              >
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <Mail className="h-4.5 w-4.5" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-muted-foreground block">Email Us</span>
                  <a href="mailto:steadystatedev@gmail.com" className="text-sm font-semibold text-foreground hover:underline">
                    steadystatedev@gmail.com
                  </a>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="flex items-center gap-4 p-4 rounded-xl border border-border bg-card/25"
              >
                <div className="h-10 w-10 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-500 shrink-0">
                  <Phone className="h-4.5 w-4.5" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-muted-foreground block">Call or WhatsApp</span>
                  <a href="tel:+923044402111" className="text-sm font-semibold text-foreground hover:underline">
                    +92 304 4402111
                  </a>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.25 }}
                className="flex items-center gap-4 p-4 rounded-xl border border-border bg-card/25"
              >
                <div className="h-10 w-10 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-500 shrink-0">
                  <MapPin className="h-4.5 w-4.5" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-muted-foreground block">Location</span>
                  <span className="text-sm font-semibold text-foreground">
                    Lahore, Pakistan &bull; Remote Worldwide
                  </span>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Right form card (7 columns) */}
          <div className="lg:col-span-7 w-full max-w-xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="p-6 sm:p-8 rounded-3xl border border-border bg-card/35 backdrop-blur-md glass-panel shadow-2xl relative overflow-hidden"
            >
              {/* Top accent bar */}
              <div className="absolute top-0 inset-x-0 h-1 bg-linear-to-r from-primary via-indigo-500 to-primary-light" />

              <AnimatePresence mode="wait">
                {status === "success" ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    className="flex flex-col items-center justify-center text-center py-10"
                  >
                    <div className="h-16 w-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500 mb-6 animate-bounce">
                      <CheckCircle2 className="h-10 w-10" />
                    </div>
                    <h3 className="text-2xl font-black text-foreground mb-2">Message Sent!</h3>
                    <p className="text-sm text-muted-foreground max-w-sm leading-relaxed mb-6">
                      Thank you for reaching out. Hussain or Daud will review your details and contact you within 24 hours to schedule your consultation.
                    </p>
                    <button
                      onClick={() => setStatus("idle")}
                      className="px-6 py-2.5 rounded-xl border border-border text-sm font-bold hover:bg-muted transition-colors active:scale-95 cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-5"
                    noValidate
                  >
                    {errors.form && (
                      <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 text-sm font-semibold text-center mb-2">
                        {errors.form}
                      </div>
                    )}
                    <div className="flex flex-col sm:flex-row gap-4">
                      {/* Name */}
                      <div className="flex flex-col gap-1.5 flex-1">
                        <label htmlFor="name" className="text-xs font-bold text-foreground">
                          Name *
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          disabled={status === "submitting"}
                          placeholder="John Doe"
                          className={`w-full px-4 py-3 rounded-xl border bg-background/50 focus:outline-none focus:ring-2 transition-all duration-200 text-sm ${
                            errors.name
                              ? "border-red-500 focus:ring-red-500/20"
                              : "border-border focus:border-primary focus:ring-primary/10"
                          }`}
                        />
                        {errors.name && (
                          <span className="text-[10px] text-red-500 font-semibold">{errors.name}</span>
                        )}
                      </div>

                      {/* Business */}
                      <div className="flex flex-col gap-1.5 flex-1">
                        <label htmlFor="business" className="text-xs font-bold text-foreground">
                          Business / Company
                        </label>
                        <input
                          type="text"
                          id="business"
                          name="business"
                          value={formData.business}
                          onChange={handleChange}
                          disabled={status === "submitting"}
                          placeholder="Acme Corp"
                          className="w-full px-4 py-3 rounded-xl border border-border bg-background/50 focus:outline-none focus:ring-2 focus:border-primary focus:ring-primary/10 transition-all duration-200 text-sm"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4">
                      {/* Email */}
                      <div className="flex flex-col gap-1.5 flex-1">
                        <label htmlFor="email" className="text-xs font-bold text-foreground">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          disabled={status === "submitting"}
                          placeholder="john@example.com"
                          className={`w-full px-4 py-3 rounded-xl border bg-background/50 focus:outline-none focus:ring-2 transition-all duration-200 text-sm ${
                            errors.email
                              ? "border-red-500 focus:ring-red-500/20"
                              : "border-border focus:border-primary focus:ring-primary/10"
                          }`}
                        />
                        {errors.email && (
                          <span className="text-[10px] text-red-500 font-semibold">{errors.email}</span>
                        )}
                      </div>

                      {/* Phone */}
                      <div className="flex flex-col gap-1.5 flex-1">
                        <label htmlFor="phone" className="text-xs font-bold text-foreground">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          disabled={status === "submitting"}
                          placeholder="+92 304 4402111"
                          className="w-full px-4 py-3 rounded-xl border border-border bg-background/50 focus:outline-none focus:ring-2 focus:border-primary focus:ring-primary/10 transition-all duration-200 text-sm"
                        />
                      </div>
                    </div>

                    {/* Message */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="message" className="text-xs font-bold text-foreground">
                        Project Description *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        disabled={status === "submitting"}
                        rows={4}
                        placeholder="Tell us about your project requirements, goals, and targets..."
                        className={`w-full px-4 py-3 rounded-xl border bg-background/50 focus:outline-none focus:ring-2 transition-all duration-200 text-sm resize-none ${
                          errors.message
                            ? "border-red-500 focus:ring-red-500/20"
                            : "border-border focus:border-primary focus:ring-primary/10"
                        }`}
                      />
                      {errors.message && (
                        <span className="text-[10px] text-red-500 font-semibold">{errors.message}</span>
                      )}
                    </div>

                    {/* CTA Button */}
                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="group flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-primary text-white text-sm font-semibold hover:bg-primary-hover transition-all duration-300 shadow-lg shadow-primary/10 active:scale-98 disabled:opacity-75 disabled:cursor-not-allowed cursor-pointer mt-2"
                    >
                      {status === "submitting" ? (
                        <>
                          <svg className="animate-spin -ml-1 mr-2 h-4.5 w-4.5 text-white" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          Submitting Details...
                        </>
                      ) : (
                        <>
                          Let's Build Your Business
                          <Send className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                        </>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
