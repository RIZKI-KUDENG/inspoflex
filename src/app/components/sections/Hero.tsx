"use client";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section className="min-h-screen flex flex-col justify-between pt-24 pb-8">
      <div className="container mx-auto flex-1 flex flex-col justify-center">
        {/* Main Headline */}
        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1, ease: [0.76, 0, 0.24, 1], delay: 0.2 }}
            className="text-display text-display-lg"
          >
            BIKIN BISNIS
          </motion.h1>
        </div>
        
        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1, ease: [0.76, 0, 0.24, 1], delay: 0.3 }}
            className="text-display text-display-lg text-outline"
          >
            KAMU JADI 
          </motion.h1>
        </div>
        
        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1, ease: [0.76, 0, 0.24, 1], delay: 0.4 }}
            className="text-display text-display-lg text-primary"
          >
            DIGITAL
          </motion.h1>
        </div>

        {/* Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-12 md:mt-16 flex flex-col md:flex-row md:items-end md:justify-between gap-8"
        >
          <p className="text-lg md:text-xl text-muted-foreground max-w-md leading-relaxed">
Nggak perlu pusing soal teknologi. Kami bantu bisnis kamu punya website, sistem, dan tools yang bikin kerjaan lebih gampang.
          </p>
          
          <Button variant="brutal" size="lg">
            Mulai Sekarang
          </Button>
        </motion.div>
      </div>

      {/* Bottom Info */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.2 }}
        className="container mx-auto"
      >
        <div className="border-t-2 border-foreground pt-6 flex flex-col md:flex-row justify-between gap-4">
          <div className="flex gap-8 text-sm uppercase tracking-widest text-muted-foreground">
            <span>Based in Sukabumi</span>
            <span>Est. 2025</span>
          </div>
          <div className="text-sm uppercase tracking-widest text-muted-foreground">
            Scroll to explore
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;