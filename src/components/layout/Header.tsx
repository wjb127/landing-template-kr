"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { BRAND_CONFIG } from "@/lib/constants";

const navItems = [
  { label: "특징", href: "#features" },
  { label: "진행절차", href: "#process" },
  { label: "FAQ", href: "#faq" },
  { label: "상담신청", href: "#contact" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a
            href="#"
            className="text-lg md:text-xl font-bold"
            style={{ color: "var(--primary)" }}
          >
            {BRAND_CONFIG.name}
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => handleNavClick(item.href)}
                className="text-sm font-medium transition-colors hover:opacity-70"
                style={{ color: "var(--text-dark)" }}
              >
                {item.label}
              </button>
            ))}
            <a
              href={`tel:${BRAND_CONFIG.contact.phone}`}
              className="btn-primary"
              style={{ padding: "10px 20px", fontSize: "14px" }}
            >
              <Phone size={16} />
              {BRAND_CONFIG.contact.phone}
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="메뉴 열기"
          >
            {isMobileMenuOpen ? (
              <X size={24} style={{ color: "var(--text-dark)" }} />
            ) : (
              <Menu size={24} style={{ color: "var(--text-dark)" }} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" as const }}
            className="md:hidden bg-white border-t border-gray-100 shadow-lg"
          >
            <nav className="container-custom py-4 flex flex-col gap-2">
              {navItems.map((item) => (
                <button
                  key={item.href}
                  onClick={() => handleNavClick(item.href)}
                  className="text-left py-3 px-4 text-sm font-medium rounded-lg transition-colors hover:bg-gray-50"
                  style={{ color: "var(--text-dark)" }}
                >
                  {item.label}
                </button>
              ))}
              <a
                href={`tel:${BRAND_CONFIG.contact.phone}`}
                className="btn-primary mt-2"
                style={{ fontSize: "14px" }}
              >
                <Phone size={16} />
                전화 상담
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
