import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Steady State Dev | Premium Web Development & Automation Agency",
  description: "We design and build bespoke, high-performance websites, enterprise-grade admin dashboards, custom e-commerce systems, and digital automations. Handcrafted by Hussain Mehdi and Daud Asif.",
  keywords: [
    "premium web development agency",
    "custom nextjs development",
    "react developers",
    "admin dashboard developers",
    "ecommerce website creators",
    "digital automation agency",
    "custom software development",
    "Hussain Mehdi developer",
    "Daud Asif marketing"
  ],
  authors: [
    { name: "Muhammad Hussain Mehdi", url: "https://github.com/mhussainmehdi" },
    { name: "Daud Asif" }
  ],
  creator: "Steady State Dev",
  openGraph: {
    title: "Steady State Dev | Premium Web Development & Automation Agency",
    description: "We build bespoke, ultra-fast websites, dashboards, e-commerce, and workflow automation. Elevate your brand with premium custom software.",
    type: "website",
    locale: "en_US",
    siteName: "Steady State Dev"
  },
  twitter: {
    card: "summary_large_image",
    title: "Steady State Dev | Premium Web Development & Automation Agency",
    description: "We build bespoke, ultra-fast websites, dashboards, e-commerce, and workflow automation. Elevate your brand with premium custom software."
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  const storedTheme = localStorage.getItem('theme');
                  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
                  const theme = storedTheme || systemTheme;
                  if (theme === 'dark') {
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                  }
                } catch (e) {
                  console.error(e);
                }
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-full bg-background text-foreground transition-colors duration-300">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
