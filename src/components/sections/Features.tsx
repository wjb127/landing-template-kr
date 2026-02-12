"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Shield, Clock, Monitor, Scale, type LucideProps } from "lucide-react";
import { BRAND_CONFIG } from "@/lib/constants";

const iconMap: Record<string, React.ComponentType<LucideProps>> = {
  Shield,
  Clock,
  Monitor,
  Scale,
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut" as const,
    },
  },
};

export default function Features() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="features"
      className="py-16 md:py-24"
      style={{ background: "var(--bg-light)" }}
    >
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: "easeOut" as const }}
          className="text-center mb-12 md:mb-16"
        >
          <span className="section-badge">왜 선택해야 할까요?</span>
          <h2 className="section-title mt-4">
            {BRAND_CONFIG.name}만의 차별화된 서비스
          </h2>
          <p className="section-desc mt-4 max-w-2xl mx-auto">
            고객 만족을 최우선으로 생각하며, 최고의 결과를 약속합니다.
          </p>
        </motion.div>

        {/* Feature Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {BRAND_CONFIG.features.map((feature, index) => {
            const IconComponent = iconMap[feature.icon] || Shield;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="card-elevated p-6 md:p-8"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: "#EFF6FF" }}
                >
                  <IconComponent
                    size={24}
                    color="var(--primary)"
                  />
                </div>
                <h3
                  className="text-lg md:text-xl font-bold mb-2"
                  style={{ color: "var(--text-dark)" }}
                >
                  {feature.title}
                </h3>
                <p className="text-sm md:text-base leading-relaxed" style={{ color: "var(--text-body)" }}>
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
