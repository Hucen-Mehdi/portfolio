import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import Trust from "@/components/sections/Trust";
import About from "@/components/sections/About";
import Team from "@/components/sections/Team";
import Services from "@/components/sections/Services";
import FeaturedProject from "@/components/sections/FeaturedProject";
import TechStack from "@/components/sections/TechStack";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Process from "@/components/sections/Process";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <Trust />
        <About />
        <Team />
        <Services />
        <FeaturedProject />
        <TechStack />
        <WhyChooseUs />
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
