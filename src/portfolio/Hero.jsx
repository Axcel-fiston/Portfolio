import React from "react";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

export default function Hero() {
  const scrollTo = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center px-6 relative"
    >
      <div className="max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <p className="text-sm uppercase tracking-[0.3em] text-gray-400 mb-6">
            Full-Stack Developer
          </p>

          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-black leading-[1.1]">
            Axcel Fiston
          </h1>

          <p className="mt-4 text-lg sm:text-xl text-gray-400 font-light">
            React & Spring Boot
          </p>

          <p className="mt-8 text-base sm:text-lg text-gray-500 leading-relaxed max-w-2xl mx-auto font-light">
            Full-stack developer specializing in building secure backend systems
            with Spring Boot and modern frontend applications with React. Focused
            on scalable APIs, authentication, and clean UI architecture.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => scrollTo("#projects")}
              className="px-8 py-3.5 bg-black text-white text-sm tracking-wide rounded-full hover:bg-gray-800 transition-all duration-300 hover:shadow-lg hover:shadow-black/10"
            >
              View Projects
            </button>
            <button
              onClick={() => scrollTo("#contact")}
              className="px-8 py-3.5 border border-gray-200 text-black text-sm tracking-wide rounded-full hover:border-black transition-all duration-300"
            >
              Contact Me
            </button>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <ArrowDown className="w-5 h-5 text-gray-300" />
      </motion.div>
    </section>
  );
}