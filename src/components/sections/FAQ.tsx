"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { BRAND_CONFIG } from "@/lib/constants";

function FAQItem({
  question,
  answer,
  isOpen,
  onClick,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
}) {
  return (
    <div
      className="border rounded-xl overflow-hidden transition-colors"
      style={{
        borderColor: isOpen ? "var(--primary)" : "#E2E8F0",
        background: isOpen ? "#F8FAFF" : "white",
      }}
    >
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between p-5 md:p-6 text-left"
      >
        <span
          className="text-sm md:text-base font-semibold pr-4"
          style={{ color: "var(--text-dark)" }}
        >
          {question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2, ease: "easeOut" as const }}
          className="flex-shrink-0"
        >
          <ChevronDown
            size={20}
            style={{ color: isOpen ? "var(--primary)" : "var(--text-muted)" }}
          />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" as const }}
          >
            <div
              className="px-5 md:px-6 pb-5 md:pb-6 text-sm md:text-base leading-relaxed"
              style={{ color: "var(--text-body)" }}
            >
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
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
          <span className="section-badge">자주 묻는 질문</span>
          <h2 className="section-title mt-4">FAQ</h2>
          <p className="section-desc mt-4 max-w-2xl mx-auto">
            고객님들이 자주 문의하시는 내용을 정리했습니다.
          </p>
        </motion.div>

        {/* FAQ Items */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{
            duration: 0.5,
            delay: 0.2,
            ease: "easeOut" as const,
          }}
          className="max-w-2xl mx-auto flex flex-col gap-3"
        >
          {BRAND_CONFIG.faq.map((item, index) => (
            <FAQItem
              key={index}
              question={item.question}
              answer={item.answer}
              isOpen={openIndex === index}
              onClick={() =>
                setOpenIndex(openIndex === index ? null : index)
              }
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
