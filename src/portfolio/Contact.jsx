import React from "react";
import { motion } from "framer-motion";
import { Mail, Linkedin, Github, ArrowUpRight } from "lucide-react";

const links = [
  {
    label: "Email",
    value: "iterit.axcel@gmail.com",
    href: "iterit.axcel@gmail.com",
    icon: Mail,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/axcel-fiston",
    href: "https://www.linkedin.com/in/axcel-fiston-83827426a/",
    icon: Linkedin,
  },
  {
    label: "GitHub",
    value: "github.com/axcel-fiston",
    href: "https://github.com/Axcel-fiston",
    icon: Github,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-32 px-6 bg-gray-50/50">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-sm uppercase tracking-[0.3em] text-gray-400 mb-3">
            Get In Touch
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-black">
            Contact
          </h2>
          <p className="mt-6 text-gray-500 font-light max-w-lg mx-auto">
            Interested in working together? Feel free to reach out through any
            of the channels below.
          </p>
        </motion.div>

        <motion.div
          className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          {links.map((link) => {
            const Icon = link.icon;
            return (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group border border-gray-100 rounded-2xl p-6 text-center hover:border-gray-300 transition-all duration-500 hover:shadow-lg hover:shadow-gray-100/50"
              >
                <div className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center mx-auto mb-4 group-hover:border-black group-hover:bg-black transition-all duration-300">
                  <Icon className="w-4 h-4 text-gray-400 group-hover:text-white transition-colors duration-300" />
                </div>
                <p className="text-xs uppercase tracking-[0.2em] text-gray-400 mb-2">
                  {link.label}
                </p>
                <div className="flex items-center justify-center gap-1">
                  <p className="text-sm text-gray-700 font-medium truncate">
                    {link.value}
                  </p>
                  <ArrowUpRight className="w-3 h-3 text-gray-300 group-hover:text-black transition-colors duration-300 shrink-0" />
                </div>
              </a>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}