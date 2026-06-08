"use client";

import Image from 'next/image';
import Link from 'next/link';

// 할 일 목록 항목 컴포넌트
// - 각 할 일을 리스트 형태로 표시합니다.
// - 아이콘 버튼으로 완료/되돌리기 기능을 지원합니다.

type ItemRowProps = {
  text: string;
  href?: string;
  iconSrc: string;
  iconAlt: string;
  actionLabel: string;
  onAction: () => void;
  done?: boolean;
};

export default function ItemRow({
  text,
  href,
  iconSrc,
  iconAlt,
  actionLabel,
  onAction,
  done = false,
}: ItemRowProps) {
  return (
    <li className="itemRow">
      <div className={done ? 'itemContent doneContent' : 'itemContent'}>
        <button
          type="button"
          className="itemIconBtn"
          onClick={onAction}
          aria-label={actionLabel}
        >
          <Image src={iconSrc} alt={iconAlt} width={32} height={32} />
        </button>
        {href ? (
          <Link href={href} className="itemLink">
            {text}
          </Link>
        ) : (
          <span>{text}</span>
        )}
      </div>
    </li>
  );
}
