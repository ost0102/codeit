import type { Metadata } from 'next';
import '../styles/globals.css';
import Header from './components/Header';

// 루트 레이아웃 구성
// - 전역 CSS(`styles/globals.css`)를 임포트하고 모든 페이지에 공통 Header를 렌더합니다.
// - Next.js App Router에서 모든 하위 페이지에 공통 레이아웃을 제공하는 컴포넌트입니다.

export const metadata: Metadata = {
  title: 'CodeIt Next.js TypeScript',
  description: 'Next.js + TypeScript 기본 프로젝트',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body>
        <Header />
        {children}
      </body>
    </html>
  );
}
