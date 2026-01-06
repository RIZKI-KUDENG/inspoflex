"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const problems = [
  {
    title: "Bingung mulai dari mana?",
    description:
      "Mau go digital tapi nggak tau harus mulai dari apa. Website? Sosmed? Sistem?",
  },
  {
    title: "Waktu habis buat admin?",
    description:
      "Nyatet orderan, stok, dan keuangan masih manual. Capek dan rawan salah.",
  },
  {
    title: "Takut mahal & ribet?",
    description:
      "Dengar kata teknologi langsung kebayang jutaan rupiah dan proses berbulan-bulan.",
  },
  {
    title: "Pernah dikecewain vendor?",
    description:
      "Udah bayar tapi hasilnya nggak sesuai, atau malah ditinggal kabur.",
  },
];

const CommonProblems = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="problem" ref={ref} className="py-32 md:py-48">
      <div className="container mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-20 md:mb-28"
        >
          <h2 className="text-display text-display-md">
            MASALAH<br />
            <span className="text-primary">UMUM</span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground max-w-xl">
            Familiar dengan ini? Tenang, kamu nggak sendirian.
            Ini masalah yang sering dialami bisnis lokal.
          </p>
        </motion.div>

        {/* Grid Problems */}
<div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
  {problems.map((item, index) => (
    <motion.div
      key={item.title}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: "easeOut",
      }}
      whileHover={{
        y: -8,
      }}
      className="group relative border-2 border-foreground p-8 md:p-10 cursor-pointer select-none overflow-hidden transition-shadow hover:shadow-[0_20px_60px_rgba(0,0,0,0.15)]"
    >
      {/* Accent Background */}
      <motion.div
        className="absolute inset-0 bg-primary/5 pointer-events-none"
        initial={{ opacity: 0, scale: 0.95 }}
        whileHover={{
          opacity: 1,
          scale: 1,
        }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      />

      {/* Number */}
      <span className="z-10 absolute top-6 right-6 text-sm font-mono text-muted-foreground">
        0{index + 1}
      </span>

      {/* Content */}
      <motion.h3
        className="relative z-10 text-display text-display-sm mb-4"
        whileHover={{ y: -2 }}
        transition={{ duration: 0.3 }}
      >
        {item.title}
      </motion.h3>

      <motion.p
        className="relative z-10 text-muted-foreground"
        whileHover={{ y: -1 }}
        transition={{ duration: 0.3, delay: 0.05 }}
      >
        {item.description}
      </motion.p>
    </motion.div>
  ))}
</div>

      </div>
    </section>
  );
};

export default CommonProblems;
