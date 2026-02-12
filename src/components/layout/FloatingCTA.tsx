"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, MessageCircle, X, MessageSquare } from "lucide-react";
import { BRAND_CONFIG } from "@/lib/constants";

export default function FloatingCTA() {
  const [isVisible, setIsVisible] = useState(false);
  const [isDesktopOpen, setIsDesktopOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <>
      {/* Mobile: Fixed Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden">
        <div
          className="flex gap-0"
          style={{ boxShadow: "0 -4px 20px rgba(0,0,0,0.1)" }}
        >
          <a
            href={`tel:${BRAND_CONFIG.contact.phone}`}
            className="flex-1 flex items-center justify-center gap-2 py-4 font-semibold text-white text-sm"
            style={{ background: "var(--primary)" }}
          >
            <Phone size={18} />
            전화 상담
          </a>
          <a
            href={`https://pf.kakao.com/${BRAND_CONFIG.contact.kakao}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 py-4 font-semibold text-sm"
            style={{ background: "#FEE500", color: "#191919" }}
          >
            <MessageCircle size={18} />
            카카오 상담
          </a>
        </div>
      </div>

      {/* Desktop: Floating Button */}
      <div className="hidden md:block fixed bottom-8 right-8 z-50">
        <AnimatePresence>
          {isDesktopOpen && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ duration: 0.2, ease: "easeOut" as const }}
              className="mb-4 bg-white rounded-2xl shadow-2xl overflow-hidden"
              style={{
                border: "1px solid #E2E8F0",
                width: "240px",
              }}
            >
              <div
                className="p-4 text-white text-sm font-semibold"
                style={{ background: "var(--primary)" }}
              >
                상담 문의하기
              </div>
              <div className="p-3 flex flex-col gap-2">
                <a
                  href={`tel:${BRAND_CONFIG.contact.phone}`}
                  className="flex items-center gap-3 p-3 rounded-xl text-sm font-medium transition-colors hover:bg-blue-50"
                  style={{ color: "var(--text-dark)" }}
                >
                  <Phone size={18} style={{ color: "var(--primary)" }} />
                  {BRAND_CONFIG.contact.phone}
                </a>
                <a
                  href={`https://pf.kakao.com/${BRAND_CONFIG.contact.kakao}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-xl text-sm font-medium transition-colors hover:bg-yellow-50"
                  style={{ color: "var(--text-dark)" }}
                >
                  <MessageCircle size={18} style={{ color: "#FEE500" }} />
                  카카오톡 상담
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          onClick={() => setIsDesktopOpen(!isDesktopOpen)}
          className="w-14 h-14 rounded-full flex items-center justify-center text-white shadow-lg transition-transform hover:scale-105"
          style={{ background: "var(--primary)" }}
          aria-label="상담 문의"
        >
          {isDesktopOpen ? (
            <X size={24} />
          ) : (
            <MessageSquare size={24} />
          )}
        </motion.button>
      </div>
    </>
  );
}
