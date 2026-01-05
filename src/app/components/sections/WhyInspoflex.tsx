"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const reasons = [
  {
    title: "Young & Hungry",
    description: "We're a team of young developers who eat, sleep, and breathe code. No bureaucracy, just pure execution.",
  },
  {
    title: "Design-First",
    description: "Every pixel matters. We craft experiences that look stunning and work flawlessly.",
  },
  {
    title: "Modern Stack",
    description: "Built with the latest tech. React, Next.js, TypeScript — we use what works best, not what's trendy.",
  },
  {
    title: "Fast Delivery",
    description: "From concept to launch in weeks, not months. We move fast without breaking things.",
  },
];

const WhyInspoflex = () => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-32 md:py-48" ref={containerRef}>
      <div className="container mx-auto">
        <div className="grid md:grid-cols-2 gap-16 md:gap-24">
          {/* Left Column - Header */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="sticky top-32"
            >
              <h2 className="text-display text-display-md mb-8">
                WHY<br />
                <span className="text-primary">INSPOFLEX</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                We're not your typical agency. We're a tight-knit crew of developers and designers who genuinely love what we do.
              </p>
              <div className="flex gap-8 text-sm uppercase tracking-widest text-muted-foreground">
                <div>
                  <span className="block text-4xl font-display font-bold text-foreground mb-2">50+</span>
                  Projects
                </div>
                <div>
                  <span className="block text-4xl font-display font-bold text-foreground mb-2">100%</span>
                  Satisfaction
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column - Reasons */}
          <div className="space-y-12">
            {reasons.map((reason, index) => (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                className="group"
              >
                <div className="brutal-card p-8 md:p-10">
                  <span className="text-sm text-primary font-mono mb-4 block">
                    0{index + 1}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-display font-bold mb-4 group-hover:text-primary transition-colors duration-300">
                    {reason.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyInspoflex;