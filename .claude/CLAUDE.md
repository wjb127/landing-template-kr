# 랜딩페이지 프로젝트

## 개요
[클라이언트명] [업종] 랜딩페이지

## 명령어
- `npm run dev` - 개발 서버
- `npm run build` - 프로덕션 빌드
- `npm run lint` - 린트 검사

## 구조
- `src/lib/constants.ts` - 모든 콘텐츠 데이터 (BRAND_CONFIG)
- `src/components/sections/` - 페이지 섹션 컴포넌트
- `src/components/layout/` - 헤더, 푸터, FloatingCTA
- `src/app/api/submit/` - 상담 신청 -> 텔레그램 알림
- `public/images/` - 이미지 에셋

## 디자인 시스템
- Primary: var(--primary) #1E40AF
- 폰트: Noto Sans KR
- 반응형: 모바일 -> md(768px) -> lg(1024px)
- 컨테이너: container-custom (max-width: 1280px)

## 데이터 변경
모든 텍스트/데이터는 `src/lib/constants.ts`의 BRAND_CONFIG에서 관리.
섹션 추가 시 page.tsx에 import 추가.

## 배포
1. `npm run build` 성공 확인
2. git commit & push
3. Vercel 자동 배포 또는 `npx vercel --prod --yes`
