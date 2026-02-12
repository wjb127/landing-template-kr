"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { BRAND_CONFIG } from "@/lib/constants";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut" as const,
    },
  },
};

export default function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="process" className="py-16 md:py-24 bg-white">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: "easeOut" as const }}
          className="text-center mb-12 md:mb-16"
        >
          <span className="section-badge">진행 절차</span>
          <h2 className="section-title mt-4">간편한 상담 절차</h2>
          <p className="section-desc mt-4 max-w-2xl mx-auto">
            복잡한 절차 없이 간단하게 상담 받으실 수 있습니다.
          </p>
        </motion.div>

        {/* Timeline */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="max-w-2xl mx-auto"
        >
          {BRAND_CONFIG.process.map((step, index) => (
            <motion.div
              key={step.id}
              variants={itemVariants}
              className="relative flex gap-6 pb-12 last:pb-0"
            >
              {/* Timeline Line */}
              {index < BRAND_CONFIG.process.length - 1 && (
                <div
                  className="absolute left-6 top-14 w-0.5 h-full -translate-x-1/2"
                  style={{ background: "#E2E8F0" }}
                />
              )}

              {/* Step Number */}
              <div
                className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-sm"
                style={{ background: "var(--primary)" }}
              >
                {step.id}
              </div>

              {/* Content */}
              <div className="pt-1">
                <h3
                  className="text-lg md:text-xl font-bold mb-2"
                  style={{ color: "var(--text-dark)" }}
                >
                  {step.title}
                </h3>
                <p
                  className="text-sm md:text-base leading-relaxed"
                  style={{ color: "var(--text-body)" }}
                >
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
