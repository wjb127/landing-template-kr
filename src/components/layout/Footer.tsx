"use client";

import { BRAND_CONFIG } from "@/lib/constants";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="py-12 md:py-16"
      style={{ background: "var(--text-dark)" }}
    >
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4">
              {BRAND_CONFIG.footer.company}
            </h3>
            <div className="space-y-2 text-sm" style={{ color: "#94A3B8" }}>
              <p>대표: {BRAND_CONFIG.footer.ceo}</p>
              <p>주소: {BRAND_CONFIG.footer.address}</p>
              <p>사업자번호: {BRAND_CONFIG.footer.businessNumber}</p>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4">연락처</h3>
            <div className="space-y-2 text-sm" style={{ color: "#94A3B8" }}>
              <p>
                전화:{" "}
                <a
                  href={`tel:${BRAND_CONFIG.contact.phone}`}
                  className="hover:text-white transition-colors"
                >
                  {BRAND_CONFIG.contact.phone}
                </a>
              </p>
              <p>
                이메일:{" "}
                <a
                  href={`mailto:${BRAND_CONFIG.contact.email}`}
                  className="hover:text-white transition-colors"
                >
                  {BRAND_CONFIG.contact.email}
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div
          className="border-t pt-8"
          style={{ borderColor: "rgba(148,163,184,0.2)" }}
        >
          <p className="text-sm text-center" style={{ color: "#64748B" }}>
            &copy; {currentYear} {BRAND_CONFIG.footer.company}. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
