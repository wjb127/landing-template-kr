"use client";

import { motion } from "framer-motion";
import { Phone, MessageCircle } from "lucide-react";
import { BRAND_CONFIG } from "@/lib/constants";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.15,
      duration: 0.6,
      ease: "easeOut" as const,
    },
  }),
};

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center pt-20 md:pt-0"
      style={{
        background:
          "linear-gradient(135deg, #0F172A 0%, #1E293B 50%, #0F172A 100%)",
      }}
    >
      {/* Background Pattern */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="container-custom relative z-10 py-16 md:py-24">
        <div className="max-w-3xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            custom={0}
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
          >
            <span className="section-badge">{BRAND_CONFIG.hero.badge}</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            custom={1}
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="mt-6 md:mt-8 text-3xl md:text-5xl lg:text-6xl font-bold text-white leading-tight"
          >
            {BRAND_CONFIG.hero.headline.split("\n").map((line, i) => (
              <span key={i}>
                {i > 0 && <br />}
                {line}
              </span>
            ))}
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            custom={2}
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="mt-4 md:mt-6 text-base md:text-lg leading-relaxed"
            style={{ color: "#94A3B8" }}
          >
            {BRAND_CONFIG.hero.subheadline}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            custom={3}
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="mt-8 md:mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href={`tel:${BRAND_CONFIG.contact.phone}`}
              className="btn-primary w-full sm:w-auto"
            >
              <Phone size={20} />
              전화 상담 {BRAND_CONFIG.contact.phone}
            </a>
            <a
              href={`https://pf.kakao.com/${BRAND_CONFIG.contact.kakao}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-kakao w-full sm:w-auto"
            >
              <MessageCircle size={20} />
              카카오톡 상담
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            custom={4}
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="mt-12 md:mt-16 grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {BRAND_CONFIG.socialProof.stats.map((stat, index) => (
              <div
                key={index}
                className="p-4 md:p-6 rounded-2xl text-center"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
              >
                <div
                  className="text-xl md:text-2xl font-bold"
                  style={{ color: "var(--primary-light)" }}
                >
                  {stat.value}
                </div>
                <div
                  className="mt-1 text-xs md:text-sm"
                  style={{ color: "#94A3B8" }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
