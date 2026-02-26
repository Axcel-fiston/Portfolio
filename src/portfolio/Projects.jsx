import React from "react";
import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard";

const projects = [
  {
    title: "Restaurant Inventory Management System",
    description:
      "Full-stack inventory management system built to help restaurants efficiently monitor stock levels, reduce waste, and manage ingredient availability in real time. The application features secure authentication, role-based access control, and a structured REST API architecture.",
    features: [
      "Role-based authentication using JWT",
      "Secure login and protected API routes",
      "Full CRUD operations for inventory items",
      "Real-time stock quantity tracking",
      "Low-stock alert system",
      "RESTful API built with layered architecture",
      "PostgreSQL relational database integration",
    ],
    technologies: ["React", "Java", "Spring Boot", "Spring Security", "PostgreSQL", "JWT", "Git"],
    github: "#",
    demo: "#",
  },
  {
    title: "GDPR Data Removal Platform",
    description:
      "Full-stack web platform designed to help users securely submit and track personal data removal requests in alignment with GDPR principles. The system emphasizes authentication security, protected user access, and structured backend processing.",
    features: [
      "Secure user registration with BCrypt password hashing",
      "JWT-based authentication and protected API endpoints",
      "Role-based access control",
      "Authenticated user dashboard",
      "Structured data removal request submission system",
      "Backend validation and exception handling",
      "Persistent request status tracking in PostgreSQL database",
    ],
    technologies: ["React", "Java", "Spring Boot", "Spring Security", "PostgreSQL", "JWT", "Git"],
    github: "#",
    demo: "#",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-32 px-6 bg-gray-50/50">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-sm uppercase tracking-[0.3em] text-gray-400 mb-3">
            Selected Work
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-black">
            Projects
          </h2>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}