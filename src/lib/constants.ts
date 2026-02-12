export const BRAND_CONFIG = {
  name: "[클라이언트명]",
  tagline: "[슬로건]",
  logo: "/images/logo.png",
  contact: {
    phone: "0000-0000",
    kakao: "_kakaoId",
    email: "info@example.com",
  },
  hero: {
    badge: "[전문 분야]",
    headline: "[헤드라인]\n[두번째 줄]",
    subheadline: "[서브 헤드라인 설명]",
  },
  socialProof: {
    stats: [
      { value: "1,000+", label: "[통계 1]" },
      { value: "98%", label: "[통계 2]" },
      { value: "24시간", label: "[통계 3]" },
      { value: "100%", label: "[통계 4]" },
    ],
  },
  features: [
    { icon: "Shield", title: "[특징 1]", description: "[설명]" },
    { icon: "Clock", title: "[특징 2]", description: "[설명]" },
    { icon: "Monitor", title: "[특징 3]", description: "[설명]" },
    { icon: "Scale", title: "[특징 4]", description: "[설명]" },
  ],
  process: [
    { id: "01", title: "[단계 1]", description: "[설명]" },
    { id: "02", title: "[단계 2]", description: "[설명]" },
    { id: "03", title: "[단계 3]", description: "[설명]" },
  ],
  faq: [
    { question: "[질문 1]", answer: "[답변 1]" },
    { question: "[질문 2]", answer: "[답변 2]" },
    { question: "[질문 3]", answer: "[답변 3]" },
  ],
  footer: {
    company: "[회사명]",
    ceo: "[대표]",
    address: "[주소]",
    businessNumber: "[사업자번호]",
  },
} as const;
