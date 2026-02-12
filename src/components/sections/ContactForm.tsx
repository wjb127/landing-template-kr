"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Send, CheckCircle, AlertCircle } from "lucide-react";

const contactSchema = z.object({
  name: z.string().min(2, "이름을 2자 이상 입력해주세요"),
  phone: z
    .string()
    .min(10, "올바른 전화번호를 입력해주세요")
    .regex(/^[0-9-]+$/, "숫자와 하이픈만 입력 가능합니다"),
  message: z.string().optional(),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function ContactForm() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setSubmitStatus("loading");
    try {
      const response = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error("제출 실패");

      setSubmitStatus("success");
      reset();
      setTimeout(() => setSubmitStatus("idle"), 5000);
    } catch {
      setSubmitStatus("error");
      setTimeout(() => setSubmitStatus("idle"), 5000);
    }
  };

  return (
    <section id="contact" className="py-16 md:py-24 bg-white">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: "easeOut" as const }}
          className="text-center mb-12 md:mb-16"
        >
          <span className="section-badge">무료 상담</span>
          <h2 className="section-title mt-4">상담 신청하기</h2>
          <p className="section-desc mt-4 max-w-2xl mx-auto">
            아래 양식을 작성해주시면 빠른 시간 내에 연락드리겠습니다.
          </p>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{
            duration: 0.5,
            delay: 0.2,
            ease: "easeOut" as const,
          }}
          className="max-w-lg mx-auto"
        >
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="card-elevated p-6 md:p-8 flex flex-col gap-5"
          >
            {/* Name */}
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-semibold mb-2"
                style={{ color: "var(--text-dark)" }}
              >
                이름 <span style={{ color: "var(--accent)" }}>*</span>
              </label>
              <input
                id="name"
                type="text"
                placeholder="홍길동"
                {...register("name")}
                className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-colors"
                style={{
                  border: errors.name
                    ? "1px solid var(--accent)"
                    : "1px solid #E2E8F0",
                  color: "var(--text-dark)",
                }}
              />
              {errors.name && (
                <p
                  className="mt-1 text-xs"
                  style={{ color: "var(--accent)" }}
                >
                  {errors.name.message}
                </p>
              )}
            </div>

            {/* Phone */}
            <div>
              <label
                htmlFor="phone"
                className="block text-sm font-semibold mb-2"
                style={{ color: "var(--text-dark)" }}
              >
                전화번호 <span style={{ color: "var(--accent)" }}>*</span>
              </label>
              <input
                id="phone"
                type="tel"
                placeholder="010-0000-0000"
                {...register("phone")}
                className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-colors"
                style={{
                  border: errors.phone
                    ? "1px solid var(--accent)"
                    : "1px solid #E2E8F0",
                  color: "var(--text-dark)",
                }}
              />
              {errors.phone && (
                <p
                  className="mt-1 text-xs"
                  style={{ color: "var(--accent)" }}
                >
                  {errors.phone.message}
                </p>
              )}
            </div>

            {/* Message */}
            <div>
              <label
                htmlFor="message"
                className="block text-sm font-semibold mb-2"
                style={{ color: "var(--text-dark)" }}
              >
                상담 내용
              </label>
              <textarea
                id="message"
                rows={4}
                placeholder="상담 받으실 내용을 간단히 적어주세요 (선택)"
                {...register("message")}
                className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-colors resize-none"
                style={{
                  border: "1px solid #E2E8F0",
                  color: "var(--text-dark)",
                }}
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={submitStatus === "loading"}
              className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitStatus === "loading" ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  전송 중...
                </>
              ) : (
                <>
                  <Send size={18} />
                  무료 상담 신청
                </>
              )}
            </button>

            {/* Success Message */}
            {submitStatus === "success" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 p-4 rounded-xl text-sm"
                style={{
                  background: "#F0FDF4",
                  border: "1px solid #BBF7D0",
                  color: "#166534",
                }}
              >
                <CheckCircle size={18} />
                상담 신청이 완료되었습니다. 빠른 시간 내에 연락드리겠습니다.
              </motion.div>
            )}

            {/* Error Message */}
            {submitStatus === "error" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 p-4 rounded-xl text-sm"
                style={{
                  background: "#FEF2F2",
                  border: "1px solid #FECACA",
                  color: "#991B1B",
                }}
              >
                <AlertCircle size={18} />
                오류가 발생했습니다. 전화로 문의해주세요.
              </motion.div>
            )}
          </form>
        </motion.div>

        {/* Bottom padding for mobile floating CTA */}
        <div className="h-20 md:h-0" />
      </div>
    </section>
  );
}
