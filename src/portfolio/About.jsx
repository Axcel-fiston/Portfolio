import React from "react";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-sm uppercase tracking-[0.3em] text-gray-400 mb-3">
            Background
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-black">
            About Me
          </h2>
        </motion.div>

        <motion.div
          className="mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <div className="border border-gray-100 rounded-2xl p-8 sm:p-10">
            <p className="text-gray-500 text-base sm:text-lg leading-relaxed font-light">
              I'm a full-stack developer based in Poland with a strong focus on
              backend development. I specialize in building secure, scalable web
              applications using Spring Boot and React. My work revolves around
              designing clean RESTful APIs, implementing robust authentication
              systems, and creating intuitive user interfaces.
            </p>
            <p className="text-gray-500 text-base sm:text-lg leading-relaxed font-light mt-6">
              I'm passionate about writing maintainable code and following best
              practices in software architecture. Currently open to backend or
              full-stack developer roles where I can contribute to meaningful
              projects and continue growing as an engineer.
            </p>

            <div className="mt-8 flex items-center gap-2 text-sm text-gray-400">
              <MapPin className="w-4 h-4" />
              <span>Poland</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}