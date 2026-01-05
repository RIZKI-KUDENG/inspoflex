"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";

const CTA = () => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="py-32 md:py-48 bg-primary" ref={containerRef}>
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h2 className="text-display text-display-lg md:text-display-lg text-primary-foreground mb-8">
            LET'S BUILD<br />
            SOMETHING<br />
            <span className="text-background">GREAT</span>
          </h2>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-xl text-primary-foreground/80 max-w-lg mx-auto mb-12"
          >
            Ready to turn your idea into reality? Let's talk.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button
              variant="brutal"
              size="xl"
              className="border-primary-foreground bg-primary text-primary-foreground hover:bg-primary-foreground hover:text-primary"
            >
              Start a Project
            </Button>
            <a
              href="mailto:hello@inspoflex.com"
              className="text-primary-foreground text-lg uppercase tracking-widest hover:underline"
            >
              hello@inspoflex.com
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Marquee */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.7 }}
        className="mt-32 overflow-hidden border-t-2 border-b-2 border-primary-foreground/20 py-6"
      >
        <div className="marquee">
          {[...Array(4)].map((_, i) => (
            <span
              key={i}
              className="text-display text-6xl md:text-8xl text-primary-foreground/10 mx-8 whitespace-nowrap"
            >
              INSPOFLEX • DIGITAL PRODUCTS • WEB APPS • CREATIVE TECH •{" "}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default CTA;