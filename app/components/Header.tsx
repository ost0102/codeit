"use client";

import Image from 'next/image';
import Link from 'next/link';

// Header 컴포넌트
// - 상단 로고를 표시하고 루트('/')로 이동하는 링크를 포함합니다.
// - `pageHeader` 스타일을 사용해 모든 페이지에서 동일한 헤더 레이아웃을 제공합니다.
export default function Header() {
  return (
    <header className="pageHeader">
      <Link href="/" className="logoWrap" aria-label="홈으로 이동">
        <picture>
          <source media="(max-width: 375px)" srcSet="/images/logo_m.png"  width={71} height={40} />
          <Image src="/images/logo.png" alt="logo" width={151} height={40} />
        </picture>
      </Link>
    </header>
  );
}
