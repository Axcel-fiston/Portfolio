import React from "react";
import Navbar from "@/portfolio/Navbar";
import Hero from "@/portfolio/Hero";
import TechStack from "@/portfolio/TechStack";
import Projects from "@/portfolio/Projects";
import About from "@/portfolio/About";
import Contact from "@/portfolio/Contact";
import Footer from "@/portfolio/Footer";

export default function Home() {
  return (
    <div className="bg-white text-black antialiased selection:bg-black selection:text-white">
      <Navbar />
      <Hero />
      <TechStack />
      <Projects />
      <About />
      <Contact />
      <Footer />
    </div>
  );
}
