"use client";

import { motion } from "framer-motion";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 border-t-2 border-border">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          {/* Logo & Copyright */}
          <div>
            <span className="text-2xl font-display font-extrabold tracking-tighter mb-4 block">
              INSPOFLEX
            </span>
            <p className="text-sm text-muted-foreground">
              © {currentYear} All rights reserved.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-wrap gap-8 text-sm uppercase tracking-widest">
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors duration-300">
              Instagram
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors duration-300">
              Twitter
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors duration-300">
              LinkedIn
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors duration-300">
              GitHub
            </a>
          </div>

          {/* Back to Top */}
          <motion.button
            whileHover={{ y: -4 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="text-sm uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors duration-300 flex items-center gap-2"
          >
            <span>Back to top</span>
            <span>↑</span>
          </motion.button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;