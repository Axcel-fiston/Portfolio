import React from "react";
import { motion } from "framer-motion";

const categories = [
  {
    title: "Frontend",
    items: ["React", "JavaScript", "HTML", "CSS"],
  },
  {
    title: "Backend",
    items: ["Java", "Spring Boot", "Spring Security", "JWT"],
  },
  {
    title: "Database",
    items: ["PostgreSQL"],
  },
  {
    title: "Tools",
    items: ["Git", "GitHub", "Postman"],
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function TechStack() {
  return (
    <section id="stack" className="py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-sm uppercase tracking-[0.3em] text-gray-400 mb-3">
            Technologies
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-black">
            Tech Stack
          </h2>
        </motion.div>

        <motion.div
          className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {categories.map((cat) => (
            <motion.div
              key={cat.title}
              variants={itemVariants}
              className="group"
            >
              <div className="border border-gray-100 rounded-2xl p-6 h-full hover:border-gray-300 transition-all duration-500 hover:shadow-lg hover:shadow-gray-100/50">
                <h3 className="text-xs uppercase tracking-[0.2em] text-gray-400 mb-5 group-hover:text-black transition-colors duration-300">
                  {cat.title}
                </h3>
                <div className="space-y-3">
                  {cat.items.map((item) => (
                    <div
                      key={item}
                      className="text-sm text-gray-700 font-medium flex items-center gap-2"
                    >
                      <span className="w-1 h-1 rounded-full bg-gray-300 group-hover:bg-black transition-colors duration-300" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}