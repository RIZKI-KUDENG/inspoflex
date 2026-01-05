"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const services = [
  {
    number: "01",
    title: "Web Applications",
    description: "Full-stack web apps built with modern frameworks. Fast, scalable, beautiful.",
  },
  {
    number: "02",
    title: "Brand Websites",
    description: "High-impact websites that capture attention and convert visitors into customers.",
  },
  {
    number: "03",
    title: "Digital Products",
    description: "From MVP to scale. We build products that users love and businesses need.",
  },
  {
    number: "04",
    title: "Creative Tech",
    description: "Experimental projects at the intersection of design and technology.",
  },
];

const WhatWeBuild = () => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section className="py-32 md:py-48" ref={containerRef}>
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="mb-24 md:mb-32">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="flex flex-col md:flex-row md:items-end md:justify-between gap-8"
          >
            <h2 className="text-display text-display-md">
              WHAT WE<br />
              <span className="text-primary">BUILD</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-md">
              We focus on what we're best at — creating digital products that make an impact.
            </p>
          </motion.div>
        </div>

        {/* Services Grid */}
        <div className="space-y-0">
          {services.map((service, index) => (
            <motion.div
              key={service.number}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group border-t-2 border-foreground py-8 md:py-12 cursor-pointer"
            >
              <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-12">
                <span className="text-sm text-muted-foreground font-mono">
                  {service.number}
                </span>
                <h3 className="text-display text-display-sm md:text-display-md flex-1 group-hover:text-primary transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-muted-foreground md:max-w-sm md:text-right group-hover:text-foreground transition-colors duration-300">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
          <div className="border-t-2 border-foreground" />
        </div>
      </div>
    </section>
  );
};

export default WhatWeBuild;