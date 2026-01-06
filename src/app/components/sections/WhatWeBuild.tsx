"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const services = [
  {
    number: "01",
    title: "Website Bisnis",
    description:
      "Website profesional untuk memperkenalkan bisnis kamu, meningkatkan kepercayaan, dan memudahkan pelanggan menghubungi kamu.",
  },
  {
    number: "02",
    title: "Sistem Operasional Sederhana",
    description:
      "Pencatatan order, laporan, atau sistem internal sederhana supaya bisnis lebih rapi dan nggak ribet.",
  },
  {
    number: "03",
    title: "Digitalisasi Proses Manual",
    description:
      "Ubah proses manual seperti catat di buku atau WhatsApp jadi sistem digital yang lebih cepat dan aman.",
  },
  {
    number: "04",
    title: "Solusi Custom untuk UMKM",
    description:
      "Setiap bisnis itu beda. Kami bantu carikan solusi digital yang sesuai kebutuhan dan budget kamu.",
  },
];

const WhatWeBuild = () => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section id="service" className="py-32 md:py-48" ref={containerRef}>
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
              APA YANG<br />
              <span className="text-primary">KAMI BANTU</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-md">
              Fokus kami sederhana: membantu bisnis lokal bekerja lebih rapi,
              efisien, dan siap berkembang secara digital.
            </p>
          </motion.div>
        </div>

        {/* Services List */}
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
