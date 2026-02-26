import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

export default function ProjectCard({ project, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
    >
      <div className="border border-gray-100 rounded-2xl p-8 sm:p-10 hover:border-gray-300 transition-all duration-500 hover:shadow-xl hover:shadow-gray-100/50 group">
        {/* Number + Title */}
        <div className="flex items-start gap-4 mb-6">
          <span className="text-5xl font-bold text-gray-100 group-hover:text-gray-200 transition-colors duration-500 leading-none select-none">
            {String(index + 1).padStart(2, "0")}
          </span>
          <div>
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-black leading-tight">
              {project.title}
            </h3>
          </div>
        </div>

        <p className="text-gray-500 text-sm leading-relaxed mb-6 font-light">
          {project.description}
        </p>

        {/* Features */}
        <div className="mb-8">
          <p className="text-xs uppercase tracking-[0.2em] text-gray-400 mb-3">
            Key Features
          </p>
          <ul className="space-y-2">
            {project.features.map((feature, i) => (
              <li
                key={i}
                className="text-sm text-gray-600 flex items-start gap-2"
              >
                <span className="w-1 h-1 rounded-full bg-gray-300 mt-2 shrink-0" />
                {feature}
              </li>
            ))}
          </ul>
        </div>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2 mb-8">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="text-xs px-3 py-1.5 rounded-full border border-gray-200 text-gray-500 group-hover:border-gray-300 transition-colors duration-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <a
            href={project.github || "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 bg-black text-white text-xs tracking-wide rounded-full hover:bg-gray-800 transition-all duration-300"
          >
            <Github className="w-3.5 h-3.5" />
            GitHub
          </a>
          <a
            href={project.demo || "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 border border-gray-200 text-black text-xs tracking-wide rounded-full hover:border-black transition-all duration-300"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            Live Demo
          </a>
        </div>
      </div>
    </motion.div>
  );
}