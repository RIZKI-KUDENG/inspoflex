"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const projects = [
  {
    id: 1,
    title: "QR ORDERING POS",
    category: "Sistem Restoran",
    year: "2025",
    color: "bg-primary",
  },
  {
    id: 2,
    title: "WEBSITE UMKM",
    category: "Website Bisnis",
    year: "2025",
    color: "bg-secondary",
  },
  {
    id: 3,
    title: "ADMIN DASHBOARD",
    category: "Web Application",
    year: "2025",
    color: "bg-muted",
  },
  {
    id: 4,
    title: "CREATIVE AGENCY SITE",
    category: "Brand Website",
    year: "2025",
    color: "bg-primary",
  },
];


const SelectedWork = () => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <section id="work" className="py-32 md:py-48 bg-card" ref={containerRef}>
      <div className="container mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-24 md:mb-32"
        >
          <h2 className="text-display text-display-md">
            DEMO &<br />
            <span className="text-outline">CONCEPT</span>
          </h2>
        </motion.div>

        {/* Projects */}
        <div className="space-y-2">
          {projects.map((project, index) => (
            <motion.a
              key={project.id}
              href="#"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              className="group block relative"
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div className="flex items-center justify-between py-8 md:py-12 border-b-2 border-border group-hover:border-primary transition-colors duration-300">
                <div className="flex items-center gap-6 md:gap-12">
                  <span className="text-sm text-muted-foreground font-mono hidden md:block">
                    0{project.id}
                  </span>
                  <h3 className="text-display text-display-sm md:text-display-md group-hover:translate-x-4 transition-transform duration-500">
                    {project.title}
                  </h3>
                </div>
                
                <div className="flex items-center gap-6 md:gap-12">
                  <span className="text-sm text-muted-foreground uppercase tracking-widest hidden md:block">
                    {project.category}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {project.year}
                  </span>
                  <motion.div
                    animate={{ rotate: hoveredId === project.id ? 45 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="w-8 h-8 flex items-center justify-center"
                  >
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="text-muted-foreground group-hover:text-primary transition-colors duration-300"
                    >
                      <path d="M7 17L17 7M17 7H7M17 7V17" />
                    </svg>
                  </motion.div>
                </div>
              </div>

              {/* Hover Background */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: hoveredId === project.id ? 1 : 0 }}
                transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
                className={`absolute inset-0 ${project.color} origin-left -z-10 opacity-20`}
              />
            </motion.a>
          ))}
        </div>

        {/* View All */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <a
            href="#"
            className="inline-flex items-center gap-3 text-lg uppercase tracking-widest hover:text-primary transition-colors duration-300 group"
          >
            <span>Lihat semua studi konsep</span>
            <span className="group-hover:translate-x-2 transition-transform duration-300">→</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default SelectedWork;