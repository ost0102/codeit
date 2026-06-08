"use client";

import React from 'react';

// 상태별 할 일 카드 컴포넌트
// - TODO 또는 DONE 카드로 할 일을 상태별로 구분하여 표시합니다.
// - 빈 상태일 경우 안내 메시지와 이미지를 표시합니다.

type EmptyState = {
  imageSrc: string;
  imageAlt: string;
  messageLines: string[];
};

type StatusCardProps = {
  badge: React.ReactNode;
  items: string[];
  renderItem: (item: string, index: number) => React.ReactNode;
  emptyState: EmptyState;
};

export default function StatusCard({ badge, items, renderItem, emptyState }: StatusCardProps) {
  return (
    <article className="statusCard">
      <div className="cardHeader">{badge}</div>
      {items.length > 0 ? (
        <ul className="itemList">{items.map(renderItem)}</ul>
      ) : (
        <div className="emptyState">
          <img src={emptyState.imageSrc} alt={emptyState.imageAlt} width={240} height={200} />
          <p>
            {emptyState.messageLines.map((line, index) => (
              <span key={index}>
                {line}
                {index < emptyState.messageLines.length - 1 ? <br /> : null}
              </span>
            ))}
          </p>
        </div>
      )}
    </article>
  );
}
