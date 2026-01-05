"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuItems = [
    { label: "Work", href: "#work" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 mix-blend-difference">
        <div className="container mx-auto py-6">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="/" className="text-foreground">
              <span className="text-2xl font-display font-extrabold tracking-tighter">
                INSPOFLEX
              </span>
            </a>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-12">
              {menuItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-sm font-medium uppercase tracking-widest text-foreground hover:text-primary transition-colors duration-300 strike-through"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="relative z-50 flex flex-col gap-1.5 p-2"
              aria-label="Toggle menu"
            >
              <motion.span
                animate={isMenuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                className="block w-8 h-0.5 bg-foreground origin-center"
              />
              <motion.span
                animate={isMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                className="block w-8 h-0.5 bg-foreground"
              />
              <motion.span
                animate={isMenuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                className="block w-8 h-0.5 bg-foreground origin-center"
              />
            </button>
          </div>
        </div>
      </header>

      {/* Full Screen Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ clipPath: "circle(0% at calc(100% - 40px) 40px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 40px) 40px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 40px) 40px)" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 bg-primary"
          >
            <div className="container h-full flex flex-col justify-center">
              <nav className="space-y-4">
                {menuItems.map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
                  >
                    <a
                      href={item.href}
                      onClick={() => setIsMenuOpen(false)}
                      className="block text-display text-display-lg text-primary-foreground hover:translate-x-4 transition-transform duration-300"
                    >
                      {item.label}
                    </a>
                  </motion.div>
                ))}
              </nav>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ delay: 0.6 }}
                className="absolute bottom-12 left-6 right-6"
              >
                <div className="flex justify-between items-end text-primary-foreground">
                  <div>
                    <p className="text-sm uppercase tracking-widest mb-2">Get in touch</p>
                    <a href="mailto:hello@inspoflex.com" className="text-xl font-medium hover:underline">
                      hello@inspoflex.com
                    </a>
                  </div>
                  <div className="flex gap-6 text-sm uppercase tracking-widest">
                    <a href="#" className="hover:underline">Instagram</a>
                    <a href="#" className="hover:underline">Twitter</a>
                    <a href="#" className="hover:underline">LinkedIn</a>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;